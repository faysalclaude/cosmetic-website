import { cache } from "react";
import { supabasePublic } from "@/lib/supabase/public";

export const ANNOUNCEMENT_KEY = "announcement";

/** One message per line, empty lines dropped. */
export function splitLines(value: string): string[] {
  return value
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);
}

export type AnnouncementRaw = { contentKo: string; contentEn: string };

/** The text exactly as the admin saved it. null = nothing saved yet. */
export const getAnnouncementRaw = cache(async (): Promise<AnnouncementRaw | null> => {
  try {
    const { data, error } = await supabasePublic
      .from("site_settings")
      .select("value_ko, value_en")
      .eq("key", ANNOUNCEMENT_KEY)
      .maybeSingle();

    if (error || !data) return null;
    return {
      contentKo: (data.value_ko as string | null) ?? "",
      contentEn: (data.value_en as string | null) ?? "",
    };
  } catch {
    return null;
  }
});

/**
 * Messages for the visitor's language.
 * null = nothing saved yet (show the default text)
 * []   = the admin cleared the text (hide the tab)
 */
export async function getAnnouncementMessages(locale: string): Promise<string[] | null> {
  const raw = await getAnnouncementRaw();
  if (!raw) return null;

  const ko = splitLines(raw.contentKo);
  const en = splitLines(raw.contentEn);
  const own = locale === "en" ? en : ko;
  const other = locale === "en" ? ko : en;
  // If only one language was written, show it rather than an empty tab.
  return own.length > 0 ? own : other;
}