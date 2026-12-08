import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const locales = ["en", "es", "ru", "fr", "de", "zh"];
const defaultLocale = "en";

/** Collapse trailing slashes; the canonical form has none (`/en`, not `/en/`). */
function stripTrailingSlash(pathname: string): string {
  return pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
}

export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Skip static files, API routes, etc.
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/public") ||
    pathname.startsWith("/packaging") ||
    pathname.match(/\.(jpg|png|svg|ico|pdf|xml|txt|js|css)$/)
  ) {
    return NextResponse.next();
  }

  // Skip file extensions even with locale prefix (e.g., /zh/Catalog.pdf)
  if (pathname.match(/\.(jpg|png|svg|ico|pdf|xml|txt|js|css|woff2?|ttf|eot)$/)) {
    return NextResponse.next();
  }

  const normalized = stripTrailingSlash(pathname);

  // Check if path already has a locale prefix
  const pathnameHasLocale = locales.some(
    (locale) => normalized === `/${locale}` || normalized.startsWith(`/${locale}/`)
  );

  if (pathnameHasLocale) {
    // Canonical form carries no trailing slash. Measured behaviour: Next.js
    // normalises a trailing slash (`/en/` -> `/en`) with a 308 BEFORE middleware
    // runs, so this branch normally does not fire. It is kept as a guard so a
    // slash-suffixed variant can never be served as-is if that changes, and so
    // the locale redirect below always builds a slash-free destination.
    if (normalized !== pathname) {
      const cleanUrl = new URL(normalized, request.url);
      cleanUrl.search = request.nextUrl.search;
      return NextResponse.redirect(cleanUrl, 301);
    }
    return NextResponse.next();
  }

  // The bare root always resolves to the site default language, English.
  //
  // It used to be negotiated from Accept-Language and rewritten to that locale
  // with a 200, which meant a browser whose first language is Chinese landed on
  // /zh and a first-time visitor could never tell what the site's default is.
  // The site is an English-first B2B export catalogue and every page advertises
  // x-default as /en, so the root is now a permanent (301) hop to /en: one
  // canonical entry point, no per-visitor variation, and nothing for a shared
  // cache to get wrong. Visitors who want another language use the header
  // switcher, and the localised URLs (/es, /ru, /fr, /de, /zh) stay untouched.
  if (normalized === "/") {
    const rootUrl = new URL(`/${defaultLocale}`, request.url);
    rootUrl.search = request.nextUrl.search;
    return NextResponse.redirect(rootUrl, 301);
  }

  // Every other non-prefixed path is a legacy or unprefixed URL, so it is sent to
  // the default locale. This used to follow Accept-Language too; a single 301
  // destination per URL is what keeps link equity and duplicate-content handling
  // predictable. `normalized` keeps the destination slash-free so the redirect
  // lands directly on the canonical URL in a single hop.
  const newUrl = new URL(`/${defaultLocale}${normalized}`, request.url);
  newUrl.search = request.nextUrl.search;
  return NextResponse.redirect(newUrl, 301);
}

export const config = {
  matcher: ["/((?!_next|api|public|packaging|.*\\..*).*)"],
};
