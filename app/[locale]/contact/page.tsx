import { notFound } from "next/navigation";
import { siteConfig } from "@/lib/config";
import { isLocale, t } from "@/lib/i18n";
import { pageMetadata } from "@/lib/meta";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata(locale, "/contact");
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const c = t(locale);
  return (
    <main className="mx-auto max-w-3xl px-5 py-16">
      <h1 className="text-4xl font-semibold">{c.contactTitle}</h1>
      {siteConfig.telegram ? (
        <p className="mt-6">
          {c.contactReady}{" "}
          <a className="text-samurai" href={siteConfig.telegram}>
            Telegram
          </a>
        </p>
      ) : (
        <p className="mt-6 border border-samurai/40 bg-samurai/10 px-4 py-4" data-placeholder="telegram">
          {c.contactPlaceholder}
        </p>
      )}
    </main>
  );
}
