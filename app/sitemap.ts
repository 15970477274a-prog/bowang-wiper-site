import { MetadataRoute } from "next";
import { allProducts } from "./data/products";
import { CATEGORY_SLUGS, CATEGORY_MAP } from "./data/categories";
import { blogPosts } from "./data/blog";
import { WIPER_MODELS } from "./data/wiperSizeData";
import {
  STATIC_PAGE_LASTMOD,
  PRODUCTS_DATA_LASTMOD,
  BLOG_DATA_LASTMOD,
  WIPER_SIZE_DATA_LASTMOD,
} from "./data/contentDates";

const locales = ["en", "es", "ru", "fr", "de", "zh"];
const baseUrl = "https://www.lelionautopart.com";
// Real last-commit dates of the content data files (see contentDates.ts).
const PRODUCT_LASTMOD = new Date(PRODUCTS_DATA_LASTMOD);
const BLOG_LASTMOD = new Date(BLOG_DATA_LASTMOD);
// Wiper-size data was generated on this date from the WiperIndex catalogue.
const WIPER_SIZE_LASTMOD = new Date(WIPER_SIZE_DATA_LASTMOD);
function staticLastmod(path: string): Date {
  return new Date(STATIC_PAGE_LASTMOD[path] ?? "2026-12-09");
}
const categorySlugs = CATEGORY_SLUGS;

// How many products each series holds, keyed by slug. Only series with more
// products than a single listing page can show are worth a separate /all URL —
// for the small ones the /all page would just duplicate the category page.
const PER_PAGE = 12;
const seriesCount: Record<string, number> = {};
for (const product of allProducts) {
  for (const cat of categorySlugs) {
    if (CATEGORY_MAP[cat] === product.category) {
      seriesCount[cat] = (seriesCount[cat] || 0) + 1;
    }
  }
}

// Build a complete, reciprocal hreflang map for any locale-neutral path.
// e.g. hreflangFor("/products/bw-861") returns:
//   { en: ".../en/products/bw-861", es: ".../es/products/bw-861", ...,
//     zh: ".../zh/products/bw-861", "x-default": ".../en/products/bw-861" }
// Every URL node lists all 7 languages INCLUDING itself (self-referencing),
// which is what Google requires for sitemap-level hreflang. Previously only
// the 6 OEM/ODM entries carried alternates; now every entry does.
function hreflangFor(pathAfterLocale: string): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const l of locales) {
    languages[l] = baseUrl + "/" + l + pathAfterLocale;
  }
  languages["x-default"] = baseUrl + "/en" + pathAfterLocale;
  return languages;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    const prefix = "/" + locale;

    // Static routes
    entries.push(
      { url: baseUrl + prefix, lastModified: staticLastmod(""), changeFrequency: "weekly" as const, priority: 1.0, alternates: { languages: hreflangFor("") } },
      { url: baseUrl + prefix + "/products", lastModified: staticLastmod("/products"), changeFrequency: "weekly" as const, priority: 0.8, alternates: { languages: hreflangFor("/products") } },
      { url: baseUrl + prefix + "/about", lastModified: staticLastmod("/about"), changeFrequency: "monthly" as const, priority: 0.7, alternates: { languages: hreflangFor("/about") } },
      { url: baseUrl + prefix + "/oem-odm", lastModified: staticLastmod("/oem-odm"), changeFrequency: "monthly" as const, priority: 0.8, alternates: { languages: hreflangFor("/oem-odm") } },
      { url: baseUrl + prefix + "/packing", lastModified: staticLastmod("/packing"), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: hreflangFor("/packing") } },
      { url: baseUrl + prefix + "/testing", lastModified: staticLastmod("/testing"), changeFrequency: "monthly" as const, priority: 0.7, alternates: { languages: hreflangFor("/testing") } },
      { url: baseUrl + prefix + "/contact", lastModified: staticLastmod("/contact"), changeFrequency: "monthly" as const, priority: 0.7, alternates: { languages: hreflangFor("/contact") } },
      { url: baseUrl + prefix + "/privacy", lastModified: staticLastmod("/privacy"), changeFrequency: "yearly" as const, priority: 0.3, alternates: { languages: hreflangFor("/privacy") } },
      { url: baseUrl + prefix + "/blog", lastModified: BLOG_LASTMOD, changeFrequency: "weekly" as const, priority: 0.7, alternates: { languages: hreflangFor("/blog") } },
      { url: baseUrl + prefix + "/certifications", lastModified: staticLastmod("/certifications"), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: hreflangFor("/certifications") } },
      { url: baseUrl + prefix + "/factory", lastModified: staticLastmod("/factory"), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: hreflangFor("/factory") } },
      { url: baseUrl + prefix + "/quality", lastModified: staticLastmod("/quality"), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: hreflangFor("/quality") } },
      { url: baseUrl + prefix + "/exhibitions", lastModified: staticLastmod("/exhibitions"), changeFrequency: "monthly" as const, priority: 0.5, alternates: { languages: hreflangFor("/exhibitions") } },
    );

    // Full-catalogue listing. The page existed but was missing from the sitemap, so
    // the 343 product anchors it carries had no discovery path from Google.
    entries.push({
      url: baseUrl + prefix + "/products/all",
      lastModified: staticLastmod("/products/all"),
      changeFrequency: "weekly" as const,
      priority: 0.7,
      alternates: { languages: hreflangFor("/products/all") },
    });

    // Category routes
    for (const cat of categorySlugs) {
      entries.push({
        url: baseUrl + prefix + "/products/category/" + cat,
        lastModified: PRODUCT_LASTMOD,
        changeFrequency: "weekly" as const,
        priority: 0.7,
        alternates: { languages: hreflangFor("/products/category/" + cat) },
      });
    }

    // Per-series full listings — every product of the series on one crawlable page.
    // Listed only where pagination actually hides products from the category page.
    for (const cat of categorySlugs) {
      if ((seriesCount[cat] || 0) <= PER_PAGE) continue;
      entries.push({
        url: baseUrl + prefix + "/products/category/" + cat + "/all",
        lastModified: PRODUCT_LASTMOD,
        changeFrequency: "weekly" as const,
        priority: 0.6,
        alternates: { languages: hreflangFor("/products/category/" + cat + "/all") },
      });
    }

    // Product routes
    for (const product of allProducts) {
      entries.push({
        url: baseUrl + prefix + "/products/" + product.id,
        lastModified: PRODUCT_LASTMOD,
        changeFrequency: "weekly" as const,
        priority: 0.8,
        alternates: { languages: hreflangFor("/products/" + product.id) },
      });
    }

    // Wiper-size reference pages. These target "<model> wiper blade size"
    // queries, which make up ~17% of the wiper keyword demand we measured.
    entries.push({
      url: baseUrl + prefix + "/wiper-blade-size",
      lastModified: WIPER_SIZE_LASTMOD,
      changeFrequency: "monthly" as const,
      priority: 0.7,
      alternates: { languages: hreflangFor("/wiper-blade-size") },
    });
    for (const model of WIPER_MODELS) {
      entries.push({
        url: baseUrl + prefix + "/wiper-blade-size/" + model.slug,
        lastModified: WIPER_SIZE_LASTMOD,
        changeFrequency: "monthly" as const,
        priority: 0.6,
        alternates: { languages: hreflangFor("/wiper-blade-size/" + model.slug) },
      });
    }

    // Blog routes
    for (const post of blogPosts) {
      entries.push({
        url: baseUrl + prefix + "/blog/" + post.id,
        lastModified: new Date(post.date),
        changeFrequency: "monthly" as const,
        priority: 0.8,
        alternates: { languages: hreflangFor("/blog/" + post.id) },
      });
    }
  }

  return entries;
}
