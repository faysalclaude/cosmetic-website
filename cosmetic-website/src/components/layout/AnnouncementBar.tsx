import { getLocale, getTranslations } from "next-intl/server";
import { getAnnouncementMessages } from "@/lib/data/announcement";
import Marquee from "./Marquee";

/** Top scrolling tab. The admin edits the text in /admin/announcement. */
export default async function AnnouncementBar() {
  const locale = await getLocale();
  const saved = await getAnnouncementMessages(locale);

  let messages: string[];
  if (saved === null) {
    // Nothing saved yet: show the default text from the message files.
    const t = await getTranslations("Announcement");
    messages = [t("text")];
  } else {
    messages = saved; // may be empty: the admin turned the tab off
  }

  if (messages.length === 0) return null;

  return (
    <Marquee
      messages={messages}
      className="bg-brand-dark py-2.5 text-[0.8rem] font-medium tracking-wide text-white"
    />
  );
}
