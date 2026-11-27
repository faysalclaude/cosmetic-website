"use client";

import { useState } from "react";
import { useRouter } from "@/i18n/navigation";
import {
  updateAnnouncementAction,
  type AnnouncementResult,
} from "@/lib/actions/announcement";
import { splitLines } from "@/lib/data/announcement";
import Marquee from "@/components/layout/Marquee";

const areaClass =
  "mt-1.5 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm leading-relaxed outline-none transition-colors focus:border-brand";

export default function AnnouncementForm({
  initial,
}: {
  initial: { contentKo: string; contentEn: string };
}) {
  const router = useRouter();
  const [ko, setKo] = useState(initial.contentKo);
  const [en, setEn] = useState(initial.contentEn);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<AnnouncementResult | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setResult(null);
    const res = await updateAnnouncementAction(new FormData(e.currentTarget));
    setBusy(false);
    setResult(res);
    if (res.ok) router.refresh();
  }

  const preview = splitLines(en).length ? splitLines(en) : splitLines(ko);

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      {result && !result.ok && (
        <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {result.error}
        </p>
      )}
      {result?.ok && (
        <p role="status" className="rounded-xl bg-brand-soft px-4 py-3 text-sm font-medium text-brand-dark">
          {result.message}
        </p>
      )}

      <section className="rounded-2xl border border-line bg-white p-6">
        <h2 className="mb-1 text-lg font-semibold">Preview</h2>
        <p className="mb-3 text-xs text-muted">This is how the tab looks at the top of the site.</p>
        {preview.length > 0 ? (
          <Marquee
            messages={preview}
            className="rounded-lg bg-brand-dark py-2.5 text-[0.8rem] font-medium tracking-wide text-white"
          />
        ) : (
          <p className="rounded-lg bg-cream px-4 py-3 text-sm text-muted">
            The tab is empty, so it is hidden on the site.
          </p>
        )}
      </section>

      <section className="rounded-2xl border border-line bg-white p-6">
        <p className="mb-5 text-xs text-muted">
          Write one message per line. Several lines scroll one after another. Leave both boxes empty to
          hide the tab.
        </p>
        <div className="grid gap-5 md:grid-cols-2">
          <label className="block text-sm font-medium">
            Text (Korean)
            <textarea
              name="contentKo"
              rows={4}
              value={ko}
              onChange={(e) => setKo(e.target.value)}
              className={areaClass}
              placeholder="🔥 플래시 세일: 전 제품 최대 50% 할인!"
            />
          </label>
          <label className="block text-sm font-medium">
            Text (English)
            <textarea
              name="contentEn"
              rows={4}
              value={en}
              onChange={(e) => setEn(e.target.value)}
              className={areaClass}
              placeholder="🔥 FLASH SALE: Up to 50% off all skincare!"
            />
          </label>
        </div>
      </section>

      <button
        disabled={busy}
        className="rounded-full bg-brand px-8 py-3 text-sm font-semibold text-white hover:bg-brand-dark disabled:opacity-60"
      >
        {busy ? "Saving..." : "Save changes"}
      </button>
    </form>
  );
}
