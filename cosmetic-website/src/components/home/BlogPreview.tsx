import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { formatDateLocale } from "@/lib/format";
import { loc } from "@/lib/utils";
import type { BlogPost } from "@/types";

/** One featured (latest) blog post. Animation and a slider can be added later. */
export default function BlogPreview({ posts }: { posts: BlogPost[] }) {
  const t = useTranslations("Home");
  const locale = useLocale();
  const post = posts[0];
  if (!post) return null;

  const category = loc(post.category, locale);

  return (
    <section className="container-page py-16 md:py-24">
      <div className="mb-10 flex items-end justify-between gap-4">
        <h2 className="text-4xl md:text-5xl">{t("blogTitle")}</h2>
        <Link
          href="/blog"
          className="text-xs font-medium tracking-[0.18em] text-gold uppercase underline-offset-4 hover:underline"
        >
          {t("viewAll")}
        </Link>
      </div>

      <Link
        href={`/blog/${post.slug}`}
        className="group grid overflow-hidden rounded-3xl border border-line/70 bg-cream md:grid-cols-2"
      >
        <div className="relative aspect-[4/3] bg-gradient-to-br from-brand-soft to-sand md:aspect-auto md:min-h-[22rem]">
          {post.coverUrl && (
            <Image
              src={post.coverUrl}
              alt=""
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          )}
        </div>
        <div className="flex flex-col justify-center p-8 md:p-12">
          {category && (
            <p className="mb-3 text-[0.7rem] font-semibold tracking-[0.2em] text-gold uppercase">
              {category}
            </p>
          )}
          <h3 className="font-display text-3xl text-brand-dark md:text-4xl">{loc(post.title, locale)}</h3>
          <p className="mt-4 line-clamp-4 leading-relaxed text-muted">{loc(post.excerpt, locale)}</p>
          <div className="mt-6 flex items-center gap-4 text-sm">
            {post.publishedAt && (
              <span className="text-muted">{formatDateLocale(post.publishedAt, locale)}</span>
            )}
            <span className="font-medium text-brand underline-offset-4 group-hover:underline">
              {t("readMore")} →
            </span>
          </div>
        </div>
      </Link>
    </section>
  );
}
