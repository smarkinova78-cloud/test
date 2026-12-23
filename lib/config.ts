export const siteConfig = {
  telegram: process.env.NEXT_PUBLIC_TELEGRAM_MANAGER?.trim() || "",
  analyticsSrc: process.env.NEXT_PUBLIC_ANALYTICS_SRC?.trim() || "",
};

export function managerHref(locale: string) {
  return siteConfig.telegram || `/${locale}/contact`;
}
