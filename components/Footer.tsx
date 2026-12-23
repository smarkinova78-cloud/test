import Link from "next/link";
import { siteConfig } from "@/lib/config";
import type { Locale } from "@/lib/i18n";
import { t } from "@/lib/i18n";

export function Footer({ locale }: { locale: Locale }) {
  const c = t(locale);
  const loginHref = siteConfig.loginUrl || `/${locale}/login`;
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 md:grid-cols-[1fr_1.2fr]">
        <div>
          <p className="inline-flex h-10 w-10 items-center justify-center border border-samurai text-sm font-semibold">
            {c.age}
          </p>
          <p className="mt-4 text-sm text-steel">{c.ageNotice}</p>
          <p className="mt-2 max-w-md text-sm leading-6 text-steel">{c.cooperation}</p>
        </div>
        <nav className="flex flex-wrap gap-x-5 gap-y-3 text-sm text-steel" aria-label="Footer">
          <Link href={`/${locale}/terms`}>{c.footerTerms}</Link>
          <Link href={`/${locale}/privacy`}>{c.footerPrivacy}</Link>
          <Link href={`/${locale}/responsible-gambling`}>{c.footerRg}</Link>
          <Link href={`/${locale}/contact`}>{c.footerContact}</Link>
          <a href={loginHref}>{c.footerLogin}</a>
        </nav>
        {!siteConfig.analyticsSrc ? (
          <p className="text-xs text-steel md:col-span-2" data-placeholder="analytics">
            {c.analyticsOff}
          </p>
        ) : null}
      </div>
    </footer>
  );
}
