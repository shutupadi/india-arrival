import createMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";
import { routing, LOCALE_COOKIE } from "@/i18n/routing";
import { isLocale, localeCodes, defaultLocale } from "@/i18n/locales";

const handleI18nRouting = createMiddleware(routing);

/**
 * Honour a language the visitor chose earlier. We never redirect based on the
 * Accept-Language header alone; instead the UI suggests a language.
 */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const firstSegment = pathname.split("/")[1] ?? "";
  const hasPrefix = (localeCodes as string[]).includes(firstSegment);
  const chosen = request.cookies.get(LOCALE_COOKIE)?.value;

  if (!hasPrefix && isLocale(chosen) && chosen !== defaultLocale && request.method === "GET") {
    const url = request.nextUrl.clone();
    url.pathname = `/${chosen}${pathname === "/" ? "" : pathname}`;
    url.search = search;
    return NextResponse.redirect(url);
  }
  return handleI18nRouting(request);
}

export const config = {
  // Skip API routes, Next internals and files with an extension.
  matcher: "/((?!api|_next|_vercel|.*\\..*).*)",
};
