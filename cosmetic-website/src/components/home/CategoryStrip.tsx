import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { loc } from "@/lib/utils";
import type { CategoryInfo } from "@/types";
import Reveal from "@/components/ui/Reveal";

type Props = {
  categories: CategoryInfo[];
  counts?: Record<string, number>;
};

export default function CategoryStrip({ categories, counts }: Props) {
  const t = useTranslations("Home");
  const locale = useLocale();

  // With counts: show only categories that have products.
  // Without counts: show every category.
  const visible = counts
    ? categories.filter((c) => (counts[c.id] ?? 0) > 0)
    : categories;
  if (visible.length === 0) return null;

  return (
    <section className="container-page pt-16">
      <Reveal className="mb-8 text-center">
        <h2 className="text-3xl md:text-4xl">{t("categoriesTitle")}</h2>
      </Reveal>
      <Reveal delay={0.1} className="flex flex-wrap justify-center gap-3">
        {visible.map((c) => (
          <Link
            key={c.id}
            href={`/category/${c.id}`}
            className="rounded-full border border-line bg-cream px-6 py-3 text-sm font-medium transition-colors hover:border-brand hover:bg-brand hover:text-white"
          >
            {loc(c.name, locale)}
            {counts && (
              <span className="ml-2 text-xs font-normal opacity-60">{counts[c.id]}</span>
            )}
          </Link>
        ))}
      </Reveal>
    </section>
  );
}