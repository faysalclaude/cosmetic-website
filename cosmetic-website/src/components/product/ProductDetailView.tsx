"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import {
  Check,
  ChevronDown,
  Heart,
  Minus,
  Plus,
  RotateCcw,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { Link } from "@/i18n/navigation";
import { useCartStore } from "@/store/cart";
import { useWishlistStore } from "@/store/wishlist";
import { useMounted } from "@/lib/use-mounted";
import { siteConfig } from "@/lib/site";
import { formatKRW, loc } from "@/lib/utils";
import type { Product } from "@/types";
import ProductVisual from "./ProductVisual";
import ProductCard from "./ProductCard";
import ScrollShowcase from "@/components/showcase/ScrollShowcase";
import { defaultChapters } from "@/components/showcase/copy";

type Props = { product: Product; related: Product[] };

export default function ProductDetailView({ product, related }: Props) {
  const t = useTranslations("Product");
  const tc = useTranslations("Common");
  const locale = useLocale();
  const lang = locale === "en" ? "en" : "ko";
  const mounted = useMounted();

  const add = useCartStore((s) => s.add);
  const wished = useWishlistStore((s) => s.ids.includes(product.id));
  const toggleWish = useWishlistStore((s) => s.toggle);
  const [qty, setQty] = useState(1);
  const [active, setActive] = useState(0);

  const name = loc(product.name, locale);
  const highlights = product.highlights[lang];
  const howToUse = product.howToUse[lang];
  const discount = product.compareAt
    ? Math.round((1 - product.price / product.compareAt) * 100)
    : 0;
  const isWished = mounted && wished;
  const gallery = product.images;

  return (
    <>
      <div className="container-page py-8">
        <nav className="mb-8 flex flex-wrap items-center gap-2 text-sm text-muted">
          <Link href="/" className="hover:text-brand">{t("home")}</Link>
          <span>/</span>
          <Link href="/product-list" className="hover:text-brand">{t("products")}</Link>
          <span>/</span>
          <span className="line-clamp-1 text-ink">{name}</span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="relative overflow-hidden rounded-3xl border border-line">
              <ProductVisual
                tint={product.tint}
                accent={product.accent}
                label={name}
                src={gallery[active]}
                className="aspect-square w-full"
              />
              {discount > 0 && (
                <span className="absolute top-4 left-4 rounded-full bg-brand px-4 py-1.5 text-sm font-bold text-white">
                  -{discount}%
                </span>
              )}
            </div>

            {gallery.length > 1 && (
              <div className="mt-4 grid grid-cols-5 gap-3">
                {gallery.map((src, i) => (
                  <button
                    key={src}
                    onClick={() => setActive(i)}
                    aria-label={`image ${i + 1}`}
                    className={`overflow-hidden rounded-xl border-2 ${
                      i === active ? "border-brand" : "border-transparent"
                    }`}
                  >
                    <ProductVisual
                      tint={product.tint}
                      accent={product.accent}
                      label={name}
                      src={src}
                      className="aspect-square w-full"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div>
            <Link
              href={`/category/${product.category}`}
              className="rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand hover:bg-brand hover:text-white"
            >
              {loc(product.area, locale)}
            </Link>
            <h1 className="mt-4 text-[clamp(2rem,4.5vw,3rem)] leading-tight">
              {name}
            </h1>

            <div className="mt-5 flex items-baseline gap-3">
              <span className="font-display text-4xl font-semibold text-brand-dark">
                {formatKRW(product.price, locale)}
              </span>
              {product.compareAt && (
                <span className="text-lg text-muted line-through">
                  {formatKRW(product.compareAt, locale)}
                </span>
              )}
            </div>

            <p className="mt-6 leading-relaxed text-muted">
              {loc(product.summary, locale)}
            </p>

            {highlights.length > 0 && (
              <div className="mt-6">
                <h2 className="mb-3 text-sm font-semibold">{t("highlights")}</h2>
                <ul className="space-y-2">
                  {highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2 text-sm">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-soft text-brand">
                        <Check size={12} />
                      </span>
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <div className="flex items-center rounded-full border border-line">
                <button
                  className="p-3"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="-"
                >
                  <Minus size={16} />
                </button>
                <span className="w-8 text-center font-medium">{qty}</span>
                <button
                  className="p-3"
                  onClick={() => setQty((q) => Math.min(99, q + 1))}
                  aria-label="+"
                >
                  <Plus size={16} />
                </button>
              </div>

              <button
                onClick={() => add(product, qty)}
                className="flex-1 rounded-full bg-brand px-8 py-3.5 font-semibold text-white transition-colors hover:bg-brand-dark"
              >
                {tc("addToCart")}
              </button>

              <button
                onClick={() => toggleWish(product.id)}
                aria-label={t("wishlist")}
                aria-pressed={isWished}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-line hover:border-brand"
              >
                <Heart
                  size={20}
                  className={isWished ? "text-brand" : ""}
                  fill={isWished ? "currentColor" : "none"}
                />
              </button>
            </div>

            <div className="mt-8 grid gap-3 rounded-2xl bg-cream p-5 text-sm sm:grid-cols-3">
              <div className="flex items-center gap-2">
                <Truck size={18} className="shrink-0 text-brand" />
                {t("freeShipping", {
                  amount: formatKRW(siteConfig.shipping.freeOver, locale),
                })}
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck size={18} className="shrink-0 text-brand" />
                {t("securePayment")}
              </div>
              <div className="flex items-center gap-2">
                <RotateCcw size={18} className="shrink-0 text-brand" />
                {t("easyReturns")}
              </div>
            </div>

            <div className="mt-8 border-t border-line">
              {howToUse && (
                <details open className="group border-b border-line py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between font-semibold">
                    {t("howToUse")}
                    <ChevronDown size={18} className="transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{howToUse}</p>
                </details>
              )}
              <details className="group border-b border-line py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between font-semibold">
                  {t("shippingReturns")}
                  <ChevronDown size={18} className="transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {t("shippingText")}
                </p>
              </details>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-16">
        <ScrollShowcase
          palette={
            product.showcase
              ? {
                  accent: product.showcase.accent,
                  soft: product.showcase.soft,
                  deep: product.showcase.deep,
                }
              : { accent: "#566e5a", soft: "#eef0e6", deep: "#2f4034" }
          }
          imageUrl={product.showcase?.imageUrl}
          name={name}
          chapters={defaultChapters(locale, name)}
          heightVh={300}
        />
      </div>

      {related.length > 0 && (
        <section className="container-page py-20">
          <h2 className="mb-10 text-center text-2xl font-bold md:text-3xl">
            {t("related")}
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}