import { notFound, redirect } from "next/navigation";
import { siteConfig } from "@/lib/config";
import { isLocale, t } from "@/lib/i18n";
import { pageMetadata } from "@/lib/meta";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata(locale, "/login");
}

export default async function LoginPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  if (siteConfig.loginUrl) redirect(siteConfig.loginUrl);
  const c = t(locale);
  return (
    <main className="mx-auto max-w-3xl px-5 py-16">
      <h1 className="text-4xl font-semibold">{c.loginTitle}</h1>
      <p className="mt-6 border border-samurai/40 bg-samurai/10 px-4 py-4" data-placeholder="login">
        {c.loginPlaceholder}
      </p>
    </main>
  );
}
