"use client";

import { Heart, ShoppingBag } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useCartStore } from "@/store/cart";
import { useWishlistStore } from "@/store/wishlist";
import { useMounted } from "@/lib/use-mounted";
import { formatKRW, loc } from "@/lib/utils";
import type { Product } from "@/types";
import ProductVisual from "./ProductVisual";

export default function ProductCard({ product }: { product: Product }) {
  const t = useTranslations("Common");
  const tp = useTranslations("ProductList");
  const locale = useLocale();
  const mounted = useMounted();
  const add = useCartStore((s) => s.add);
  const wished = useWishlistStore((s) => s.ids.includes(product.id));
  const toggleWish = useWishlistStore((s) => s.toggle);

  const name = loc(product.name, locale);
  const area = loc(product.area, locale);
  const summary = loc(product.summary, locale);
  const discount = product.compareAt
    ? Math.round((1 - product.price / product.compareAt) * 100)
    : 0;
  const isWished = mounted && wished;

  return (
    <article className="group flex h-full flex-col rounded-3xl border border-line/70 bg-cream p-4 transition-shadow duration-300 hover:shadow-[0_18px_40px_-22px_rgba(58,77,63,0.35)] sm:p-5">
      <div className="relative overflow-hidden rounded-2xl">
        <Link href={`/product/${product.slug}`} className="block" aria-label={name}>
          <ProductVisual
            label={name}
            className="aspect-[4/5] w-full transition-transform duration-500 group-hover:scale-105"
            src={product.images[0]}
          />
        </Link>

        {/* round badge, like the reference: discount first, otherwise NEW */}
        {(discount > 0 || product.isNew) && (
          <span className="absolute top-3 right-3 flex h-14 w-14 flex-col items-center justify-center rounded-full bg-brand-soft/95 text-center leading-tight text-brand-dark shadow-sm">
            {discount > 0 ? (
              <>
                <span className="font-display text-lg font-semibold">-{discount}%</span>
                <span className="text-[0.55rem] tracking-wide uppercase">OFF</span>
              </>
            ) : (
              <span className="text-[0.7rem] font-semibold tracking-wider">{t("new")}</span>
            )}
          </span>
        )}

        <button
          onClick={() => toggleWish(product.id)}
          aria-label={tp("wishlist")}
          aria-pressed={isWished}
          className="absolute top-3 left-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 shadow-sm transition-transform hover:scale-110"
        >
          <Heart
            size={17}
            className={isWished ? "text-brand" : "text-ink"}
            fill={isWished ? "currentColor" : "none"}
          />
        </button>
      </div>

      <div className="flex flex-1 flex-col items-center px-1 pt-5 text-center">
        <Link
          href={`/category/${product.category}`}
          className="text-[0.7rem] font-semibold tracking-[0.2em] text-gold uppercase hover:text-brand-dark"
        >
          {area}
        </Link>
        <Link href={`/product/${product.slug}`}>
          <h3 className="font-display mt-2 line-clamp-2 text-2xl text-brand-dark transition-colors group-hover:text-brand">
            {name}
          </h3>
        </Link>
        {summary && (
          <p className="mt-2 line-clamp-2 min-h-[2.75rem] text-sm leading-relaxed text-muted">
            {summary}
          </p>
        )}

        <div className="mt-4 flex items-baseline gap-2">
          <span className="text-lg font-semibold text-brand-dark">
            {formatKRW(product.price, locale)}
          </span>
          {product.compareAt && (
            <span className="text-sm text-muted line-through">
              {formatKRW(product.compareAt, locale)}
            </span>
          )}
        </div>

        <div className="mt-auto w-full pt-5">
          <button
            onClick={() => add(product)}
            className="flex w-full items-center justify-center gap-2 rounded-full border border-brand bg-brand px-4 py-3 text-sm font-medium text-white transition-colors hover:border-brand-dark hover:bg-brand-dark"
          >
            <ShoppingBag size={16} />
            {t("addToCart")}
          </button>
        </div>
      </div>
    </article>
  );
}
