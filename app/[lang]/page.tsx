import { allProducts } from "../data/products";
import { getProductTranslation } from "../data/productTranslations";
import HomeClient, { type FeaturedProduct, type BlogCard } from "../../components/HomeClient";
import { blogListItems } from "../data/blogList";
import { homeTabs } from "../data/homeTabs";

type Props = { params: Promise<{ lang: string }> };

const locales = ["en", "es", "ru", "fr", "de", "zh"] as const;
type Locale = (typeof locales)[number];

/**
 * Home page — server component.
 *
 * It used to be `"use client"` and read `allProducts` + `getProductTranslation`
 * directly, which shipped the whole catalogue (534 KB of JS) and the entire
 * product-translation table (2.1 MB of JS) to every visitor in order to render
 * three featured cards. Only those three products are now serialised into the
 * page; everything else stays on the server.
 */
export default async function Page({ params }: Props) {
  const { lang } = await params;
  const locale: Locale = (locales as readonly string[]).includes(lang)
    ? (lang as Locale)
    : "en";

  // Deliberately curated, not `slice(0, 3)`. The three cards are the shop
  // window for the whole catalogue, so they need to be the products that best
  // represent what the factory actually sells:
  //   BW-861  multi-adapter system — the "fewer SKUs, 98% coverage" pitch
  //   BW-160  multi-adapter rear blade — one SKU, 98% rear-arm coverage
  //   BW-026  Toyota Yaris/Vitz arm, supplied in RHD *and* LHD
  // The previous third card was BW-027 (Corolla 1993-1996, RHD only), which
  // read as a narrow legacy-parts catalogue rather than a full-range supplier.
  // Keeping an explicit list also means the home page no longer shifts whenever
  // the catalogue order changes.
  const FEATURED_IDS = [
    "bw-861-multifunction-wiper-blade",
    "bw-160-rear-wiper-blade",
    "bw-026-toyota-vitz-yaris-front-wiper-arm-8521152520",
  ];

  const featured: FeaturedProduct[] = FEATURED_IDS
    .map((id) => allProducts.find((p) => p.id === id))
    .filter((product): product is NonNullable<typeof product> => Boolean(product))
    .map((product) => {
      const translation = getProductTranslation(product.id, locale);
      return {
        id: product.id,
        name: translation?.name || product.name,
        desc: translation?.desc || product.desc,
        image: product.image,
        moq: product.moq,
      };
    });

  // Three newest posts. The home page used to reach the blog only through the
  // navigation, so no article was ever one hop from the front page.
  const posts: BlogCard[] = blogListItems(locale)
    .slice(0, 3)
    .map((post) => ({
      id: post.id,
      title: post.title,
      excerpt: post.excerpt,
      image: post.image,
      date: post.date,
    }));

  // Eight tabs, forty curated cards: the browse surface the home page never
  // had. Resolved on the server, so the browser still receives a few kilobytes
  // of card data rather than the whole catalogue.
  const tabs = homeTabs(locale);

  return <HomeClient locale={locale} featured={featured} posts={posts} tabs={tabs} />;
}
