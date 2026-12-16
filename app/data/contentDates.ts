/**
 * Last-modified dates for static routes, taken from the real git history of
 * each page file (via the GitHub commits API for the repository). Used by
 * app/sitemap.ts so `lastModified` reflects when a page's content actually
 * changed, instead of the build timestamp (which changes on every deploy and
 * tells crawlers every page is "new" every time).
 *
 * When you edit a page, update its date here.
 */
export const STATIC_PAGE_LASTMOD: Record<string, string> = {
  "": "2026-12-09",
  "/about": "2026-12-15",
  "/oem-odm": "2026-12-15",
  "/packing": "2026-12-15",
  "/testing": "2026-12-15",
  "/contact": "2026-12-15",
  "/privacy": "2026-12-02",
  "/blog": "2026-10-18",
  "/certifications": "2026-12-15",
  "/factory": "2026-12-15",
  "/quality": "2026-12-15",
  "/exhibitions": "2026-12-15",
  "/products": "2026-12-12",
  "/products/all": "2026-12-09",
};

/** Latest commit dates of the content data modules. */
export const PRODUCTS_DATA_LASTMOD = "2026-12-09";
export const BLOG_DATA_LASTMOD = "2026-12-09";
export const WIPER_SIZE_DATA_LASTMOD = "2026-12-06";
