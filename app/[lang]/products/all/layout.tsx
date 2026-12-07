import { alternatesWithHreflang, defaultOgImages, DEFAULT_OG_IMAGE } from "../../../../lib/hreflang";
import type { Metadata } from "next";
import { translations, Locale } from "../../../translations";

type Props = { params: Promise<{ lang: string }> };

// The full catalogue shipped the same description as /products, which made the
// two pages compete as duplicates. This page gets its own copy keyed on the
// complete model list.
const DESCRIPTIONS: Record<string, string> = {
  "en": "Browse the complete Lelion wiper blade catalogue: 326 models across universal, specific-fit, hybrid, rear, bus/truck and wiper-arm ranges, with MOQ, sizes and OEM options for each.",
  "es": "Consulte el catálogo completo de escobillas Lelion: 326 modelos universales, de ajuste específico, híbridos, traseros, de autobús/camión y brazos, con MOQ, medidas y opciones OEM de cada uno.",
  "ru": "Полный каталог щёток Lelion: 326 моделей — универсальные, модельные, гибридные, задние, для автобусов и грузовиков, а также рычаги, с MOQ, размерами и опциями OEM для каждой позиции.",
  "fr": "Parcourez le catalogue complet Lelion : 326 modèles universels, spécifiques, hybrides, arrière, bus/camion et bras d'essuie-glace, avec MOQ, tailles et options OEM pour chacun.",
  "de": "Der komplette Lelion-Katalog: 326 Modelle — Universal-, Fahrzeugspezifisch-, Hybrid-, Heck-, Bus-/LKW-Wischerblätter und Wischerarme, jeweils mit MOQ, Größen und OEM-Optionen.",
  "zh": "浏览 Lelion 全部雨刮片型号：通用型、专用型、混合型、后雨刷、客车卡车雨刮与雨刷臂共 326 个型号，每个型号均标注起订量、可选尺寸与 OEM 定制选项。",
};


export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const t = translations[(lang as Locale)] || translations.en;
  const title = t.fullCatalogTitle + " | Lelion Autoparts";
  const description = DESCRIPTIONS[lang] || DESCRIPTIONS.en;
  const canonicalPath = "/" + lang + "/products/all";

  return {
    metadataBase: new URL("https://www.lelionautopart.com"),
    title,
    description,
    alternates: alternatesWithHreflang("/products/all", canonicalPath),
    openGraph: { title, description, url: "https://www.lelionautopart.com" + canonicalPath, type: "website", images: [...defaultOgImages] },
    twitter: { card: "summary_large_image", title, description, images: [DEFAULT_OG_IMAGE] },
  };
}

export default function AllProductsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
