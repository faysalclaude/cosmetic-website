import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import ProductCard from "@/components/product/ProductCard";
import Reveal from "@/components/ui/Reveal";
import type { Product } from "@/types";

export default function FeaturedProducts({ products }: { products: Product[] }) {
  const t = useTranslations("Home");
  return (
    <section className="container-page py-16 md:py-24">
      <Reveal className="mb-12 text-center">
        <p className="mb-3 text-xs font-semibold tracking-[0.25em] text-gold uppercase">
          {t("hashtag")}
        </p>
        <h2 className="text-4xl md:text-5xl">{t("featuredTitle")}</h2>
        <p className="mx-auto mt-3 max-w-xl text-muted">{t("featuredSubtitle")}</p>
      </Reveal>

      {/* phone: 1 card, tablet: 2 cards, desktop: 3 cards per row */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        {products.slice(0, 6).map((p, i) => (
          <Reveal key={p.id} delay={(i % 3) * 0.1} className="h-full">
            <ProductCard product={p} />
          </Reveal>
        ))}
      </div>

      {products.length > 6 && (
        <div className="mt-12 text-center">
          <Link
            href="/product-list"
            className="inline-block rounded-full border border-gold-line px-8 py-3 text-xs font-medium tracking-[0.18em] text-gold uppercase transition-colors hover:bg-brand-dark hover:text-white"
          >
            {t("viewAll")}
          </Link>
        </div>
      )}
    </section>
  );
}
