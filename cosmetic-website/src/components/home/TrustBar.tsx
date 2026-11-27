import { useLocale, useTranslations } from "next-intl";
import { FlaskConical, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import { siteConfig } from "@/lib/site";
import { formatKRW } from "@/lib/utils";

export default function TrustBar() {
  const t = useTranslations("Home");
  const locale = useLocale();

  const items = [
    {
      icon: Truck,
      text: t("trustShipping", { amount: formatKRW(siteConfig.shipping.freeOver, locale) }),
    },
    { icon: ShieldCheck, text: t("trustPayment") },
    { icon: RotateCcw, text: t("trustReturns") },
    { icon: FlaskConical, text: t("trustClinical") },
  ];

  return (
    <section className="border-y border-line bg-white">
      <div className="container-page grid grid-cols-2 gap-x-4 gap-y-5 py-6 lg:grid-cols-4">
        {items.map(({ icon: Icon, text }) => (
          <div key={text} className="flex items-center gap-3 text-sm font-medium">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
              <Icon size={18} />
            </span>
            <span className="leading-snug">{text}</span>
          </div>
        ))}
      </div>
    </section>
  );
}