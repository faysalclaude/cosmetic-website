"use client";

import { motion } from "framer-motion";
import { ensureContrast, mixHex } from "@/lib/color";
import Reveal from "@/components/ui/Reveal";
import type { StageProps } from "./ShowcaseStage";

type Props = Omit<StageProps, "progress">;

export default function StoryStacked({
  palette,
  imageUrl,
  name,
  chapters,
  ctaLabel,
  onCta,
}: Props) {
  const accent = ensureContrast(palette.accent);
  const wash = mixHex(palette.accent, "#ffffff", 0.9);

  return (
    <section
      className="overflow-hidden px-5 py-14 md:py-20"
      style={{ background: `linear-gradient(180deg, ${wash} 0%, #ffffff 100%)` }}
    >
      <div className="mx-auto max-w-md md:max-w-3xl">
        <div className="relative mx-auto flex h-72 items-center justify-center md:h-96">
          <div
            className="absolute top-1/2 left-1/2 aspect-square w-72 -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl md:w-96"
            style={{ background: `radial-gradient(circle, ${palette.accent}55, transparent 65%)` }}
          />
          <motion.div
            animate={{ y: [-6, 6, -6] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative z-10"
          >
            {imageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={imageUrl}
                alt={name}
                className="max-h-64 w-auto object-contain drop-shadow-[0_24px_30px_rgba(0,0,0,0.2)] md:max-h-80"
              />
            ) : (
              <svg viewBox="0 0 120 200" className="h-60 drop-shadow-xl" aria-label={name}>
                <rect x="40" y="6" width="40" height="28" rx="6" fill={palette.deep} />
                <rect x="28" y="32" width="64" height="152" rx="14" fill="#ffffff" stroke={accent} strokeOpacity="0.4" strokeWidth="2" />
                <rect x="38" y="82" width="44" height="56" rx="4" fill={accent} />
              </svg>
            )}
          </motion.div>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {chapters.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.1}>
              <div className="h-full rounded-3xl bg-white/90 p-6 shadow-soft">
                <p className="text-xs font-bold tracking-[0.3em]" style={{ color: accent }}>
                  {String(i + 1).padStart(2, "0")} / {String(chapters.length).padStart(2, "0")}
                </p>
                <h3 className="mt-3 text-xl leading-snug font-bold">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{c.body}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {ctaLabel && (
          <div className="mt-8 text-center">
            <button
              onClick={onCta}
              className="rounded-full bg-ink px-8 py-3.5 text-sm font-semibold text-white hover:bg-brand"
            >
              {ctaLabel}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}