import FullCatalogClient from "../../../../components/FullCatalogClient";
import { productListItems } from "../../../data/productList";

type Props = {
  params: Promise<{ lang: string }>;
  searchParams: Promise<{ q?: string | string[] }>;
};
const locales = ["en", "es", "ru", "fr", "de", "zh"] as const;
type Locale = (typeof locales)[number];

function asLocale(value: string): Locale {
  return ((locales as readonly string[]).includes(value) ? value : "en") as Locale;
}

/**
 * Full catalogue — server component; see app/data/productList.ts.
 *
 * Also serves the header search field: `/en/products/all?q=bw-861`. Filtering
 * happens here rather than in the browser because the catalogue is 326 records
 * resolved through the translation table, which is the exact payload the
 * server-rendering work exists to keep out of the client bundle.
 */
export default async function Page({ params, searchParams }: Props) {
  const { lang } = await params;
  const { q } = await searchParams;
  const locale = asLocale(lang);

  const raw = Array.isArray(q) ? q[0] : q;
  const query = (raw || "").trim().slice(0, 64);
  const needle = query.toLowerCase();

  const all = productListItems(locale);

  // A model number reaches us as "BW-861", "bw861", "BW-861 multi" or part of a
  // longer name, so compare on a normalised haystack: lowercased, with spaces
  // and hyphens removed for the model pass, plus a plain substring pass for
  // vehicle names ("golf", "yaris").
  const compact = (v: string) => v.toLowerCase().replace(/[\s\-_/]+/g, "");

  const products = needle
    ? all.filter((item) => {
        if (item.name.toLowerCase().includes(needle)) return true;
        if (item.id.toLowerCase().includes(needle)) return true;
        if (item.category.toLowerCase().includes(needle)) return true;
        if (compact(item.name).includes(compact(needle))) return true;
        if (compact(item.id).includes(compact(needle))) return true;
        return false;
      })
    : all;

  return (
    <FullCatalogClient
      locale={locale}
      products={products}
      query={query}
      totalCount={all.length}
    />
  );
}
