import { allProducts } from "./products";
import { getProductTranslation } from "./productTranslations";
import { PRODUCT_TAG_LABELS } from "./productTagLabels";

/**
 * Minimal product shape used by the listing grids.
 *
 * The listing pages used to be client components that imported `allProducts`
 * and `getProductTranslation` directly: that sent the whole catalogue (534 KB
 * of JS) and the entire product-translation table (2.1 MB of JS) to the browser
 * so that a grid could show six cards. The server now resolves the localised
 * strings once and hands the browser only the fields a card actually renders.
 *
 * Keep this in sync with the cards in components/*Client.tsx. Add a field here
 * only when a card renders it — every field is multiplied by ~345 products.
 */
export type ProductListItem = {
  id: string;
  name: string;
  image: string;
  category: string;
  tag: string;
  moq: string;
  /** Already limited to the three the cards render. */
  specs: string[];
};

/**
 * @param locale  route locale, used to resolve translated name/specs
 * @param category  optional category filter (applied before mapping, so
 *                  category pages only serialise their own items)
 */
export function productListItems(locale: string, category?: string): ProductListItem[] {
  const source = category ? allProducts.filter((p) => p.category === category) : allProducts;

  return source.map((product) => {
    const translation = getProductTranslation(product.id, locale);
    const specs = translation?.specs || product.specs || [];

    return {
      id: product.id,
      name: translation?.name || product.name,
      image: product.image,
      category: product.category,
      tag: PRODUCT_TAG_LABELS[product.tag]?.[locale] || product.tag,
      moq: product.moq,
      specs: specs.slice(0, 3),
    };
  });
}


/**
 * Sidebar "Hot Products" strip.
 *
 * Resolved on the server from the full catalogue, not from a page's own `products`
 * prop: category pages only serialise their own category, so a client-side lookup
 * would find nothing there. Storing ids rather than copied records also means a
 * renamed slug, a retranslated name or a new image flows through automatically, and
 * an id that no longer exists simply drops out instead of rendering a broken card.
 */
export const HOT_PRODUCT_IDS = [
  "bw-802-universal-wiper-blade",
  "bw-808-hybrid-wiper",
  "bw-861-multifunction-wiper-blade",
  "bw-410-bw-410-metal-frame-wiper-blade",
  "bw-026-toyota-vitz-yaris-front-wiper-arm-8521152520",
  "bw-904-267",
];

export function hotProductItems(locale: string): ProductListItem[] {
  const byId = new Map(allProducts.map((p) => [p.id, p]));
  return HOT_PRODUCT_IDS.map((id) => {
    const product = byId.get(id);
    if (!product) return null;
    const translation = getProductTranslation(product.id, locale);
    const specs = translation?.specs || product.specs || [];
    return {
      id: product.id,
      name: translation?.name || product.name,
      image: product.image,
      category: product.category,
      tag: PRODUCT_TAG_LABELS[product.tag]?.[locale] || product.tag,
      moq: product.moq,
      specs: specs.slice(0, 3),
    } as ProductListItem;
  }).filter((p): p is ProductListItem => Boolean(p));
}
