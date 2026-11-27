"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { formatKRW, loc } from "@/lib/utils";
import type { Product } from "@/types";

const INTERVAL_MS = 5500;

/**
 * Home hero. Every active product becomes a slide: its photo on the right,
 * its name and details on the left. Slides change by themselves, so a product
 * the admin uploads appears here with no code change.
 * Sizes use svh / vw / % / clamp so it fits any screen.
 */
export default function HeroSlider({ products }: { products: Product[] }) {
  const t = useTranslations("Home");
  const locale = useLocale();
  const reduceMotion = useReducedMotion();
  const total = products.length;

  const [[index, dir], setState] = useState<[number, number]>([0, 1]);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);

  const go = useCallback(
    (to: number, d: number) => setState([(to + total) % total, d]),
    [total],
  );

  useEffect(() => {
    if (total < 2 || paused || reduceMotion) return;
    const id = setTimeout(() => setState(([i]) => [(i + 1) % total, 1]), INTERVAL_MS);
    return () => clearTimeout(id); // restarts after every change, manual or automatic
  }, [index, total, paused, reduceMotion]);

  if (total === 0) return null;

  const slide = products[index % total];
  const name = loc(slide.name, locale);
  const tag = loc(slide.heroTag, locale);
  const summary = loc(slide.summary, locale);
  const area = loc(slide.area, locale);
  const src = slide.showcase?.imageUrl ?? slide.images[0];
  const discount = slide.compareAt
    ? Math.round((1 - slide.price / slide.compareAt) * 100)
    : 0;
  const offset = reduceMotion ? 0 : 48;

  return (
    <section
      className="relative overflow-hidden bg-gradient-to-br from-[#e8e6da] via-[#f3eee3] to-[#efe7d8] min-h-[max(30rem,calc(100svh-6.5rem))] md:h-[calc(100svh-7.5rem)] md:max-h-[60rem] md:min-h-[28rem]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const diff = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(diff) > 50 && total > 1) go(index + (diff < 0 ? 1 : -1), diff < 0 ? 1 : -1);
      }}
      aria-roledescription="carousel"
    >
      {/* soft leaf-shadow light, like the reference photo */}
      <div aria-hidden className="pointer-events-none absolute -top-16 right-[-4rem] h-80 w-[28rem] rotate-12 rounded-full bg-brand/10 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute bottom-[-6rem] left-[-5rem] h-72 w-72 rounded-full bg-gold-line/10 blur-3xl" />

      <div className="container-page relative flex h-full flex-col justify-center py-[4svh] md:py-[3svh]">
        <AnimatePresence mode="wait" initial={false} custom={dir}>
          <motion.div
            key={slide.id}
            custom={dir}
            initial={{ opacity: 0, x: dir * offset }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -dir * offset }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="grid w-full flex-1 items-center gap-[3svh] md:min-h-0 md:grid-cols-[1.05fr_1fr] md:grid-rows-[minmax(0,1fr)] md:gap-[4vw] md:pb-[6svh]"
            aria-live="polite"
          >
            <div className="order-2 min-w-0 md:order-1">
              {area && (
                <p className="mb-[1.5svh] text-[0.7rem] font-semibold tracking-[0.22em] text-gold uppercase md:text-xs">
                  {area}
                </p>
              )}
              <h1 className="text-[clamp(2rem,min(5vw,8svh),4.5rem)]">{tag || name}</h1>
              {tag && tag !== name && (
                <p className="mt-[1.5svh] text-[clamp(1rem,min(1.6vw,2.6svh),1.35rem)] font-medium text-ink">{name}</p>
              )}
              {summary && (
                <p className="mt-[1.2svh] line-clamp-2 max-w-md text-[clamp(0.875rem,min(1.2vw,2.2svh),1.05rem)] leading-relaxed text-muted md:line-clamp-3">
                  {summary}
                </p>
              )}

              <div className="mt-[2svh] flex flex-wrap items-baseline gap-3">
                <span className="text-xl font-semibold text-brand-dark">
                  {formatKRW(slide.price, locale)}
                </span>
                {slide.compareAt && (
                  <span className="text-sm text-muted line-through">
                    {formatKRW(slide.compareAt, locale)}
                  </span>
                )}
                {discount > 0 && (
                  <span className="rounded-full bg-brand-soft px-2.5 py-0.5 text-xs font-bold text-brand-dark">
                    -{discount}%
                  </span>
                )}
              </div>

              <Link
                href={`/product/${slide.slug}`}
                className="mt-[3svh] inline-block rounded-full border border-gold-line px-[2em] py-[0.8em] text-[0.7rem] md:text-xs font-medium tracking-[0.18em] text-gold uppercase transition-colors hover:bg-brand-dark hover:text-white"
              >
                {t("heroCta")}
              </Link>
            </div>

            <div className="relative order-1 mx-auto h-[34svh] w-full max-w-[85%] md:order-2 md:h-full md:max-h-full md:max-w-none">
              {/* travertine slab + soft shadow under the product */}
              <div aria-hidden className="absolute inset-x-[4%] top-[24%] bottom-[10%] -rotate-3 rounded-[2rem] bg-gradient-to-br from-[#f4ebdc] to-[#e1d3ba] shadow-[0_30px_60px_-28px_rgba(90,70,40,0.4)]" />
              <div aria-hidden className="absolute inset-x-[18%] bottom-[7%] h-6 rounded-[50%] bg-black/10 blur-xl" />
              {src ? (
                <Image
                  src={src}
                  alt={name}
                  fill
                  priority={index === 0}
                  sizes="(min-width: 768px) 45vw, 90vw"
                  className="object-contain p-4 mix-blend-multiply drop-shadow-[0_18px_24px_rgba(60,50,30,0.25)]"
                />
              ) : (
                <svg viewBox="0 0 120 200" role="img" aria-label={name} className="absolute inset-0 m-auto h-[80%] drop-shadow-xl">
                  <rect x="40" y="6" width="40" height="28" rx="6" fill="#b8995a" />
                  <rect x="28" y="32" width="64" height="152" rx="14" fill="#ffffff" stroke="#ddd3bd" strokeWidth="2" />
                  <rect x="38" y="82" width="44" height="56" rx="4" fill="#566e5a" opacity="0.9" />
                  <rect x="46" y="96" width="28" height="4" rx="2" fill="#ffffff" />
                  <rect x="46" y="106" width="20" height="4" rx="2" fill="#ffffff" opacity="0.7" />
                </svg>
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        {total > 1 && (
          <div className="mt-[2svh] flex items-center gap-4 md:absolute md:bottom-[3svh] md:left-6 md:mt-0">
            <div className="flex items-center gap-2">
              <button
                onClick={() => go(index - 1, -1)}
                aria-label="Previous"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-gold-line/70 text-brand-dark transition-colors hover:bg-white/70"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={() => go(index + 1, 1)}
                aria-label="Next"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-gold-line/70 text-brand-dark transition-colors hover:bg-white/70"
              >
                <ChevronRight size={18} />
              </button>
            </div>
            <div className="flex items-center gap-2">
              {products.map((p, i) => (
                <button
                  key={p.id}
                  onClick={() => go(i, i > index ? 1 : -1)}
                  aria-label={`Slide ${i + 1}`}
                  aria-current={i === index}
                  className={`h-1.5 rounded-full transition-all ${
                    i === index ? "w-8 bg-brand-dark" : "w-3 bg-brand-dark/25 hover:bg-brand-dark/50"
                  }`}
                />
              ))}
            </div>
            <span className="text-xs tracking-widest text-muted tabular-nums">
              {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
          </div>
        )}
      </div>
    </section>
  );
}