const nextConfig = {
  reactStrictMode: true,
  experimental: {
    // Required for app/global-not-found.tsx. The app has no single root layout
    // anymore — app/[lang]/layout.tsx owns <html> so the lang attribute can be
    // rendered per locale — which is precisely when Next.js needs this flag to
    // serve a branded 404 for URLs that match no route at all.
    globalNotFound: true,
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "*.lelionautopart.com" },
      { protocol: "https", hostname: "sc02.alicdn.com" },
      { protocol: "https", hostname: "**.faiusr.com" },
      { protocol: "https", hostname: "*.edgeone.dev" },
      { protocol: "https", hostname: "*.r2.dev" },
    ],
    // Serve the files as they are instead of going through Vercel's image
    // optimizer. That optimizer started answering 402
    // OPTIMIZED_IMAGE_REQUEST_PAYMENT_REQUIRED once the transformation quota ran
    // out, and only variants already in the cache kept working -- 19 of 140
    // images across twelve pages rendered blank, and the 402 itself is cacheable
    // for a day. Source files are 800x800 JPEGs of 11-41 KB, so resizing and
    // AVIF/WebP were saving little to begin with; dropping them makes the pages
    // independent of a quota that is not under this project's control.
    unoptimized: true,
    formats: ["image/avif", "image/webp"],
    deviceSizes: [480, 640, 768, 1024, 1280, 1536],
    imageSizes: [128, 256, 384],
  },
  async headers() {
    return [
      // The bare root is a constant 301 to /en (see proxy.ts), so the response is
      // the same for every visitor and may be cached at the edge. It used to be
      // negotiated from Accept-Language, which forced Vary plus two no-store
      // directives because the same URL produced six bodies.
      { source: "/", headers: [
        { key: "Cache-Control", value: "public, max-age=0, s-maxage=86400" },
      ] },
      { source: "/(.*)", headers: [
        // No `Vary: Accept-Language` any more: once the root stopped being
        // negotiated, no response in the app depends on the request's language
        // (each locale is its own URL), and a Vary on it only split every cache
        // entry six ways for identical bytes.
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "SAMEORIGIN" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "X-XSS-Protection", value: "1; mode=block" },
        { key: "Content-Security-Policy", value: [
          "default-src 'self'",
          "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.gstatic.com https://analytics.ahrefs.com",
          "style-src 'self' 'unsafe-inline'",
          "img-src 'self' https://sc02.alicdn.com https://i.ytimg.com https://*.r2.dev https://*.edgeone.dev data:",
          "font-src 'self'",
          "connect-src 'self' https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://analytics.ahrefs.com",
          "frame-src 'self' https://www.google.com https://www.youtube.com https://www.youtube-nocookie.com",
          "object-src 'none'",
          "base-uri 'self'",
          "form-action 'self'",
        ].join("; ") },
      ] },
      // Images are content-stable: replacing one means a new file, and Vercel
      // appends ?dpl=<deployment> to every public asset URL in the HTML, so a
      // deploy changes the URL and busts the cache by itself. A one-day TTL only
      // bought revalidation traffic: PageSpeed Insights (2026-11-30) counted
      // 87 KiB (mobile) / 275 KiB (desktop) of repeat downloads that a longer
      // lifetime would have served from cache. One year + immutable is what the
      // audit asks for, and the ?dpl= query keeps it safe to publish.
      { source: "/:path*.(png|jpg|jpeg|gif|webp|avif|ico|svg)", headers: [
        { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
      ] },
      { source: "/:path*.(pdf|woff|woff2)", headers: [
        { key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" },
      ] },
      // llms.txt and llms-full.txt are plain static files - nothing renders them
      // per request - so the only thing between a crawler and the bytes is the
      // CDN cache. Lighthouse's "agentic browsing > llms.txt" audit fetches with
      // a hard 2s budget (core/gather/gatherers/agentic/llms-txt.js) and
      // disableCache: true, so a cache MISS turns into an origin round trip that
      // blows the budget. With s-maxage=86400 every PoP went cold once a day,
      // which is why the audit passed and failed at random on identical content.
      // 30 days + stale-while-revalidate keeps every PoP warm; a browser still
      // revalidates after an hour, so an edit shows up without a purge.
      { source: "/llms.txt", headers: [
        { key: "Cache-Control", value: "public, max-age=3600, s-maxage=2592000, stale-while-revalidate=2592000" },
      ] },
      { source: "/llms-full.txt", headers: [
        { key: "Cache-Control", value: "public, max-age=3600, s-maxage=2592000, stale-while-revalidate=2592000" },
      ] },
    ];
  },
};

module.exports = { ...nextConfig, async redirects() { return [
  // --- Canonical entry points, 2026-10-15 ---
  // Goal: one permanent (301) hop into the canonical, slash-free, localised URL.
  // The locale middleware already handles non-prefixed paths; these rules add the
  // host-level collapse.
  //
  // IMPORTANT: Vercel currently answers `lelionautopart.com` with its own
  // dashboard-level "Redirect to Primary Domain" (308) BEFORE the app runs, so
  // the two apex rules below stay dormant until that setting is switched off in
  // the Vercel project. Host-specific rules must come first, otherwise { source: "/" }
  // would match the apex root before the host rule is evaluated.
  //
  // The apex root lands on `https://www.../` rather than `/en` so that host
  // collapse stays a single, host-only concern; the bare root on www then does
  // its own 301 to /en in the middleware (see proxy.ts).
  // The apex root jumps straight to the English home in one hop: the bare root on
  // www is itself a 301 to /en (see proxy.ts), so pointing at `/` here would make
  // an apex visitor pay two redirects for nothing.
  { source: "/", has: [{ type: "host", value: "lelionautopart.com" }], destination: "https://www.lelionautopart.com/en", statusCode: 301 },
  { source: "/:path+", has: [{ type: "host", value: "lelionautopart.com" }], destination: "https://www.lelionautopart.com/:path+", statusCode: 301 },
  // There is deliberately no `{ source: "/", destination: "/en" }` rule here.
  // next.config redirects are evaluated BEFORE middleware, so a site-wide root
  // rule here would bypass the middleware's trailing-slash and query-string
  // handling entirely. The bare root is owned by proxy.ts, which 301s it to /en.
  { source: "/:lang/Catalog.pdf", destination: "/Catalog.pdf", permanent: true },
  // Legacy slugs point at the unprefixed path, not at /en: next.config redirects
  // run before the middleware, so the middleware adds the locale prefix (and now
  // always adds /en, the site default) while keeping the corrected slug.
  //
  // statusCode 301 rather than permanent:true, which Next maps to 308 — same SEO
  // meaning, but the acceptance criteria for this change name 301 explicitly.
  { source: "/about-us", destination: "/about", statusCode: 301 },
  { source: "/contact-us", destination: "/contact", statusCode: 301 },
  // Old slugs reached with a language prefix, e.g. /en/about-us or /de/contact-us.
  // The two rules above only match the bare path, so these cover all six locales.
  // statusCode 301 keeps the code exact — permanent:true would publish a 308.
  { source: "/:lang/about-us", destination: "/:lang/about", statusCode: 301 },
  { source: "/:lang/contact-us", destination: "/:lang/contact", statusCode: 301 },
  // Product 8512900000-124 was renamed to bw-866-multifunction-wiper-blade.
  // statusCode 301 (rather than permanent:true, which Next maps to 308) matches the
  // requested permanent-redirect status exactly. :lang keeps the language prefix.
  { source: "/:lang/products/8512900000-124", destination: "/:lang/products/bw-866-multifunction-wiper-blade", statusCode: 301 },
  // --- Retired pages, 2026-10-12 (Special Wiper category removed + 5 Specific Fit items) ---
  { source: "/:lang/products/category/special-wiper/all", destination: "/:lang/products", statusCode: 301 },
  { source: "/:lang/products/category/special-wiper", destination: "/:lang/products", statusCode: 301 },
  { source: "/:lang/products/bw-201-specific-fit-tesla-model-x", destination: "/:lang/products/bw-201-spray-wiper-blade-tesla-modelx", statusCode: 301 },
  { source: "/:lang/products/bw-202-volvo-xc60-spray", destination: "/:lang/products/bw-202-spray-wiper-blade-volvo-xc60-2018", statusCode: 301 },
  { source: "/:lang/products/bw-203", destination: "/:lang/products/bw-203-spray-wiper-blade-benz-w222-2019", statusCode: 301 },
  { source: "/:lang/products/bw-204-mercedes-e-class-heated", destination: "/:lang/products/bw-204-electric-water-spraying-wiper-blade-bw-204", statusCode: 301 },
  { source: "/:lang/products/bw-205-volvo-v60-s60", destination: "/:lang/products/bw-205-electric-water-spraying-wiper-blade-bw-205", statusCode: 301 },
  // Owner decision, 2026-10-12: the two pages that sat under the removed Special Wiper
  // category are KEPT, not redirected - they now report Specific Fit.
  //   bw-825-special-wiper-blade-buick-enclave-2012-2017 (BW-825 / Buick Enclave 2012-2017)
  //   bw-829-special-wiper-blade-buick-encore-2013-2022   (BW-829 / Buick Encore 2013-2022)
  // Their URLs are unchanged, so no redirect is defined for either of them.
  // --- Retired pages, 2026-10-12 (Frameless Wiper category removed) ---
  // The two products below exist only once on the site, so they point at the category
  // page that now carries the survivors. statusCode 301 keeps the code exact (:lang
  // preserves the language prefix).
  { source: "/:lang/products/category/frameless-wiper/all", destination: "/:lang/products/category/specific-fit", statusCode: 301 },
  { source: "/:lang/products/category/frameless-wiper", destination: "/:lang/products/category/specific-fit", statusCode: 301 },
  { source: "/:lang/products/bw-802l-frameless-wiper-blade-factory-bw-802l", destination: "/:lang/products/category/specific-fit", statusCode: 301 },
  // --- Duplicate model numbers, 2026-10-12 (one page kept per model) ---
  // Each losing page points at the kept page for the same model, so link equity
  // follows the entry that stays. statusCode 301 keeps the code exact.
  { source: "/:lang/products/bw0302-283", destination: "/:lang/products/bw0302-278", statusCode: 301 },
  { source: "/:lang/products/bw0311-327", destination: "/:lang/products/bw0311-320", statusCode: 301 },
  { source: "/:lang/products/bw0333-338", destination: "/:lang/products/bw0333-293", statusCode: 301 },
  { source: "/:lang/products/bw3302-304", destination: "/:lang/products/bw3302-292", statusCode: 301 },
  { source: "/:lang/products/bw-001-360", destination: "/:lang/products/bw-001-audi-q7-rhd-wiper-arm", statusCode: 301 },
  { source: "/:lang/products/bw-002-361", destination: "/:lang/products/bw-002-audi-q7-lhd-wiper-arm", statusCode: 301 },
  { source: "/:lang/products/bw-027-front-right-wiper-arm-toyota-corolla-1993-1996", destination: "/:lang/products/bw-027-toyota-corolla-wiper-arm", statusCode: 301 },
  { source: "/:lang/products/bw-160-multi-functional-rear-wiper-blade-factory-bw160", destination: "/:lang/products/bw-160-rear-wiper-blade", statusCode: 301 },
  { source: "/:lang/products/bw-161-134", destination: "/:lang/products/bw-161-rear-wiper-blade", statusCode: 301 },
  { source: "/:lang/products/bw-861-multi-functional-wiper-blade-factory-bw861", destination: "/:lang/products/bw-861-multifunction-wiper-blade", statusCode: 301 },
  // Duplicate BW-808 facade page removed 2026-10-12; the kept page carries the
  // same product, so the losing URL points there. The golden and silver editions
  // are separate products and deliberately have no redirect.
  { source: "/:lang/products/bw-808-hybrid-wiper-blade-three-section-factory-bw808", destination: "/:lang/products/bw-808-hybrid-wiper", statusCode: 301 },
  // --- Rear Wiper Arm retired 2026-10-13 (category removed, 9 arm pages removed) ---
  // The nine BW***B arm pages pointed nowhere else in the catalogue, so they land on
  // the combined rear-wiper category; the category pages return to the product index.
  // statusCode 301 keeps the code exact (:lang covers all six locales).
  { source: "/:lang/products/bw0202b-rear-wiper-arm-bw0202b", destination: "/:lang/products/category/rear-wiper-combo", statusCode: 301 },
  { source: "/:lang/products/bw0208b-rear-wiper-arm-bw0208b", destination: "/:lang/products/category/rear-wiper-combo", statusCode: 301 },
  { source: "/:lang/products/bw0230b-rear-wiper-arm-bw0230b", destination: "/:lang/products/category/rear-wiper-combo", statusCode: 301 },
  { source: "/:lang/products/bw0247b-rear-wiper-arm-bw0247b", destination: "/:lang/products/category/rear-wiper-combo", statusCode: 301 },
  { source: "/:lang/products/bw0306b-rear-wiper-arm-bw0306b", destination: "/:lang/products/category/rear-wiper-combo", statusCode: 301 },
  { source: "/:lang/products/bw0307b-rear-wiper-arm-bw0307b", destination: "/:lang/products/category/rear-wiper-combo", statusCode: 301 },
  { source: "/:lang/products/bw0308b-rear-wiper-arm-bw0308b", destination: "/:lang/products/category/rear-wiper-combo", statusCode: 301 },
  { source: "/:lang/products/bw1105b-rear-wiper-arm-bw1105b", destination: "/:lang/products/category/rear-wiper-combo", statusCode: 301 },
  { source: "/:lang/products/bw1244b-rear-wiper-arm-bw1244b", destination: "/:lang/products/category/rear-wiper-combo", statusCode: 301 },
  { source: "/:lang/products/category/rear-wiper-arm/all", destination: "/:lang/products", statusCode: 301 },
  { source: "/:lang/products/category/rear-wiper-arm", destination: "/:lang/products", statusCode: 301 },
  // --- BW-405 duplicate retired 2026-10-14 ---
  // bw-405-classic-frame-wiper-blade (Universal) carried the same five images as
  // bw-405-frame-wiper-bw-405 (Frame Wiper), so the Universal facade is removed and
  // points at the surviving page. statusCode 301 keeps the code exact.
  { source: "/:lang/products/bw-405-classic-frame-wiper-blade", destination: "/:lang/products/bw-405-frame-wiper-bw-405", statusCode: 301 },
  // --- Duplicate product page consolidated, 2026-10-15 ---
  // bw-826-205 was the same product as bw-826-193: identical primary image AND the
  // same five gallery images, identical BW-826 spec sheet and MOQ, and literally the
  // same Spanish and Chinese name. Only the English name differed ("Wiper Blade" vs
  // "Wiper Blades") and the losing record also carried a typo ("sepcial wiper blade").
  // The surviving page is bw-826-193 — its name matches the catalogue's dominant
  // "... Wiper Blades for <vehicle>" style (116 records vs 44) and its description is
  // typo-free. As with the consolidations above, the losing record is also removed from
  // the product data (so it leaves sitemap.xml and static generation) together with its
  // translation entry. statusCode 301 keeps the code exact (:lang covers six locales).
  { source: "/:lang/products/bw-826-205", destination: "/:lang/products/bw-826-193", statusCode: 301 },
  // --- Duplicate product pages merged, 2026-11-27 (owner: same product) ---
  // BW3002 / MINI COOPER R50 R53 2001-2004 -> the richer record (9 spec fields vs 6).
  { source: "/:lang/products/bw3002-359", destination: "/:lang/products/bw3002-mini-cooper-rear-wiper-arm", statusCode: 301 },
  // BW-831 / Audi A1 A3 A4 A5 A6 A7 A8 Q3 -> the clean slug. The old slug hard-coded
  // "A6 C7 2012-2018" in its URL while the page fitted the whole A-series, so it was
  // both a duplicate and a conflicting scope claim.
  { source: "/:lang/products/bw-831-audi-a6-c7-wiper-blades-2012-2018-4g1998002a", destination: "/:lang/products/bw-831-170", statusCode: 301 },
  // --- Duplicate product pages merged, 2026-12-03 (same model + same vehicle) ---
  // Each losing record shares the same MPN and vehicle fitment as its kept page.
  // The losing record is also removed from the product data (so it leaves sitemap.xml
  // and static generation) together with its translation entry. statusCode 301 keeps
  // the code exact (:lang covers all six locales).
  { source: "/:lang/products/bw-704-front-wiper-blade-bmw-e34-1991-1995", destination: "/:lang/products/bw-704-166", statusCode: 301 },
  { source: "/:lang/products/bw-710-bw-710", destination: "/:lang/products/bw-710-218", statusCode: 301 },
  { source: "/:lang/products/bw-712-front-wiper-blade-honda-odyssey-2005-2008", destination: "/:lang/products/bw-712-161", statusCode: 301 },
  { source: "/:lang/products/bw-820-front-wiper-blade-vw-golfv-2003-2005", destination: "/:lang/products/bw-820-214", statusCode: 301 },
  { source: "/:lang/products/bw-821-front-wiper-blade-benz-cls-2006-2016", destination: "/:lang/products/bw-821-151", statusCode: 301 },
  { source: "/:lang/products/bw-829-188", destination: "/:lang/products/bw-829-183", statusCode: 301 },
  { source: "/:lang/products/bw-830-194", destination: "/:lang/products/bw-830-191", statusCode: 301 },
  { source: "/:lang/products/bw-831-192", destination: "/:lang/products/bw-831-175", statusCode: 301 },
  { source: "/:lang/products/bw-844-187", destination: "/:lang/products/bw-844-152", statusCode: 301 },
  { source: "/:lang/products/bw-848a-209", destination: "/:lang/products/bw-848a-208", statusCode: 301 },
  { source: "/:lang/products/bw-706-215", destination: "/:lang/products/bw-706-167", statusCode: 301 },
  { source: "/:lang/products/bw-706-221", destination: "/:lang/products/bw-706-167", statusCode: 301 },
  { source: "/:lang/products/bw-828-150", destination: "/:lang/products/bw-828-168", statusCode: 301 },
  { source: "/:lang/products/bw-828-211", destination: "/:lang/products/bw-828-168", statusCode: 301 },
  { source: "/:lang/products/bw-829-front-wiper-blade-bmw-e70-2012-2013", destination: "/:lang/products/bw-829-229", statusCode: 301 },
  { source: "/:lang/products/bw-840-216", destination: "/:lang/products/bw-840-148", statusCode: 301 },
  { source: "/:lang/products/bw-848a-207", destination: "/:lang/products/bw-848a-171", statusCode: 301 },
  // BW-841: the losing slug carried the "bade" typo (Bades -> Blades) plus a truncated
  // name ("...VW GOLF VIIC"); the kept slug is typo-free and its name is complete.
  { source: "/:lang/products/bw-841-front-wiper-bade-vw-golfvii-2012-2020", destination: "/:lang/products/bw-841-vw-golf7-5g1-mk7-variant-wiper-2012-2020", statusCode: 301 },
]; } };
