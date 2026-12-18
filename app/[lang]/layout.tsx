import type { Metadata } from "next";

import { alternatesWithHreflang, hreflangUrls, htmlLangFor } from "../../lib/hreflang";

import { buildTitle, clampDescription, DESC_MAX } from "../../lib/seo";

import { SITE_FACTS } from "../../lib/site-facts";

import { LanguageProvider } from "../../components/LanguageContext";

import Header from "../../components/Header";

import Footer from "../../components/Footer";

import WhatsAppFloat from "../../components/WhatsAppFloat";

import CookieConsent from "../../components/CookieConsent";

import "../globals.css";





/*

 * Root layout for every localised route.

 *

 * This layout owns <html> / <body> so that the `ang attribute can be rendered

 * per locale in the server response. It previously lived in app/layout.tsx

 * with a hard-coded lang="en" plus a client-side patch, which meant crawlers saw

 * `lang="en"` on /es, /ru, /fr, /de and /zh. There is no `app/layout.tsx`

 * anymore: localised routes use this layout, and the non-routed fallback shell

 * (app/(root)) has its own.

 */



const titles: Record<string, string> = {

  en: "Professional Wiper Blade Manufacturer | Lelion Autoparts",

  es: "Fabricante Profesional de Escobillas Limpiaparabrisas | Lelion Autoparts",

  ru: "\u041f\u0440\u043e\u0444\u0435\u0441\u0441\u0438\u043e\u043d\u0430\u043b\u044c\u043d\u044b\u0439 \u041f\u0440\u043e\u0438\u0437\u0432\u043e\u0434\u0438\u0442\u0435\u043b\u044c \u0421\u0442\u0435\u043a\u043b\u043e\u043e\u0447\u0438\u0441\u0442\u0438\u0442\u0435\u043b\u0435\u0439 | Lelion Autoparts",

  fr: "Fabricant Professionnel de Balais d'Essuie-glace | Lelion Autoparts",

  de: "Professioneller Wischerblatt-Hersteller | Lelion Autoparts",

  zh: "专业雨刮片制造商 | Lelion",

};



const descriptions: Record<string, string> = {

  en: "China OEM/ODM wiper blade factory. ISO 9001:2015, CE-certified listed models (No. M.2022.206.C79712), MOQ 500 pcs, 7-day stock lead, free samples.",

  es: "Fabricante OEM/ODM de escobillas en China. ISO 9001:2015; modelos certificados CE (Nº M.2022.206.C79712). MOQ 500 uds, envío 7 días, muestras gratis.",

  ru: "OEM/ODM производитель щёток в Китае. Завод ISO 9001:2015; часть моделей сертифицирована CE (No. M.2022.206.C79712). MOQ 500 шт, 7 дней со склада.",

  fr: "Fabricant OEM/ODM de balais en Chine. Usine ISO 9001:2015 ; modèles certifiés CE (n° M.2022.206.C79712). MOQ 500 pcs, stock 7 j, échantillons gratuits.",

  de: "OEM/ODM-Wischerhersteller aus China. ISO 9001:2015-Werk; gelistete Produkte CE-zertifiziert (Nr. M.2022.206.C79712). MOQ 500 Stk., 7 Tage Lager.",

  zh: "中国 OEM/ODM 雨刮片制造商。ISO 9001:2015 工厂，部分型号持 CE 认证（No. M.2022.206.C79712）。起订 500 支，现货 7 天，免费打样，12 小时报价。",

};



export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {

  const { lang } = await params;

  // Home titles carry the brand suffix. buildTitle() keeps the whole phrase and

  // drops the suffix only when the full string would not fit the SERP budget

  // (es/ru/fr were 67-72 chars); it never emits a trailing "...".

  const title = buildTitle((titles[lang] || titles.en).replace(/\s*\|\s*Lelion(\s+Autoparts)?\s*$/, ""));

  // Sentence-aware clamp: never publish a half-cut phrase as the description.

  const description = clampDescription(descriptions[lang] || descriptions.en, DESC_MAX);



  return {

    metadataBase: new URL("https://www.lelionautopart.com"),

    title,

    description,

    verification: {

      google: "1k31SR_2_8VvfchohXge3PuhcLUPc69UfIAgA0samO8",

    },

    other: {

      "business-profile-verification": "AbPiNNBC4gious-LMsXiSo-rdwDVixlcj9GF61WO5Os",

    },

    alternates: alternatesWithHreflang("", "/" + lang),

    openGraph: {

      type: "website",

      siteName: "Lelion Autoparts",

      title,

      description,

      url: "https://www.lelionautopart.com/" + lang,

      images: [

        {

          url: "https://www.lelionautopart.com/media/og-cover.webp",

          width: 1200,

          height: 630,

          alt: "Lelion Wiper Blades - Professional OEM/ODM Manufacturer",

        },

      ],

      locale: lang === "en" ? "en_US" : lang,

    },

    twitter: {

      card: "summary_large_image",

      title,

      description,

      images: ["https://www.lelionautopart.com/media/og-cover.webp"],

    },

    robots: {

      index: true,

      follow: true,

      googleBot: {

        index: true,

        follow: true,

        "max-video-preview": -1,

        "max-image-preview": "large",

        "max-snippet": -1,

      },

    },

  };

}



const organizationSchema = {

  "@context": "https://schema.org",

  "@type": "Organization",

  "@id": "https://www.lelionautopart.com/#organization",

  "name": SITE_FACTS.companyName,

  "legalName": "宁波镇海博王汽车配件有限公司",

  "alternateName": ["Lelion Autoparts", "LELION", "博王汽配"],

  "description": "Leading OEM/ODM wiper blade manufacturer in Ningbo, China. ISO 9001 certified factory producing universal, specific fit, and multifunction wiper blades since 2007.",

  "url": "https://www.lelionautopart.com",

  "logo": "https://www.lelionautopart.com/logo-noplate.png",

  "brand": { "@type": "Brand", "name": "LELION" },

  // Machine-readable certification records. AI answer engines cite a supplier

  // far more readily when the standard, the certificate number and the

  // issuing body are all present as structured data, not just as prose.

  "hasCredential": [

    {

      "@type": "EducationalOccupationalCredential",

      "credentialCategory": "certification",

      "name": "ISO 9001:2015 Quality Management System",

      "identifier": "No.134956",

      "recognizedBy": { "@type": "Organization", "name": "NQA" },

      "url": "https://www.lelionautopart.com/en/certifications"

    },

    {

      "@type": "EducationalOccupationalCredential",

      "credentialCategory": "certification",

      "name": "CE Marking (EU Declaration of Conformity)",

      "identifier": "No.M.2022.206.C79712",

      "recognizedBy": { "@type": "Organization", "name": "UDEM" },

      "url": "https://www.lelionautopart.com/en/certifications"

    }

  ],

  "foundingDate": String(SITE_FACTS.foundedYear),

  "numberOfEmployees": SITE_FACTS.employees,

  "address": {

    "@type": "PostalAddress",

    "streetAddress": "No.399 Minhe Road, Zhenhai District",

    "addressLocality": "Ningbo",

    "addressRegion": "Zhejiang",

    "postalCode": "315202",

    "addressCountry": "CN"

  },

  "contactPoint": [

    { "@type": "ContactPoint", "name": "Overseas Sales Office", "telephone": "+8618867886795", "email": "bwb@bwwiper.com", "contactType": "sales", "areaServed": "Worldwide", "availableLanguage": ["English", "Spanish", "Russian", "French", "German", "Chinese"] }

  ],

  // Primary wholesale markets. Google and AI answer engines both use

  // areaServed to decide whether an organisation is a plausible answer to a

  // "supplier for <country>" question; without it the factory reads as a

  // worldwide supplier with no regional relevance at all.

  "areaServed": [

    { "@type": "Country", "name": "United States" },

    { "@type": "Country", "name": "Canada" },

    { "@type": "Country", "name": "Australia" },

    { "@type": "Country", "name": "New Zealand" },

    { "@type": "Country", "name": "Russia" }

  ],

  "knowsLanguage": ["en", "ru", "es", "fr", "de", "zh"],

  "sameAs": [

    "https://nb-bowang.en.alibaba.com/",

    "https://nbzhbw.en.made-in-china.com/",

    "https://www.bwwiper.com/",

    "https://www.youtube.com/channel/UCxgd3bIU_kAivg0xL4XOh2Q",

    "https://www.facebook.com/profile.php?id=61577279301573",

    "https://www.instagram.com/lelion_allen/",

    "https://www.tiktok.com/@lelion_allen",

    "https://wa.me/8618867886795"

  ],

  "founder": {

    "@type": "Person",

    "name": "Qingjiang Cao",

    "jobTitle": "Founder",

    "sameAs": [

      "https://www.linkedin.com/in/qingjiang-cao/"

    ]

  }

};



const websiteSchema = {

  "@context": "https://schema.org",

  "@type": "WebSite",

  "name": SITE_FACTS.brandName,

  "url": SITE_FACTS.siteUrl,

  "description": "Lelion is an OEM/ODM wiper blade manufacturer in China. ISO 9001:2015 certified factory; listed models are CE-certified (No. M.2022.206.C79712). MOQ 500 pcs, 7-day stock lead time, free samples, and global shipping.",

  "inLanguage": ["en", "es", "ru", "fr", "de", "zh"],

  "isAccessibleForFree": true

};



const locales = ["en", "es", "ru", "fr", "de", "zh"];



export function generateStaticParams() {

  return locales.map((lang) => ({ lang }));

}



export const dynamicParams = false;



export default async function LangLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {

  const { lang } = await params;

  return (

    <html lang={htmlLangFor(lang)} suppressHydrationWarning>

      <head>

        <link rel="preconnect" href="https://www.googletagmanager.com" />

        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />

        <link rel="preconnect" href="https://analytics.ahrefs.com" />

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />

      </head>

      <body style={{ margin: 0, padding: 0 }}>

        <LanguageProvider initialLang={lang as any}>

          <Header />

          {children}

          <Footer />

          <WhatsAppFloat />

          <CookieConsent />

       </LanguageProvider>

      </body>

    </html>

  );

}

