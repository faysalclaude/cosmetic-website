import { requireAdmin } from "@/lib/auth";
import { getAnnouncementRaw } from "@/lib/data/announcement";
import AnnouncementForm from "@/components/admin/AnnouncementForm";

const DEFAULT_KO = "🔥 플래시 세일: 전 스킨케어 제품 최대 50% 할인!";
const DEFAULT_EN = "🔥 FLASH SALE: Get Up to 50% Discount on All Skincare Products!";

export default async function AdminAnnouncementPage() {
  await requireAdmin("/admin/announcement");
  const saved = await getAnnouncementRaw();

  const initial = {
    contentKo: saved ? saved.contentKo : DEFAULT_KO,
    contentEn: saved ? saved.contentEn : DEFAULT_EN,
  };

  return (
    <div className="max-w-4xl">
      <h1 className="text-2xl">Top scrolling tab</h1>
      <p className="mt-1 mb-6 text-sm text-muted">
        The moving text bar at the very top of the site (for example a sale notice). Korean visitors see
        the Korean text, English visitors see the English text.
      </p>
      <AnnouncementForm key={JSON.stringify(initial)} initial={initial} />
    </div>
  );
}