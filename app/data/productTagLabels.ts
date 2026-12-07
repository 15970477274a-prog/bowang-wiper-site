/**
 * Localised card badges.
 *
 * `tag` on a catalogue record is a fixed English enum ("Factory Direct",
 * "Wiper Arm", …). The badge is visible product text, so it has to follow the
 * page locale — it used to stay English on all five non-English locales.
 *
 * This lives in its own module on purpose: the product detail page is a
 * client component, and importing it from `productList.ts` would drag the
 * whole catalogue and the translation table into that bundle.
 *
 * Keep the keys in sync with `tag:` in products.ts / migratedProducts.ts;
 * an unmapped value falls through to the raw string.
 */
export const PRODUCT_TAG_LABELS: Record<string, Record<string, string>> = {
  "Factory Direct": {
    "en": "Factory Direct",
    "es": "Directo de Fábrica",
    "ru": "От производителя",
    "fr": "Direct Usine",
    "de": "Direkt ab Werk",
    "zh": "厂家直销",
  },
  "Wiper Arm": {
    "en": "Wiper Arm",
    "es": "Brazo Limpiador",
    "ru": "Рычаг щётки",
    "fr": "Bras d'essuie-glace",
    "de": "Wischerarm",
    "zh": "雨刷臂",
  },
  "Rear Wiper": {
    "en": "Rear Wiper",
    "es": "Limpiador Trasero",
    "ru": "Задняя щётка",
    "fr": "Balai Arrière",
    "de": "Heckwischer",
    "zh": "后雨刷",
  },
  "High Efficiency": {
    "en": "High Efficiency",
    "es": "Alta Eficiencia",
    "ru": "Высокая эффективность",
    "fr": "Haute Efficacité",
    "de": "Hohe Effizienz",
    "zh": "高效",
  },
  "New Arrival": {
    "en": "New Arrival",
    "es": "Novedad",
    "ru": "Новинка",
    "fr": "Nouveauté",
    "de": "Neuheit",
    "zh": "新品",
  },
  "OEM Part": {
    "en": "OEM Part",
    "es": "Pieza OEM",
    "ru": "Деталь OEM",
    "fr": "Pièce OEM",
    "de": "OEM-Teil",
    "zh": "OEM 件",
  },
  "Hybrid": {
    "en": "Hybrid",
    "es": "Híbrido",
    "ru": "Гибрид",
    "fr": "Hybride",
    "de": "Hybrid",
    "zh": "混合型",
  },
};
