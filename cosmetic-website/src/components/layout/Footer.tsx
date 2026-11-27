import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { siteConfig } from "@/lib/site";
import NewsletterForm from "./NewsletterForm";

export default function Footer() {
  const t = useTranslations("Footer");
  const b = siteConfig.business;

  const help = [
    { href: "/contact-us", label: t("contact") },
    { href: "/terms-and-services", label: t("terms") },
    { href: "/privacy-policy", label: t("privacy") },
    { href: "/return-and-refund", label: t("refund") },
  ];
  const shop = [
    { href: "/shop-by-country", label: t("shopByCountry") },
    { href: "/product-list", label: t("skinAnswer") },
    { href: "/faq", label: t("faq") },
    { href: "/product-list", label: t("reviews") },
  ];

  return (
    <footer className="mt-20 bg-sand text-ink">
      <div className="container-page grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-1">
          <p className="font-logo mb-5 text-3xl font-medium tracking-[0.14em] text-brand-dark">
            {siteConfig.logoText}
          </p>
          <h3 className="mb-3 text-sm font-semibold tracking-wide uppercase">
            {t("connected")}
          </h3>
          <p className="mb-4 text-sm text-muted">{t("subscribeText")}</p>
          <NewsletterForm />
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold uppercase">{t("help")}</h3>
          <ul className="space-y-2 text-sm text-muted">
            {help.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-brand-dark">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold uppercase">{t("shop")}</h3>
          <ul className="space-y-2 text-sm text-muted">
            {shop.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className="hover:text-brand-dark">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold uppercase">
            {t("followUs")}
          </h3>
          <div className="flex gap-3">
            {["IG", "FB", "YT", "TT"].map((s) => (
              <a
                key={s}
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-gold-line text-xs text-brand-dark hover:bg-brand hover:text-white"
              >
                {s}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-gold-line/40">
        <div className="container-page space-y-1 py-6 text-xs text-muted">
          <p>
            {t("company")}: BELLA MARU | {t("ceo")}: {b.ceo} | {t("bizNo")}:{" "}
            {b.bizNo} | {t("ecommerceNo")}: {b.ecommerceNo}
          </p>
          <p>
            {t("address")}: Faymina House | {t("tel")}: +8201048383533 | {t("email")}:{" "}
            faysalahmetushan@gmail.com
          </p>
          <p>{t("demoNote")}</p>
          <p>
            © {new Date().getFullYear()} {siteConfig.logoText}. {t("rights")}
          </p>
          <p>Build by Faymina Group | Md Faysal Ahmed Bhuiyan</p>
        </div>
      </div>
    </footer>
  );
}