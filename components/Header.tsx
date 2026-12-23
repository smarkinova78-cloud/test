"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { siteConfig } from "@/lib/config";
import type { Locale } from "@/lib/i18n";
import { t } from "@/lib/i18n";

export function Header({ locale }: { locale: Locale }) {
  const c = t(locale);
  const [open, setOpen] = useState(false);
  const pathname = usePathname() || `/${locale}`;
  const other = locale === "en" ? "ru" : "en";
  const switched = pathname.replace(`/${locale}`, `/${other}`);
  const signupHref = siteConfig.registerUrl || `/${locale}/register`;
  const loginHref = siteConfig.loginUrl || `/${locale}/login`;
  const links = [
    [`/${locale}#benefits`, c.navBenefits],
    [`/${locale}#payouts`, c.navPayouts],
    [`/${locale}#referral`, c.navReferral],
    [`/${locale}#faq`, c.navFaq],
    [`/${locale}/contact`, c.navContact],
  ] as const;

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-obsidian/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <Link href={`/${locale}`} className="flex items-center gap-3 text-paper">
          <BrandMark className="h-8 w-8" />
          <span className="text-sm font-semibold tracking-[0.18em]">SAMURAI CASH</span>
        </Link>
        <nav className="hidden items-center gap-5 lg:flex" aria-label="Primary">
          {links.map(([href, label]) => (
            <a key={href} href={href} className="text-sm text-steel transition hover:text-paper">
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <div className="flex border border-white/15 text-xs font-semibold tracking-widest">
            <span className="bg-white/10 px-2 py-1 text-paper" aria-current="true">
              {locale === "en" ? c.langEn : c.langRu}
            </span>
            <Link href={switched} className="px-2 py-1 text-steel hover:text-paper" hrefLang={other} data-lang-switch={other}>
              {other === "en" ? c.langEn : c.langRu}
            </Link>
          </div>
          <a href={loginHref} className="hidden text-sm text-steel hover:text-paper sm:inline">
            {c.navLogin}
          </a>
          <a href={signupHref} className="hidden bg-samurai px-3 py-2 text-sm font-semibold text-paper sm:inline">
            {c.navSignup}
          </a>
          <button
            type="button"
            className="border border-white/15 p-2 lg:hidden"
            aria-expanded={open}
            aria-label={open ? c.menuClose : c.menuOpen}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
      {open ? (
        <nav className="border-t border-white/10 px-5 py-4 lg:hidden" aria-label="Mobile">
          <div className="flex flex-col gap-3">
            {links.map(([href, label]) => (
              <a key={href} href={href} className="text-paper" onClick={() => setOpen(false)}>
                {label}
              </a>
            ))}
            <a href={loginHref}>{c.navLogin}</a>
            <a href={signupHref} className="bg-samurai px-3 py-2 text-center font-semibold">
              {c.navSignup}
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
