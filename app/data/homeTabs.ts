import { allProducts } from "./products";
import { getProductTranslation } from "./productTranslations";
import { PRODUCT_TAG_LABELS } from "./productTagLabels";
import { CATEGORY_LABEL_KEYS } from "./categories";

/**
 * Home-page category tab wall.
 *
 * The old home page showed three curated cards and nothing else, so a visitor
 * who did not already know the catalogue had no way to see what the factory
 * actually makes: the only route into the other 321 SKUs was the navigation.
 * The competitor front pages put 10 category tabs and 53 product cards above
 * the fold; this restores a comparable browse surface without shipping the
 * catalogue to the browser.
 *
 * Same server-side resolution as `productListItems`: the server resolves the
 * localised name/tag once and hands the client only the fields a card renders.
 * Keep this list curated rather than `slice(0, n)` — a tab must show the models
 * that represent the series, and a slice would reshuffle whenever the catalogue
 * order changes.
 */
export type HomeTabItem = {
  id: string;
  name: string;
  image: string;
  moq: string;
  tag: string;
};

export type HomeTab = {
  /** Category slug, also the anchor id and the "view all" target. */
  slug: string;
  /** How many SKUs the whole family holds, for the tab badge. The panel itself
   *  shows only the three representative models, so without this the badge
   *  would read "3" on every tab and tell the visitor nothing. */
  total: number;
  /** Translation key for the tab label (reuses the footer category labels). */
  labelKey: string;
  /** Untranslated category name, used as a fallback and for the schema. */
  category: string;
  items: HomeTabItem[];
};

type TabDef = { slug: string; category: string; ids: string[] };

/** Cards rendered per tab. Three keeps each panel on one row on desktop, which
 *  is what makes the centred layout read as deliberate rather than ragged. */
const HOME_TAB_CARDS = 3;

/**
 * Eight tabs, three cards each, 24 cards in total. Every id below is a real SKU
 * (verified against `allProducts`). The lists are ordered best-first: each tab
 * renders the first three as its representative models, so the head of every
 * list is the flagship of that family and the tail is spare depth. The small
 * series — Universal and Hybrid — only have three products each, which is why
 * the lists were never padded with duplicates.
 */
const HOME_TABS: TabDef[] = [
  {
    slug: "multifunction",
    category: "Multifunction",
    ids: [
      "bw-861-multifunction-wiper-blade",
      "bw-866-multifunction-wiper-blade",
      "bw-867-multifunction-wiper-bw-867",
      "bw-862-multifunction-wiper-bw-862",
    ],
  },
  {
    slug: "universal",
    category: "Universal",
    ids: [
      "bw-802-universal-wiper-blade",
      "bw-801-262",
      "bw-850-frameless-wiper-bw-85",
    ],
  },
  {
    slug: "specific-fit",
    category: "Specific Fit",
    ids: [
      "bw-829-front-wiper-blade-peugeot-308-2014-2020",
      "bw-825-bmw-1series-f20-f21-front-wiper-2011-2019",
      "bw-831-front-wiper-blade-vw-polo-2009-2017",
      "bw-827a-front-wiper-blade-citroen-c4-cactus-2010",
      "bw-849-165",
      "bw-844-232",
    ],
  },
  {
    slug: "hybrid",
    category: "Hybrid",
    ids: [
      "bw-808-hybrid-wiper",
      "bw-808-bw-808-golden-hybrid-wiper-blade",
      "bw-808-bw-808-silver-hybrid-wiper-blade",
    ],
  },
  {
    slug: "rear-wiper",
    category: "Rear Wiper",
    ids: [
      "bw0320p-rear-wiper-blade-honda-hr-v-vezel-2013-2020",
      "bw2901p-rear-wiper-audi-a1-2010-2017",
      "bw1123p-rear-wiper-blade-peugeot-2008-2014-2018",
      "bw0915p-rear-wiper-blade-kia-sportage-2010-2016",
      "bw0889p-rear-wiper-blade-opel-combo-2012-2018",
      "bw4503p-rear-wiper-saab-9-2x-2005",
    ],
  },
  {
    slug: "rear-wiper-combo",
    category: "Rear Wiper Combo",
    ids: [
      "bw3002-mini-cooper-rear-wiper-arm",
      "bw6003-rear-wiper-combination-bw6003",
      "bw2002-rear-wiper-combination-bw2002",
      "bw1133-rear-wiper-combination-bw1133",
      "bw0812-286",
      "bw1903-344",
    ],
  },
  {
    slug: "wiper-arm",
    category: "Wiper Arm",
    ids: [
      "bw-027-toyota-corolla-wiper-arm",
      "bw-001-audi-q7-rhd-wiper-arm",
      "bw-002-audi-q7-lhd-wiper-arm",
      "bw-009-front-wiper-arm-009",
      "bw-013-front-wiper-arm-013",
      "bw-006-bmw-left-wiper-arm-61617182459",
    ],
  },
  {
    slug: "bus-truck-wiper",
    category: "Bus Truck Wiper",
    ids: [
      "bw-904-267",
      "bw-903-1-prevost-h3-45-bus-wiper-blade-factory-bw-903-1",
      "bw-713-bus-truck-wiper-bw-713",
      "bw-901-263",
      "bw-902-264",
      "bw-903-266",
    ],
  },
];

export function homeTabs(locale: string): HomeTab[] {
  return HOME_TABS.map((tab) => {
    const items: HomeTabItem[] = tab.ids
      .slice(0, HOME_TAB_CARDS)
      .map((id) => allProducts.find((p) => p.id === id))
      .filter((product): product is NonNullable<typeof product> => Boolean(product))
      .map((product) => {
        const translation = getProductTranslation(product.id, locale);
        return {
          id: product.id,
          name: translation?.name || product.name,
          image: product.image,
          moq: product.moq,
          tag: PRODUCT_TAG_LABELS[product.tag]?.[locale] || product.tag,
        };
      });

    return {
      slug: tab.slug,
      total: allProducts.filter((p) => p.category === tab.category).length,
      labelKey: CATEGORY_LABEL_KEYS[tab.category] || "",
      category: tab.category,
      items,
    };
  }).filter((tab) => tab.items.length > 0);
}
