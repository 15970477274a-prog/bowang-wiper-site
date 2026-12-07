/**
 * Localized labels for blog post categories (the badge shown on blog cards,
 * the blog article hero and the "related articles" cards on product pages).
 *
 * `post.category` itself stays English in blog.ts — it is the canonical key
 * used for the "related posts" match (p.category === post.category) and for
 * the English site. Only the rendered label is translated here.
 */

export const BLOG_CATEGORY_LABELS: Record<string, Record<string, string>> = {
  en: {
    "Buying Guide": "Buying Guide",
    "Technical Guide": "Technical Guide",
    "Import Guide": "Import Guide",
    "Industry Knowledge": "Industry Knowledge",
    "Market Insights": "Market Insights",
    "Quality Control": "Quality Control",
    "Sourcing Guide": "Sourcing Guide",
  },
  es: {
    "Buying Guide": "Guía de Compra",
    "Technical Guide": "Guía Técnica",
    "Import Guide": "Guía de Importación",
    "Industry Knowledge": "Conocimiento del Sector",
    "Market Insights": "Perspectivas de Mercado",
    "Quality Control": "Control de Calidad",
    "Sourcing Guide": "Guía de Abastecimiento",
  },
  ru: {
    "Buying Guide": "Гид по покупке",
    "Technical Guide": "Техническое руководство",
    "Import Guide": "Гид по импорту",
    "Industry Knowledge": "Знания об отрасли",
    "Market Insights": "Обзор рынка",
    "Quality Control": "Контроль качества",
    "Sourcing Guide": "Гид по закупкам",
  },
  fr: {
    "Buying Guide": "Guide d'achat",
    "Technical Guide": "Guide technique",
    "Import Guide": "Guide d'importation",
    "Industry Knowledge": "Connaissance du secteur",
    "Market Insights": "Aperçus du marché",
    "Quality Control": "Contrôle qualité",
    "Sourcing Guide": "Guide d'approvisionnement",
  },
  de: {
    "Buying Guide": "Kaufratgeber",
    "Technical Guide": "Technischer Leitfaden",
    "Import Guide": "Importleitfaden",
    "Industry Knowledge": "Branchenwissen",
    "Market Insights": "Markteinblicke",
    "Quality Control": "Qualitätskontrolle",
    "Sourcing Guide": "Beschaffungsleitfaden",
  },
  zh: {
    "Buying Guide": "采购指南",
    "Technical Guide": "技术指南",
    "Import Guide": "进口指南",
    "Industry Knowledge": "行业知识",
    "Market Insights": "市场洞察",
    "Quality Control": "质量控制",
    "Sourcing Guide": "寻源指南",
  },
};
