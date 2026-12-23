import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { t } from "@/lib/i18n";

export function DocPage({ locale, title }: { locale: Locale; title: string }) {
  const c = t(locale);
  return (
    <main className="mx-auto max-w-3xl px-5 py-16">
      <h1 className="text-4xl font-semibold">{title}</h1>
      <p className="mt-6 leading-7 text-steel">{c.legalPending}</p>
      <Link href={`/${locale}`} className="mt-8 inline-block text-samurai">
        {c.backHome}
      </Link>
    </main>
  );
}
