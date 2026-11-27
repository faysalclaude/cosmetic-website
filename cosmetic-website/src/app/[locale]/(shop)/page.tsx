import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import HeroSlider from "@/components/home/HeroSlider";
import CategoryStrip from "@/components/home/CategoryStrip";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import WhereToBuy from "@/components/home/WhereToBuy";
import BlogPreview from "@/components/home/BlogPreview";
import { getCategories } from "@/lib/data/categories";
import { getProducts } from "@/lib/data/products";
import { getPublishedPosts } from "@/lib/data/blog";

export const revalidate = 60;

type Params = Promise<{ locale: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Home" });
  return {
    title: { absolute: t("metaTitle") },
    description: t("metaDescription"),
    alternates: {
      canonical: locale === "en" ? "/en" : "/",
      languages: { ko: "/", en: "/en" },
    },
    openGraph: {
      title: t("metaTitle"),
      description: t("metaDescription"),
      type: "website",
      locale: locale === "en" ? "en_US" : "ko_KR",
    },
  };
}

export default async function HomePage({ params }: { params: Params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [products, categories, posts] = await Promise.all([
    getProducts(),
    getCategories(),
    getPublishedPosts(3),
  ]);

  const counts: Record<string, number> = {};
  for (const p of products) counts[p.category] = (counts[p.category] ?? 0) + 1;

  return (
    <>
      <HeroSlider products={products} />
      <CategoryStrip categories={categories} counts={counts} />
      <FeaturedProducts products={products} />
      <WhereToBuy />
      <BlogPreview posts={posts} />
    </>
  );
}