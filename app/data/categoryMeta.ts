import { buildTitle, clampDescription, DESC_MAX } from "../../lib/seo";

/**
 * Per-category SEO metadata.
 *
 * Before this file existed, every product category page shared one generic
 * meta description (`categoryBannerSub`) and appended the same
 * "<category> Wiper Blades" suffix to its title, so all 16 category pages
 * shipped near-identical titles and byte-identical descriptions.
 *
 * English is written out per category (primary B2B market). The remaining
 * locales use a per-locale template that interpolates the localized category
 * name, which keeps every page's description unique in every language.
 */

export const CATEGORY_SEO_TITLES_EN: Record<string, string> = {
  universal: "Universal Wiper Blades | Lelion Autoparts",
  "specific-fit": "Specific Fit Wiper Blades | Lelion Autoparts",
  multifunction: "Multifunction Wiper Blades | Lelion Autoparts",
  "wiper-arm": "Wiper Arms | Lelion Autoparts",
  hybrid: "Hybrid Wiper Blades | Lelion Autoparts",
  "rear-wiper": "Rear Wiper Blades | Lelion Autoparts",
  "rear-wiper-combo": "Rear Wiper Blade and Arm Combos | Lelion Autoparts",
  "frame-wiper": "Frame Wiper Blades | Lelion Autoparts",
  "frameless-wiper": "Frameless Wiper Blades | Lelion Autoparts",
  "colored-wiper-blade": "Colored Wiper Blades | Lelion Autoparts",
  "electric-spray-wiper": "Electric Spray Wiper Blades | Lelion Autoparts",
  "bus-truck-wiper": "Bus and Truck Wiper Blades | Lelion Autoparts",
  "snow-wiper": "Snow Wiper Blades | Lelion Autoparts",
  "special-wiper": "Special Wiper Blades | Lelion Autoparts",
  "wiper-parts": "Wiper Parts | Lelion Autoparts",
  "rear-wiper-arm": "Rear Wiper Arms | Lelion Autoparts",
};

export const CATEGORY_META_DESCRIPTIONS_EN: Record<string, string> = {
  universal:
    "Universal wiper blades with pre-installed U-hook adapters, 12-28 inch. Factory-direct wholesale from an ISO 9001 certified Chinese manufacturer. MOQ 500 pcs per order (100 pcs per size).",
  "specific-fit":
    "Vehicle-specific wiper blades for Tesla, Mercedes, Audi, Toyota and more. ISO 9001 certified Chinese factory, OEM/ODM, MOQ 500 pcs per order (100 pcs per size), free samples.",
  multifunction:
    "Multifunction wiper blades with 23 interchangeable adapters, fitting 98% of vehicles. Factory-direct wholesale, ISO 9001 certified, OEM/ODM, MOQ 500 pcs per order (100 pcs per size).",
  "wiper-arm":
    "OEM wiper arms for Audi Q7, Mercedes-Benz, Toyota Corolla and other models. Factory-direct wholesale from an ISO 9001 certified manufacturer, MOQ from 10 pcs per order.",
  hybrid:
    "Three-section hybrid wiper blades combining frame stability with beam aerodynamics. Wholesale pricing from an ISO 9001 certified Chinese factory, MOQ 500 pcs per order (100 pcs per size).",
  "rear-wiper":
    "Rear windshield wiper blades for global distributors. Factory-direct wholesale, ISO 9001 certified manufacturing, OEM/ODM branding, 7-day stock lead time.",
  "rear-wiper-combo":
    "Rear wiper blade and arm combo sets, factory-direct for distributors and importers. ISO 9001 certified, OEM/ODM packaging, MOQ 500 pcs per order (100 pcs per size), free samples.",
  "frame-wiper":
    "Classic frame (bone) wiper blades in 12-28 inch, galvanized steel with anti-oxidation coating. Wholesale from an ISO 9001 certified factory, MOQ 500 pcs per order (100 pcs per size).",
  "frameless-wiper":
    "Frameless beam wiper blades with aerodynamic spoilers and uniform pressure. Factory-direct wholesale, ISO 9001 certified, OEM/ODM, MOQ 500 pcs per order (100 pcs per size).",
  "colored-wiper-blade":
    "Colored wiper blades in black, silver, red, blue, yellow and pink finishes for branded and private-label ranges, run on the same beam tooling as our standard series. Factory-direct wholesale from an ISO 9001 certified manufacturer, OEM packaging, MOQ 500 pcs per order (100 pcs per size).",
  "electric-spray-wiper":
    "Electric spray wiper blades with integrated washer nozzles for modern and EV models. ISO 9001 certified Chinese factory, OEM/ODM, MOQ 500 pcs per order (100 pcs per size).",
  "bus-truck-wiper":
    "Heavy-duty bus and truck wiper blades built for large windshields and long service life. Factory-direct wholesale, ISO 9001 certified, MOQ 500 pcs per order (100 pcs per size).",
  "snow-wiper":
    "Snow and winter wiper blades with freeze-resistant frames and rubber covers. Factory-direct wholesale from an ISO 9001 certified manufacturer, MOQ 500 pcs per order (100 pcs per size).",
  "special-wiper":
    "Special and custom wiper blades for niche vehicles and non-standard fitments. OEM/ODM from an ISO 9001 certified Chinese factory, MOQ 500 pcs per order (100 pcs per size), free samples.",
  "wiper-parts":
    "Wiper blade spare parts, refills, adapters and connector clips for aftermarket supply programmes, covering U-hook, pinch tab, bayonet and side-pin fitments. Factory-direct wholesale from an ISO 9001 certified manufacturer, MOQ 500 pcs per order (100 pcs per size).",
  "rear-wiper-arm":
    "Rear wiper arms for SUV, hatchback and wagon models. Factory-direct wholesale from an ISO 9001 certified Chinese manufacturer, OEM/ODM, MOQ 500 pcs per order (100 pcs per size).",
};

/** `{cat}` is replaced with the localized category name. */
const CATEGORY_DESCRIPTION_TEMPLATES: Record<string, string> = {
  en: "{cat} — factory-direct wholesale from an ISO 9001 certified Chinese wiper blade manufacturer. MOQ 500 pcs per order (100 pcs per size), 7-day stock / 15-35 day custom lead time, OEM/ODM and free samples.",
  es: "{cat} — venta al por mayor directa de fábrica de un fabricante chino de escobillas certificado ISO 9001. MOQ 500 unidades por pedido (100 por medida), plazo de 7 días en stock / 15-35 días personalizado, OEM/ODM y muestras gratuitas.",
  ru: "{cat} — оптовые поставки напрямую с завода китайского производителя стеклоочистителей с сертификатом ISO 9001. MOQ 500 шт. на заказ (100 шт. на размер), срок 7 дней со склада / 15-35 дней на заказ, OEM/ODM и бесплатные образцы.",
  fr: "{cat} — vente en gros directe d'usine par un fabricant chinois de balais d'essuie-glace certifié ISO 9001. MOQ 500 pièces par commande (100 par taille), délai de 7 jours en stock / 15-35 jours sur mesure, OEM/ODM et échantillons gratuits.",
  de: "{cat} — direkt ab Werk vom ISO 9001-zertifizierten chinesischen Hersteller. MOQ 500 Stk. pro Bestellung (100 Stk. pro Größe), Lieferzeit 7 Tage ab Lager / 15-35 Tage für Sonderanfertigungen, OEM/ODM und kostenlose Muster.",
  zh: "{cat} — 中国 ISO 9001 认证雨刮片工厂直供批发。每单起订量 500 支（每尺寸 100 支），现货交期 7 天 / 定制 15-35 天，支持 OEM/ODM 与免费打样。",
};

const KNOWN_LOCALES = ["en", "es", "ru", "fr", "de", "zh"];

/**
 * Keep the local "wiper blades" keyword unless the category name already carries
 * its head noun. Without this, locales whose category name is just the product
 * family lose their head keyword (de "Heck-Kombi" = 29 chars), while locales that
 * already contain it would repeat a word (es "Escobillas Universales Escobillas
 * Limpiaparabrisas" = 69 chars).
 */
function withBladeWord(categoryName: string, bladeWord?: string): string {
  if (!bladeWord) return categoryName;
  const head = bladeWord.toLowerCase().split(/[\s-]+/).filter((w) => w.length > 2)[0];
  if (head && categoryName.toLowerCase().includes(head)) return categoryName;
  return categoryName + " " + bladeWord;
}

export function getCategoryMetaTitle(
  slug: string,
  categoryName: string,
  lang: string,
  bladeWord?: string
): string {
  if (lang === "en" && CATEGORY_SEO_TITLES_EN[slug]) {
    return CATEGORY_SEO_TITLES_EN[slug];
  }
  return buildTitle(withBladeWord(categoryName, bladeWord));
}

export function getCategoryMetaDescription(slug: string, categoryName: string, lang: string): string {
  if (lang === "en" && CATEGORY_META_DESCRIPTIONS_EN[slug]) {
    return clampDescription(CATEGORY_META_DESCRIPTIONS_EN[slug], DESC_MAX);
  }
  const template = CATEGORY_DESCRIPTION_TEMPLATES[lang] || CATEGORY_DESCRIPTION_TEMPLATES.en;
  const localizedName =
    lang === "en" && CATEGORY_SEO_TITLES_EN[slug]
      ? CATEGORY_SEO_TITLES_EN[slug].replace(" | Lelion Autoparts", "")
      : categoryName;
  // The template is ~200 chars once the category name is substituted; use a
  // sentence-aware clamp so the SERP snippet never ends mid-clause.
  return clampDescription(template.replace("{cat}", localizedName), DESC_MAX);
}

export { KNOWN_LOCALES as CATEGORY_META_LOCALES };
