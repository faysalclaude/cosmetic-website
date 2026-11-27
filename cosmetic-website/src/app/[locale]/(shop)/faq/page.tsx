import { setRequestLocale } from "next-intl/server";
import FaqPage from "@/components/pages/FaqPage";
import { siteMetadata } from "@/components/pages/SitePage";

export const revalidate = 60;
export const generateMetadata = siteMetadata("faq");

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <FaqPage />;
}