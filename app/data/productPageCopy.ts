// Shared six-language copy for the product page's trade-info rows, evidence-page
// links and in-page anchor navigation. Company-wide values (FOB Ningbo, carton
// specs, HS codes) are identical across locales; only the surrounding labels and
// short prose are translated. Mirrors the factoryI18n.ts / certificationsI18n.ts
// pattern so the 278-key TranslationDict stays untouched.

export type ProductPageLang = "en" | "es" | "ru" | "fr" | "de" | "zh";

export interface ProductPageCopy {
  hsCodeLabel: string;
  tradeTermsLabel: string;
  tradeTermsValue: string;
  packagingLabel: string;
  packagingValue: string;
  drivingSteerLabel: string;
  drivingSteerRhd: string;
  drivingSteerLhd: string;
  drivingSteerBoth: string;
  drivingSteerUniversal: string;
  anchorOverview: string;
  anchorSpecs: string;
  anchorQuality: string;
  anchorPackaging: string;
  anchorFaq: string;
  anchorInquiry: string;
  evidenceTitle: string;
  evidenceCert: string;
  evidenceFactory: string;
  evidenceQuality: string;
}

export const productPageCopy: Record<ProductPageLang, ProductPageCopy> = {
  en: {
    hsCodeLabel: "HS Code",
    tradeTermsLabel: "Trade Terms",
    tradeTermsValue: "FOB Ningbo",
    packagingLabel: "Packaging",
    packagingValue: "Retail box / blister · 50 or 100 pcs per carton",
    drivingSteerLabel: "Driving Steer",
    drivingSteerRhd: "Right-Hand Drive (RHD)",
    drivingSteerLhd: "Left-Hand Drive (LHD)",
    drivingSteerBoth: "RHD & LHD",
    drivingSteerUniversal: "Universal — LHD & RHD",
    anchorOverview: "Overview",
    anchorSpecs: "Specs",
    anchorQuality: "Quality",
    anchorPackaging: "Packaging",
    anchorFaq: "FAQ",
    anchorInquiry: "Inquiry",
    evidenceTitle: "Quality & Compliance",
    evidenceCert: "Certifications & Test Reports",
    evidenceFactory: "Factory Tour & Capacity",
    evidenceQuality: "Quality Control Process",
  },
  es: {
    hsCodeLabel: "Código HS",
    tradeTermsLabel: "Términos comerciales",
    tradeTermsValue: "FOB Ningbo",
    packagingLabel: "Embalaje",
    packagingValue: "Caja minorista / blíster · 50 o 100 uds. por caja",
    drivingSteerLabel: "Lado de conducción",
    drivingSteerRhd: "Conducción a la derecha (RHD)",
    drivingSteerLhd: "Conducción a la izquierda (LHD)",
    drivingSteerBoth: "RHD y LHD",
    drivingSteerUniversal: "Universal — LHD y RHD",
    anchorOverview: "Resumen",
    anchorSpecs: "Especificaciones",
    anchorQuality: "Calidad",
    anchorPackaging: "Embalaje",
    anchorFaq: "Preguntas",
    anchorInquiry: "Consulta",
    evidenceTitle: "Calidad y cumplimiento",
    evidenceCert: "Certificaciones e informes de prueba",
    evidenceFactory: "Visita a la fábrica y capacidad",
    evidenceQuality: "Proceso de control de calidad",
  },
  ru: {
    hsCodeLabel: "Код ТН ВЭД",
    tradeTermsLabel: "Условия поставки",
    tradeTermsValue: "FOB Нинбо",
    packagingLabel: "Упаковка",
    packagingValue: "Розничная коробка / блистер · 50 или 100 шт. в коробке",
    drivingSteerLabel: "Сторона управления",
    drivingSteerRhd: "Правый руль (RHD)",
    drivingSteerLhd: "Левый руль (LHD)",
    drivingSteerBoth: "RHD и LHD",
    drivingSteerUniversal: "Универсальный — LHD и RHD",
    anchorOverview: "Обзор",
    anchorSpecs: "Характеристики",
    anchorQuality: "Качество",
    anchorPackaging: "Упаковка",
    anchorFaq: "Вопросы",
    anchorInquiry: "Запрос",
    evidenceTitle: "Качество и соответствие",
    evidenceCert: "Сертификаты и протоколы испытаний",
    evidenceFactory: "Экскурсия по заводу и мощности",
    evidenceQuality: "Процесс контроля качества",
  },
  fr: {
    hsCodeLabel: "Code SH",
    tradeTermsLabel: "Conditions commerciales",
    tradeTermsValue: "FOB Ningbo",
    packagingLabel: "Emballage",
    packagingValue: "Boîte retail / blister · 50 ou 100 pcs par carton",
    drivingSteerLabel: "Côté de conduite",
    drivingSteerRhd: "Conduite à droite (RHD)",
    drivingSteerLhd: "Conduite à gauche (LHD)",
    drivingSteerBoth: "RHD et LHD",
    drivingSteerUniversal: "Universel — LHD et RHD",
    anchorOverview: "Aperçu",
    anchorSpecs: "Caractéristiques",
    anchorQuality: "Qualité",
    anchorPackaging: "Emballage",
    anchorFaq: "FAQ",
    anchorInquiry: "Demande",
    evidenceTitle: "Qualité et conformité",
    evidenceCert: "Certificats et rapports d'essai",
    evidenceFactory: "Visite de l'usine et capacité",
    evidenceQuality: "Processus de contrôle qualité",
  },
  de: {
    hsCodeLabel: "HS-Code",
    tradeTermsLabel: "Handelsbedingungen",
    tradeTermsValue: "FOB Ningbo",
    packagingLabel: "Verpackung",
    packagingValue: "Retail-Box / Blister · 50 oder 100 Stk. pro Karton",
    drivingSteerLabel: "Lenkseite",
    drivingSteerRhd: "Rechtslenker (RHD)",
    drivingSteerLhd: "Linkslenker (LHD)",
    drivingSteerBoth: "RHD & LHD",
    drivingSteerUniversal: "Universal — LHD & RHD",
    anchorOverview: "Übersicht",
    anchorSpecs: "Technische Daten",
    anchorQuality: "Qualität",
    anchorPackaging: "Verpackung",
    anchorFaq: "FAQ",
    anchorInquiry: "Anfrage",
    evidenceTitle: "Qualität und Compliance",
    evidenceCert: "Zertifikate und Prüfberichte",
    evidenceFactory: "Werksbesichtigung und Kapazität",
    evidenceQuality: "Qualitätskontrollprozess",
  },
  zh: {
    hsCodeLabel: "HS 编码",
    tradeTermsLabel: "贸易条款",
    tradeTermsValue: "FOB 宁波",
    packagingLabel: "包装",
    packagingValue: "零售彩盒 / 吸塑 · 每箱 50 或 100 支",
    drivingSteerLabel: "驾驶位",
    drivingSteerRhd: "右舵（RHD）",
    drivingSteerLhd: "左舵（LHD）",
    drivingSteerBoth: "右舵 & 左舵（RHD/LHD）",
    drivingSteerUniversal: "通用 — 左右舵（LHD & RHD）",
    anchorOverview: "概览",
    anchorSpecs: "参数",
    anchorQuality: "质量",
    anchorPackaging: "包装",
    anchorFaq: "常见问题",
    anchorInquiry: "询价",
    evidenceTitle: "质量与合规",
    evidenceCert: "认证与检测报告",
    evidenceFactory: "工厂参观与产能",
    evidenceQuality: "质量控制流程",
  },
};

// HS code is a property of the category: wiper arms and parts are 85129000,
// every blade type (universal / hybrid / rear / specific-fit / bus-truck) is
// 85124000. Matches CARTON_HIDDEN_CATEGORIES in the product page.
export function hsCodeForCategory(category: string): string {
  return category === "Wiper Arm" || category === "Wiper Parts" ? "85129000" : "85124000";
}

// Wiper blades are universal (both LHD & RHD). Wiper arms are vehicle-specific:
// their name almost always states RHD or LHD. A few arm names carry neither, in
// which case we fall back to "universal" as the honest default.
export type DrivingSteer = "rhd" | "lhd" | "both" | "universal";
export function drivingSteerFor(id: string, name: string): DrivingSteer {
  // Judge on the stable English slug (id) as well as the localized name: a /zh,
  // /es, /ru … name like "奥迪 Q7 右舵前雨刷臂" carries no "rhd"/"lhd" token, but
  // the slug bw-001-audi-q7-rhd-wiper-arm does. Checking both keeps every locale
  // honest instead of silently falling back to "Universal".
  const haystack = (id + " " + name).toLowerCase();
  const hasRhd = /\brhd\b/.test(haystack) || /right[-\s]?hand/.test(haystack);
  const hasLhd = /\blhd\b/.test(haystack) || /left[-\s]?hand/.test(haystack);
  if (hasRhd && hasLhd) return "both";
  if (hasRhd) return "rhd";
  if (hasLhd) return "lhd";
  return "universal";
}
