// Shared six-language copy for the product page's trade-info rows, evidence-page
// links, in-page anchor navigation, vehicle-fitment strip, certification badges,
// company-strength metrics and available-size chips. Company-wide values (FOB
// Ningbo, carton specs, HS codes, certificate numbers, export-country count) are
// identical across locales; only the surrounding labels and short prose are
// translated. Mirrors the factoryI18n.ts / certificationsI18n.ts pattern so the
// 278-key TranslationDict stays untouched.

import { SITE_FACTS } from "../../lib/site-facts";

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
  fitmentTitle: string;
  fitmentSubtitle: string;
  fitmentCoverage: string;
  certTitle: string;
  certIso: string;
  certCe: string;
  companyTitle: string;
  companyCountriesLabel: string;
  companyYearsLabel: string;
  companyAreaLabel: string;
  companyWarehouseLabel: string;
  sizeTitle: string;
  sizeNote: string;
}

export const productPageCopy: Record<ProductPageLang, ProductPageCopy> = {
  en: {
    hsCodeLabel: "HS Code",
    tradeTermsLabel: "Trade Terms",
    tradeTermsValue: "FOB Ningbo",
    packagingLabel: "Packaging",
    packagingValue: "Color box / blister · 50 or 100 pcs per carton",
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
    fitmentTitle: "Vehicle Fitment",
    fitmentSubtitle: "23 adapters cover 98%+ of vehicles worldwide — one SKU for most makes and models.",
    fitmentCoverage: "98%+ Coverage",
    certTitle: "Certifications",
    certIso: "ISO 9001:2015 — No.134956 (NQA)",
    certCe: "CE — No.M.2022.206.C79712 (UDEM)",
    companyTitle: "Company Strengths",
    companyCountriesLabel: "Export Countries",
    companyYearsLabel: "Years in Business",
    companyAreaLabel: "Factory Area",
    companyWarehouseLabel: "Warehouse (Ningbo Port)",
    sizeTitle: "Available Sizes",
    sizeNote: "12″–30″ (300–750mm)",
  },
  es: {
    hsCodeLabel: "Código HS",
    tradeTermsLabel: "Términos comerciales",
    tradeTermsValue: "FOB Ningbo",
    packagingLabel: "Embalaje",
    packagingValue: "Caja de color / blíster · 50 o 100 uds. por caja",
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
    fitmentTitle: "Compatibilidad de vehículos",
    fitmentSubtitle: "23 adaptadores cubren más del 98% de los vehículos del mundo: una sola referencia para casi todas las marcas y modelos.",
    fitmentCoverage: "Cobertura 98%+",
    certTitle: "Certificaciones",
    certIso: "ISO 9001:2015 — N.º 134956 (NQA)",
    certCe: "CE — N.º M.2022.206.C79712 (UDEM)",
    companyTitle: "Fortalezas de la empresa",
    companyCountriesLabel: "Países de exportación",
    companyYearsLabel: "Años de experiencia",
    companyAreaLabel: "Área de fábrica",
    companyWarehouseLabel: "Almacén (Puerto de Ningbo)",
    sizeTitle: "Tallas disponibles",
    sizeNote: "12″–30″ (300–750mm)",
  },
  ru: {
    hsCodeLabel: "Код ТН ВЭД",
    tradeTermsLabel: "Условия поставки",
    tradeTermsValue: "FOB Нинбо",
    packagingLabel: "Упаковка",
    packagingValue: "Цветная коробка / блистер · 50 или 100 шт. в коробке",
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
    fitmentTitle: "Совместимость с автомобилями",
    fitmentSubtitle: "23 адаптера покрывают более 98% автомобилей в мире — один артикул для большинства марок и моделей.",
    fitmentCoverage: "Покрытие 98%+",
    certTitle: "Сертификаты",
    certIso: "ISO 9001:2015 — №134956 (NQA)",
    certCe: "CE — №M.2022.206.C79712 (UDEM)",
    companyTitle: "Преимущества компании",
    companyCountriesLabel: "Страны экспорта",
    companyYearsLabel: "Лет на рынке",
    companyAreaLabel: "Площадь завода",
    companyWarehouseLabel: "Склад (порт Нинбо)",
    sizeTitle: "Доступные размеры",
    sizeNote: "12″–30″ (300–750 мм)",
  },
  fr: {
    hsCodeLabel: "Code SH",
    tradeTermsLabel: "Conditions commerciales",
    tradeTermsValue: "FOB Ningbo",
    packagingLabel: "Emballage",
    packagingValue: "Boîte couleur / blister · 50 ou 100 pcs par carton",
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
    fitmentTitle: "Compatibilité véhicules",
    fitmentSubtitle: "23 adaptateurs couvrent plus de 98% des véhicules dans le monde — une seule référence pour la plupart des marques et modèles.",
    fitmentCoverage: "Couverture 98%+",
    certTitle: "Certifications",
    certIso: "ISO 9001:2015 — N°134956 (NQA)",
    certCe: "CE — N°M.2022.206.C79712 (UDEM)",
    companyTitle: "Atouts de l'entreprise",
    companyCountriesLabel: "Pays d'exportation",
    companyYearsLabel: "Années d'expérience",
    companyAreaLabel: "Surface de l'usine",
    companyWarehouseLabel: "Entrepôt (Port de Ningbo)",
    sizeTitle: "Tailles disponibles",
    sizeNote: "12″–30″ (300–750mm)",
  },
  de: {
    hsCodeLabel: "HS-Code",
    tradeTermsLabel: "Handelsbedingungen",
    tradeTermsValue: "FOB Ningbo",
    packagingLabel: "Verpackung",
    packagingValue: "Farbbox / Blister · 50 oder 100 Stk. pro Karton",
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
    fitmentTitle: "Fahrzeugkompatibilität",
    fitmentSubtitle: "23 Adapter decken über 98% der Fahrzeuge weltweit ab — eine Referenz für die meisten Marken und Modelle.",
    fitmentCoverage: "98%+ Abdeckung",
    certTitle: "Zertifizierungen",
    certIso: "ISO 9001:2015 — Nr.134956 (NQA)",
    certCe: "CE — Nr.M.2022.206.C79712 (UDEM)",
    companyTitle: "Unternehmensstärken",
    companyCountriesLabel: "Exportländer",
    companyYearsLabel: "Jahre im Geschäft",
    companyAreaLabel: "Werksfläche",
    companyWarehouseLabel: "Lager (Hafen Ningbo)",
    sizeTitle: "Verfügbare Größen",
    sizeNote: "12″–30″ (300–750mm)",
  },
  zh: {
    hsCodeLabel: "HS 编码",
    tradeTermsLabel: "贸易条款",
    tradeTermsValue: "FOB 宁波",
    packagingLabel: "包装",
    packagingValue: "彩盒 / 吸塑 · 每箱 50 或 100 支",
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
    fitmentTitle: "适配车型",
    fitmentSubtitle: "23 个适配器覆盖全球 98%+ 车型——一个 SKU 适配绝大多数品牌与型号。",
    fitmentCoverage: "98%+ 覆盖",
    certTitle: "认证资质",
    certIso: "ISO 9001:2015 — 编号 134956（NQA）",
    certCe: "CE — 编号 M.2022.206.C79712（UDEM）",
    companyTitle: "公司实力",
    companyCountriesLabel: "出口国家",
    companyYearsLabel: "行业年限",
    companyAreaLabel: "厂房面积",
    companyWarehouseLabel: "宁波港仓库",
    sizeTitle: "可选尺寸",
    sizeNote: "12″–30″（300–750mm）",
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

// Widely-recognised OEM brands a multi-adapter universal blade is supplied
// against. These are proper nouns shown as-is in every locale; they are not
// translated. Kept deliberately generic (a brand-level claim, not a per-model
// fitment table we cannot verify for this SKU).
export const FITMENT_BRANDS = [
  "Toyota", "Honda", "Volkswagen", "BMW", "Mercedes-Benz", "Tesla",
  "BYD", "Nissan", "Ford", "Audi", "Hyundai", "Kia",
];

// Available lengths for a universal beam blade (matches the Size Range row).
// Numeric inch values are locale-independent.
export const SIZE_OPTIONS = ["12", "14", "16", "17", "18", "19", "20", "21", "22", "24", "26", "28", "30"];

// Company-level trust metrics (owner-confirmed figures). Values are numeric and
// locale-independent; the labels above translate, the numbers stay put.
// 60+ countries · 18+ years (est. 2007) · 20,000+㎡ two plants (Ningbo + Pingxiang)
// · 8,000㎡ warehouse beside Ningbo port.
export const COMPANY_METRICS: { value: string; label: keyof Pick<ProductPageCopy, "companyCountriesLabel" | "companyYearsLabel" | "companyAreaLabel" | "companyWarehouseLabel"> }[] = [
  { value: SITE_FACTS.countriesServed, label: "companyCountriesLabel" },
  { value: SITE_FACTS.yearsInBusiness, label: "companyYearsLabel" },
  { value: SITE_FACTS.factoryArea, label: "companyAreaLabel" },
  { value: SITE_FACTS.warehouseArea, label: "companyWarehouseLabel" },
];
