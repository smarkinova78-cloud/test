export const siteConfig = {
  registerUrl: process.env.NEXT_PUBLIC_AFFILIATE_REGISTER_URL?.trim() || "",
  loginUrl: process.env.NEXT_PUBLIC_AFFILIATE_LOGIN_URL?.trim() || "",
  telegram: process.env.NEXT_PUBLIC_TELEGRAM_MANAGER?.trim() || "",
  analyticsSrc: process.env.NEXT_PUBLIC_ANALYTICS_SRC?.trim() || "",
};

export function isConfigured(value: string) {
  return value.length > 0;
}
