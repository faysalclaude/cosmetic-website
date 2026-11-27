"use server";

import { revalidatePath } from "next/cache";
import { assertAdmin } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { ANNOUNCEMENT_KEY, splitLines } from "@/lib/data/announcement";

type Fail = { ok: false; error: string };
export type AnnouncementResult = { ok: true; message: string } | Fail;

const MAX_LINES = 8;
const MAX_LINE_LENGTH = 160;

function clean(raw: FormDataEntryValue | null): string[] {
  return splitLines(String(raw ?? "").replace(/\r\n?/g, "\n"));
}

export async function updateAnnouncementAction(
  formData: FormData,
): Promise<AnnouncementResult> {
  await assertAdmin();

  const ko = clean(formData.get("contentKo"));
  const en = clean(formData.get("contentEn"));

  for (const list of [ko, en]) {
    if (list.length > MAX_LINES) return { ok: false, error: `Use at most ${MAX_LINES} lines.` };
    if (list.some((l) => l.length > MAX_LINE_LENGTH)) {
      return { ok: false, error: `Each line must be ${MAX_LINE_LENGTH} characters or fewer.` };
    }
  }

  const { error } = await createAdminClient()
    .from("site_settings")
    .upsert(
      {
        key: ANNOUNCEMENT_KEY,
        value_ko: ko.join("\n"),
        value_en: en.join("\n"),
        updated_at: new Date().toISOString(),
      },
      { onConflict: "key" },
    );

  if (error) return { ok: false, error: error.message.slice(0, 200) };

  revalidatePath("/", "layout");
  return {
    ok: true,
    message:
      ko.length === 0 && en.length === 0
        ? "Saved. The top tab is now hidden."
        : "Saved. The top tab is live on the site.",
  };
}