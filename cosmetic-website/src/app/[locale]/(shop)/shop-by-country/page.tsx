import { setRequestLocale } from "next-intl/server";
import { SitePage, siteMetadata } from "@/components/pages/SitePage";

export const revalidate = 60;
export const generateMetadata = siteMetadata("shop-by-country");

export default async function ShopByCountryPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <SitePage slug="shop-by-country" />;
}