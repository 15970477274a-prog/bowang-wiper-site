/**
 * Localized labels for blog post categories — the badge rendered on blog
 * index cards, the blog article hero, and the "related articles" cards on
 * product pages.
 *
 * Keyed by category first, then language, so call sites read
 * `BLOG_CATEGORY_LABELS[post.category]?.[lang] || post.category` — the same
 * shape as PRODUCT_TAG_LABELS.
 *
 * `post.category` itself stays English in blog.ts: it is the canonical key for
 * the related-posts match (`p.category === post.category`) and for the English
 * site. Only the rendered label is translated here.
 */

export const BLOG_CATEGORY_LABELS: Record<string, Record<string, string>> = {
  "Buying Guide": {
    en: "Buying Guide", es: "Guía de Compra", ru: "Гид по покупке", fr: "Guide d'achat", de: "Kaufratgeber", zh: "采购指南",
  },
  "Technical Guide": {
    en: "Technical Guide", es: "Guía Técnica", ru: "Техническое руководство", fr: "Guide technique", de: "Technischer Leitfaden", zh: "技术指南",
  },
  "Import Guide": {
    en: "Import Guide", es: "Guía de Importación", ru: "Гид по импорту", fr: "Guide d'importation", de: "Importleitfaden", zh: "进口指南",
  },
  "Industry Knowledge": {
    en: "Industry Knowledge", es: "Conocimiento del Sector", ru: "Знания об отрасли", fr: "Connaissance du secteur", de: "Branchenwissen", zh: "行业知识",
  },
  "Market Insights": {
    en: "Market Insights", es: "Perspectivas de Mercado", ru: "Обзор рынка", fr: "Aperçus du marché", de: "Markteinblicke", zh: "市场洞察",
  },
  "Quality Control": {
    en: "Quality Control", es: "Control de Calidad", ru: "Контроль качества", fr: "Contrôle qualité", de: "Qualitätskontrolle", zh: "质量控制",
  },
  "Sourcing Guide": {
    en: "Sourcing Guide", es: "Guía de Abastecimiento", ru: "Гид по закупкам", fr: "Guide d'approvisionnement", de: "Beschaffungsleitfaden", zh: "寻源指南",
  },
};
