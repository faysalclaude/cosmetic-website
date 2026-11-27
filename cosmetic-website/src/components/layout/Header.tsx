"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Menu, Search, ShoppingBag, X } from "lucide-react";
import { Link, useRouter } from "@/i18n/navigation";
import LanguageSwitcher from "./LanguageSwitcher";
import { selectCount, useCartStore } from "@/store/cart";
import { useMounted } from "@/lib/use-mounted";
import { siteConfig } from "@/lib/site";
import UserMenu from "@/components/auth/UserMenu";

const navLink =
  "text-sm font-medium text-ink transition-colors hover:text-brand";

export default function Header() {
  const t = useTranslations();
  const router = useRouter();
  const mounted = useMounted();
  const count = useCartStore(selectCount);
  const openCart = useCartStore((s) => s.open);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  function onSearch(e: React.FormEvent) {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;
    setMenuOpen(false);
    setSearchOpen(false);
    router.push(`/product-list?q=${encodeURIComponent(q)}`);
  }

  const searchForm = (
    <form onSubmit={onSearch} className="relative w-full">
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={t("Header.searchPlaceholder")}
        aria-label={t("Header.search")}
        autoFocus={searchOpen}
        className="w-full rounded-full border border-line bg-white py-2.5 pr-11 pl-5 text-sm outline-none transition-colors focus:border-brand"
      />
      <button
        type="submit"
        aria-label={t("Header.search")}
        className="absolute top-1/2 right-4 -translate-y-1/2 text-muted hover:text-brand"
      >
        <Search size={18} />
      </button>
    </form>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-cream/95 backdrop-blur">
      <div className="container-page grid h-16 grid-cols-[1fr_auto_1fr] items-center gap-4 md:h-20">
        {/* left: menu */}
        <nav className="flex items-center gap-8" aria-label="Main">
          <button
            className="md:hidden"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={t("Common.menu")}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          <Link href="/product-list" className={`${navLink} hidden md:block`}>
            {t("Common.products")}
          </Link>
          <Link href="/blog" className={`${navLink} hidden md:block`}>
            {t("Common.blog")}
          </Link>
        </nav>

        {/* centre: logo */}
        <Link
          href="/"
          className="font-logo text-2xl font-medium tracking-[0.14em] text-brand-dark md:text-4xl"
        >
          {siteConfig.logoText}
        </Link>

        {/* right: search, user, language, cart */}
        <div className="flex items-center justify-end gap-3 sm:gap-5">
          <button
            onClick={() => setSearchOpen((v) => !v)}
            aria-label={t("Header.search")}
            aria-expanded={searchOpen}
            className="hidden text-ink transition-colors hover:text-brand md:block"
          >
            <Search size={20} />
          </button>
          <UserMenu />
          <div className="hidden sm:block">
            <LanguageSwitcher />
          </div>
          <button onClick={openCart} className="relative text-ink hover:text-brand" aria-label={t("Common.cart")}>
            <ShoppingBag size={22} />
            <span className="absolute -top-2 -right-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand px-1 text-[0.7rem] font-semibold text-white">
              {mounted ? count : 0}
            </span>
          </button>
        </div>
      </div>

      {/* desktop search panel */}
      {searchOpen && (
        <div className="hidden border-t border-line/70 bg-cream py-4 md:block">
          <div className="container-page mx-auto max-w-xl">{searchForm}</div>
        </div>
      )}

      {/* mobile menu */}
      {menuOpen && (
        <div className="border-t border-line/70 bg-cream px-4 py-4 md:hidden">
          <div className="mb-4">{searchForm}</div>
          <div className="flex flex-col gap-3 text-sm font-medium">
            <Link href="/product-list" onClick={() => setMenuOpen(false)}>
              {t("Common.products")}
            </Link>
            <Link href="/blog" onClick={() => setMenuOpen(false)}>
              {t("Common.blog")}
            </Link>
            <div className="sm:hidden">
              <LanguageSwitcher />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
