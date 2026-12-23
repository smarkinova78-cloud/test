import { notFound } from "next/navigation";
import { DocPage } from "@/components/DocPage";
import { isLocale, t } from "@/lib/i18n";
import { pageMetadata } from "@/lib/meta";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata(locale, "/responsible-gambling");
}

export default async function ResponsiblePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <DocPage locale={locale} title={t(locale).footerRg} />;
}
