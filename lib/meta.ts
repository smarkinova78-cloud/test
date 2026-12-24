import type { Metadata } from "next";
import type { Locale } from "@/lib/i18n";
import { t } from "@/lib/i18n";

export function pageMetadata(locale: Locale, path = ""): Metadata {
  const c = t(locale);
  const canonical = `/${locale}${path}`;
  return {
    title: c.metaTitle,
    description: c.metaDescription,
    alternates: {
      canonical,
      languages: {
        en: `/en${path}`,
        ru: `/ru${path}`,
        "x-default": `/en${path}`,
      },
    },
    openGraph: {
      title: c.metaTitle,
      description: c.metaDescription,
      locale: locale === "ru" ? "ru_RU" : "en_US",
      type: "website",
    },
  };
}
