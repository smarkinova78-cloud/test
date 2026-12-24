export const siteConfig = {
  telegram: "https://t.me/MonetSupport",
  telegramHandle: "@MonetSupport",
  analyticsSrc: process.env.NEXT_PUBLIC_ANALYTICS_SRC?.trim() || "",
};

export function managerHref() {
  return siteConfig.telegram;
}
