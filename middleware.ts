import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const COOKIE = "samurai_lang";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  if (pathname === "/") {
    const saved = request.cookies.get(COOKIE)?.value;
    const locale = saved === "ru" ? "ru" : "en";
    const forwardedHost = request.headers.get("x-forwarded-host")?.split(",")[0]?.trim();
    const host = forwardedHost || request.headers.get("host") || "";
    const publicHost = host && !host.startsWith("localhost") && !host.startsWith("127.");
    if (publicHost) {
      const proto = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim() || "https";
      return NextResponse.redirect(`${proto}://${host}/${locale}`);
    }
    const url = request.nextUrl.clone();
    url.pathname = `/${locale}`;
    return NextResponse.redirect(url);
  }

  const locale = pathname.startsWith("/ru") ? "ru" : pathname.startsWith("/en") ? "en" : null;
  const requestHeaders = new Headers(request.headers);
  if (locale) requestHeaders.set("x-locale", locale);
  const response = NextResponse.next({ request: { headers: requestHeaders } });
  if (locale) {
    response.cookies.set(COOKIE, locale, { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" });
  }
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
