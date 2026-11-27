"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";
import { ensureContrast, mixHex } from "@/lib/color";
import type { Palette } from "@/lib/palette";

export type ShowcaseChapter = { title: string; body: string };

export type StageProps = {
  progress: MotionValue<number>; // 0..1 from scroll (storefront) or a timer (admin preview)
  palette: Palette;
  imageUrl?: string;
  name: string;
  chapters: ShowcaseChapter[];
  ctaLabel?: string;
  onCta?: () => void;
};

function ChapterText({
  index,
  total,
  chapter,
  progress,
  accent,
}: {
  index: number;
  total: number;
  chapter: ShowcaseChapter;
  progress: MotionValue<number>;
  accent: string;
}) {
  const from = index / total;
  const to = (index + 1) / total;
  const fade = (to - from) / 4;
  const first = index === 0;
  const last = index === total - 1;

  const opacity = useTransform(
    progress,
    [from, from + fade, to - fade, to],
    [first ? 1 : 0, 1, 1, last ? 1 : 0],
  );
  const y = useTransform(
    progress,
    [from, from + fade, to - fade, to],
    [first ? 0 : 24, 0, 0, last ? 0 : -24],
  );

  return (
    <motion.div style={{ opacity, y }} className="pointer-events-none absolute inset-0">
      <p className="text-xs font-bold tracking-[0.3em]" style={{ color: accent }}>
        {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
      </p>
      <h3 className="font-display text-[clamp(1.75rem,5vw,3rem)] leading-tight font-medium">
        {chapter.title}
      </h3>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-muted @3xl:text-lg">
        {chapter.body}
      </p>
    </motion.div>
  );
}

function Step({
  index,
  total,
  progress,
  accent,
}: {
  index: number;
  total: number;
  progress: MotionValue<number>;
  accent: string;
}) {
  const scaleX = useTransform(progress, [index / total, (index + 1) / total], [0, 1]);
  return (
    <div className="h-1 flex-1 overflow-hidden rounded-full bg-black/10">
      <motion.div
        className="h-full origin-left rounded-full"
        style={{ scaleX, background: accent }}
      />
    </div>
  );
}

export default function ShowcaseStage({
  progress,
  palette,
  imageUrl,
  name,
  chapters,
  ctaLabel,
  onCta,
}: StageProps) {
  // text is always dark on a very light tint, so it is readable whatever the product colour is
  const accent = ensureContrast(palette.accent);
  const wash = mixHex(palette.accent, "#ffffff", 0.9);

  const scale = useTransform(progress, [0, 0.5, 1], [0.92, 1.04, 1.1]);
  const rotate = useTransform(progress, [0, 0.5, 1], [-3, 2, -2]);
  const glowOpacity = useTransform(progress, [0, 1], [0.35, 0.7]);
  const ctaOpacity = useTransform(progress, [0.82, 0.95], [0, 1]);
  const ctaY = useTransform(progress, [0.82, 0.95], [12, 0]);
  const ctaEvents = useTransform(progress, (v) => (v > 0.85 ? "auto" : "none"));

  return (
    <div
      className="@container relative h-full w-full overflow-hidden"
      style={{ background: `linear-gradient(135deg, ${wash} 0%, #ffffff 75%)` }}
    >
      <div className="mx-auto grid h-full max-w-7xl grid-cols-2 items-center gap-6 px-6 @4xl:gap-12 @4xl:px-10">
        {/* text side: fixed-size box, so the text can never leave the screen */}
        <div className="relative z-10">
          <div className="relative h-56 @3xl:h-72">
            {chapters.map((c, i) => (
              <ChapterText
                key={c.title}
                index={i}
                total={chapters.length}
                chapter={c}
                progress={progress}
                accent={accent}
              />
            ))}
          </div>

          <div className="mt-6 flex max-w-md gap-2">
            {chapters.map((c, i) => (
              <Step key={c.title} index={i} total={chapters.length} progress={progress} accent={accent} />
            ))}
          </div>

          {ctaLabel && (
            <motion.div
              style={{ opacity: ctaOpacity, y: ctaY, pointerEvents: ctaEvents }}
              className="mt-8"
            >
              <button
                onClick={onCta}
                className="rounded-full bg-ink px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand"
              >
                {ctaLabel}
              </button>
            </motion.div>
          )}
        </div>

        {/* product side */}
        <div className="relative flex h-full items-center justify-center">
          <motion.div
            style={{
              opacity: glowOpacity,
              background: `radial-gradient(circle, ${palette.accent}66, transparent 65%)`,
            }}
            className="absolute top-1/2 left-1/2 aspect-square w-[85%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl"
          />

          {[0, 1.2, 2.4].map((delay) => (
            <motion.span
              key={delay}
              className="absolute top-1/2 left-1/2 aspect-square w-[62%] -translate-x-1/2 -translate-y-1/2 rounded-full border"
              style={{ borderColor: accent }}
              animate={{ scale: [0.7, 1.3], opacity: [0.45, 0] }}
              transition={{ duration: 3.6, repeat: Infinity, delay, ease: "easeOut" }}
            />
          ))}

          <motion.div style={{ scale, rotate }} className="relative z-10">
            <motion.div
              animate={{ y: [-8, 8, -8] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              {imageUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={imageUrl}
                  alt={name}
                  className="max-h-[44vh] w-auto max-w-full object-contain drop-shadow-[0_30px_40px_rgba(0,0,0,0.22)] @3xl:max-h-[52svh]"
                />
              ) : (
                <svg viewBox="0 0 120 200" className="h-[46svh] drop-shadow-xl" aria-label={name}>
                  <rect x="40" y="6" width="40" height="28" rx="6" fill={palette.deep} />
                  <rect x="28" y="32" width="64" height="152" rx="14" fill="#ffffff" stroke={accent} strokeOpacity="0.4" strokeWidth="2" />
                  <rect x="38" y="82" width="44" height="56" rx="4" fill={accent} />
                  <rect x="46" y="96" width="28" height="4" rx="2" fill="#ffffff" />
                  <rect x="46" y="106" width="20" height="4" rx="2" fill="#ffffff" opacity="0.7" />
                </svg>
              )}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}