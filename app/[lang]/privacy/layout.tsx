import { alternatesWithHreflang } from "../../../lib/hreflang";
import type { Metadata } from "next";
import { translations, Locale } from "../../translations";

type Props = { params: Promise<{ lang: string }> };

// Page-specific descriptions. The English sentence used to be shared by
// all six locales, so the six /privacy pages shipped byte-identical
// descriptions and Google reported them as duplicates.
const DESCRIPTIONS: Record<string, string> = {
  "en": "How Lelion Autoparts collects, uses and protects the company and order data you submit through an inquiry, quotation request or sample order.",
  "es": "Cómo Lelion Autoparts recopila, utiliza y protege los datos de empresa y de pedido que usted envía en una consulta, solicitud de cotización o pedido de muestras.",
  "ru": "Как Lelion Autoparts собирает, использует и защищает данные компании и заказа, которые вы отправляете в запросе, заявке на расчёт или заказе образцов.",
  "fr": "Comment Lelion Autoparts collecte, utilise et protège les données d'entreprise et de commande que vous transmettez lors d'une demande, d'un devis ou d'une commande d'échantillons.",
  "de": "Wie Lelion Autoparts die Firmen- und Bestelldaten erhebt, nutzt und schützt, die Sie bei einer Anfrage, einem Angebotswunsch oder einer Musterbestellung übermitteln.",
  "zh": "Lelion Autoparts 如何收集、使用与保护您在询盘、报价申请或样品订单中提交的企业信息与订单数据，以及您可以如何查询、更正或删除这些信息。",
};


export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const t = translations[(lang as Locale)] || translations.en;
  const title = t.footerPrivacy + " | Lelion Autoparts";
  const description = DESCRIPTIONS[lang] || DESCRIPTIONS.en;
  const canonicalPath = "/" + lang + "/privacy";
  const ogImage = "https://www.lelionautopart.com/media/og-cover.webp";

  return {
    metadataBase: new URL("https://www.lelionautopart.com"),
    title,
    description,
    alternates: alternatesWithHreflang("/privacy", canonicalPath),
    openGraph: {
      title,
      description,
      url: "https://www.lelionautopart.com" + canonicalPath,
      images: [{ url: ogImage, width: 1200, height: 630, alt: "Lelion Autoparts" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

export default function PrivacyLayout({ children }: { children: React.ReactNode }) {
  return children;
}
