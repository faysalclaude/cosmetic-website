import { Suspense } from "react";
import { setRequestLocale } from "next-intl/server";
import ProductListView from "@/components/product/ProductListView";
import { getCategories } from "@/lib/data/categories";
import { getProducts } from "@/lib/data/products";

export const revalidate = 60;

type Params = Promise<{ locale: string }>;

export default async function ProductListPage({ params }: { params: Params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [products, categories] = await Promise.all([getProducts(), getCategories()]);
  return (
    <Suspense fallback={null}>
      <ProductListView products={products} categories={categories} />
    </Suspense>
  );
}