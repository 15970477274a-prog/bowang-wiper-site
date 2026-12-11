"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { translations, Locale } from "../app/translations";
import PackagingSection from "./PackagingSection";
import { WIPER_SIZE_LABELS } from "../app/data/wiperSizeLabels";
import { trackInquiry } from "../lib/analytics";
import { homeTabs, type HomeTab } from "../app/data/homeTabs";
import { homeSections, type HomeSectionsLang } from "../app/data/homeSections";
import { CATEGORY_MAP, CATEGORY_LABEL_KEYS, CATEGORY_SLUGS } from "../app/data/categories";
import { sizeSectionCopy } from "../app/data/sizeSectionCopy";

export type FeaturedProduct = {
  id: string;
  name: string;
  desc: string;
  image: string;
  moq: string;
};

/** Only the fields an insight card renders — keeps the payload tiny. */
export type BlogCard = {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  date: string;
};

type Props = {
  locale: Locale;
  featured: FeaturedProduct[];
  posts: BlogCard[];
  tabs: HomeTab[];
};

/**
 * Interactive home page shell.
 *
 * This JSX used to live directly in app/[lang]/page.tsx, which forced that page
 * to be a client component — and therefore pulled the entire product catalogue
 * (`allProducts`, 534 KB of JS) plus the whole product-translation table
 * (`getProductTranslation`, 2.1 MB of JS) into the browser bundle just to render
 * three featured cards. The page is now a server component (app/[lang]/page.tsx)
 * that passes only those three products down as props.
 */
export default function HomeClient({ locale, featured, posts, tabs }: Props) {
  const urlLang = locale;
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [playVideo, setPlayVideo] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    product: "Universal Wiper Blades",
    message: ""
  });
  const [status, setStatus] = useState({
    submitted: false,
    loading: false,
    error: ""
  });

  useEffect(() => {
    localStorage.setItem("lelion_lang", urlLang);
  }, [urlLang]);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ submitted: false, loading: true, error: "" });
    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        trackInquiry({ source: "home_form", product: formData.product, locale: urlLang });
        setStatus({ submitted: true, loading: false, error: "" });
        setFormData({ name: "", email: "", company: "", product: "Universal Wiper Blades", message: "" });
      } else {
        throw new Error("Failed to send inquiry.");
      }
    } catch (err: any) {
      setStatus({ submitted: false, loading: false, error: err.message });
    }
  };

  const t = translations[urlLang];
  const l = (p: string) => "/" + urlLang + p;
  const wiperLabels = WIPER_SIZE_LABELS[urlLang] || WIPER_SIZE_LABELS.en;
  const hs = homeSections[(urlLang as HomeSectionsLang)] || homeSections.en;
  // Split once so the guide link can be an inline <a> inside the sentence rather
  // than a separate line: H2 -> paragraph -> CTA stays three levels.
  const sizeCopy = sizeSectionCopy[(urlLang as keyof typeof sizeSectionCopy)] || sizeSectionCopy.en;
  const sizeIdx = sizeCopy.text.indexOf(sizeCopy.anchor);

  // Pluralise the family-CTA unit. Russian is the only locale here that selects
  // on the last two digits (4 модели / 84 моделей / 24 модели); the rest pick
  // singular only for exactly one.
  const modelUnit = (n: number) => {
    const [one, few, many] = hs.modelUnit;
    if (urlLang === "ru") {
      const d = n % 10;
      const dd = n % 100;
      if (d === 1 && dd !== 11) return one;
      if (d >= 2 && d <= 4 && (dd < 12 || dd > 14)) return few;
      return many;
    }
    return n === 1 ? one : many;
  };
  const [activeTab, setActiveTab] = useState(0);
  const reviews = [
    { text: "Great product and service, will work with Ken once again.", name: "W****l", meta: "United States · 25 Aug 2026" },
    { text: "Great products, great prices—their staff are very professional.", name: "T****a", meta: "United States · 02 Aug 2026" },
    { text: "Excelente servicio, tal cual lo que pedimos de principio a fin.", name: "V****z", meta: "United States · 04 Aug 2026" }
  ];

  const faqItems = [
    { q: t.faqQ1, a: t.faqA1 },
    { q: t.faqQ2, a: t.faqA2 },
    { q: t.faqQ3, a: t.faqA3 },
    { q: t.faqQ4, a: t.faqA4 },
    { q: t.faqQ5, a: t.faqA5 },
    { q: t.faqQ6, a: t.faqA6 }
  ];

  
  // FAQ Structured Data
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqItems.map(item => ({
      "@type": "Question",
      "name": item.q,
      "acceptedAnswer": { "@type": "Answer", "text": item.a }
    }))
  };

  // LocalBusiness Structured Data
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Ningbo Zhenhai Bowang Autoparts Co., Ltd.",
    "image": "https://www.lelionautopart.com/hero-factory-2026.webp",
    "@id": "https://www.lelionautopart.com/",
    "url": "https://www.lelionautopart.com/",
    "telephone": "+8618867886795",
    "email": "bwb@bwwiper.com",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Ningbo",
      "addressRegion": "Zhejiang",
      "addressCountry": "CN"
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday"],
      "opens": "08:00",
      "closes": "18:00"
    },
    "priceRange": "$"
  };

  return (
    <main style={{ fontFamily: "system-ui, -apple-system, sans-serif", color: "#1e293b", backgroundColor: "#fcfcfc" }}>
      {/* LCP: the hero photo. Declared twice with a media split so a phone never
          preloads the 1920 px file it is about to ignore. */}
      <link rel="preload" as="image" href="/hero-factory-2026-1280w.webp" media="(max-width: 900px)" fetchPriority="high" />
      <link rel="preload" as="image" href="/hero-factory-2026.webp" media="(min-width: 901px)" fetchPriority="high" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />
      <style>{`
        /* Three-up card grids (featured products, reviews, blog).
           auto-fit drops to two columns at mid widths and then strands the
           third card alone with a hole beside it, so the breakpoints are
           pinned; the odd last card spans the row and is centred at exactly
           one column's width so it lines up with the row above. */
        .hg-3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); }
        .hg-feat { gap: 30px; }
        .hg-rev  { gap: 25px; }
        .hg-blog { gap: 28px; }
        @media (max-width: 1019px) {
          .hg-3 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .hg-3 > *:last-child:nth-child(odd) {
            grid-column: 1 / -1;
            justify-self: center;
          }
          .hg-feat > *:last-child:nth-child(odd) { width: calc(50% - 15px); }
          .hg-rev  > *:last-child:nth-child(odd) { width: calc(50% - 12.5px); }
          .hg-blog > *:last-child:nth-child(odd) { width: calc(50% - 14px); }
        }
        @media (max-width: 699px) {
          .hg-3 { grid-template-columns: 1fr; }
          .hg-3 > *:last-child:nth-child(odd) { width: 100%; }
        }
        /* Featured product cards. The product photos are 1:1 on pure white, so a
           1:1 white shot area with no padding and object-fit:contain fills the
           frame edge to edge, keeps all three cards the same height, and needs no
           per-image cropping. No zoom-on-hover: BW-861's artwork reaches within
           0.2% of the left edge, so any scale() would clip the product. */
        .feat-card {
          display: flex;
          flex-direction: column;
          background: #ffffff;
          border: 1px solid #e8eef6;
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);
          transition: transform 0.24s ease, box-shadow 0.24s ease, border-color 0.24s ease;
        }
        .feat-card:hover {
          transform: translateY(-5px);
          border-color: #cfe3f5;
          box-shadow: 0 20px 38px -18px rgba(15, 23, 42, 0.28);
        }
        .feat-shot {
          aspect-ratio: 1 / 1;
          background: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }
        .feat-body {
          display: flex;
          flex-direction: column;
          flex: 1;
          padding: clamp(16px, 2vw, 22px) clamp(16px, 2vw, 22px) clamp(18px, 2.2vw, 24px);
          text-align: center;
          border-top: 1px solid #f2f6fb;
        }
        .feat-name {
          font-size: clamp(15.5px, 1.5vw, 17.5px);
          font-weight: 700;
          line-height: 1.45;
          color: #0f172a;
          margin: 0 0 9px;
          min-height: 2.9em;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .feat-desc {
          color: #64748b;
          font-size: 13.5px;
          line-height: 1.65;
          margin: 0 0 14px;
          min-height: 2.7em;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .feat-pills {
          display: flex;
          gap: 7px;
          justify-content: center;
          flex-wrap: wrap;
          margin: 0 0 16px;
        }
        .feat-pill {
          font-size: 11.5px;
          font-weight: 600;
          color: #0f172a;
          background: #f1f5f9;
          border-radius: 999px;
          padding: 5px 10px;
          white-space: nowrap;
        }
        .feat-pill-lead { color: #0369a1; background: #e0f2fe; }
        .feat-cta {
          margin-top: auto;
          display: block;
          padding: 11px 14px;
          border: 1px solid #cbd9e8;
          border-radius: 9px;
          color: #0369a1;
          font-weight: 700;
          font-size: 13.5px;
          text-decoration: none;
          transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease;
        }
        .feat-card:hover .feat-cta,
        .feat-cta:hover {
          background: #0284c7;
          border-color: #0284c7;
          color: #ffffff;
        }
        /* Remote-inspection panel: one full-width dark video card instead of a
           two-column text/thumbnail split. The copy column used to sit alone in a
           mostly empty dark box while the right column carried all the height;
           here the still fills the frame, the copy sits on a scrim, and the play
           control is the primary affordance. Motion is decorative only (slow
           drift on the still + pulsing ring) and is switched off under
           prefers-reduced-motion. The still is lazy-loaded and below the fold, so
           it stays out of the LCP path. */
        .vqc-panel {
          position: relative;
          display: grid;
          grid-template-columns: minmax(0, 1fr) auto;
          align-items: center;
          gap: clamp(20px, 4vw, 56px);
          min-height: clamp(360px, 40vw, 480px);
          padding: clamp(26px, 4vw, 60px);
          border-radius: 20px;
          overflow: hidden;
          background: #0b1220;
          box-shadow: 0 28px 60px -34px rgba(15, 23, 42, 0.55);
          isolation: isolate;
        }
        .vqc-media {
          position: absolute;
          inset: 0;
          z-index: 0;
        }
        .vqc-media img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transform: scale(1.05);
          animation: vqcDrift 30s ease-in-out infinite alternate;
        }
        .vqc-scrim {
          position: absolute;
          inset: 0;
          z-index: 1;
          background:
            linear-gradient(96deg, rgba(8, 15, 28, 0.93) 0%, rgba(8, 15, 28, 0.86) 34%, rgba(8, 15, 28, 0.55) 64%, rgba(8, 15, 28, 0.3) 100%),
            linear-gradient(270deg, rgba(8, 15, 28, 0.78) 0%, rgba(8, 15, 28, 0.52) 16%, rgba(8, 15, 28, 0) 40%),
            linear-gradient(0deg, rgba(8, 15, 28, 0.6) 0%, rgba(8, 15, 28, 0) 52%);
        }
        .vqc-copy {
          position: relative;
          z-index: 2;
          max-width: 620px;
          color: #ffffff;
        }
        .vqc-title {
          margin: 0 0 14px;
          font-size: clamp(22px, 2.8vw, 34px);
          font-weight: 800;
          line-height: 1.2;
          letter-spacing: -0.01em;
        }
        .vqc-desc {
          margin: 0 0 26px;
          color: #cbd5e1;
          font-size: clamp(14.5px, 1.2vw, 16.5px);
          line-height: 1.7;
        }
        .vqc-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          align-items: center;
        }
        .vqc-cta {
          display: inline-block;
          padding: 13px 30px;
          border-radius: 9px;
          background: #ffffff;
          color: #0f172a;
          font-size: 15px;
          font-weight: 700;
          text-decoration: none;
          transition: background 0.2s ease, color 0.2s ease, transform 0.2s ease;
        }
        .vqc-cta:hover {
          background: var(--accent-strong);
          color: #ffffff;
          transform: translateY(-1px);
        }
        .vqc-play {
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
          margin-right: clamp(0px, 2.4vw, 34px);
          padding: 0;
          border: 0;
          background: none;
          color: #ffffff;
          cursor: pointer;
        }
        .vqc-play-disc {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          width: clamp(74px, 8vw, 96px);
          aspect-ratio: 1 / 1;
          border-radius: 50%;
          background: #0287c7;
          box-shadow: 0 14px 34px rgba(2, 135, 199, 0.42);
          transition: transform 0.22s ease, background 0.22s ease;
        }
        .vqc-play:hover .vqc-play-disc {
          transform: scale(1.06);
          background: #ef4444;
        }
        .vqc-play-disc::after {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: 50%;
          border: 2px solid rgba(220, 38, 38, 0.85);
          animation: vqcPulse 2.6s ease-out infinite;
        }
        .vqc-play-tri {
          width: 0;
          height: 0;
          margin-left: 6px;
          border-top: 13px solid transparent;
          border-bottom: 13px solid transparent;
          border-left: 21px solid #ffffff;
        }
        .vqc-play-label {
          max-width: 132px;
          padding: 6px 12px;
          border-radius: 999px;
          background: rgba(8, 15, 28, 0.66);
          border: 1px solid rgba(255, 255, 255, 0.16);
          -webkit-backdrop-filter: blur(6px);
          backdrop-filter: blur(6px);
          text-align: center;
          line-height: 1.35;
          font-size: 13.5px;
          font-weight: 600;
          letter-spacing: 0.01em;
          color: #f1f5f9;
        }
        .vqc-frame {
          position: absolute;
          inset: 0;
          z-index: 3;
          width: 100%;
          height: 100%;
          border: 0;
          background: #000000;
        }
        @keyframes vqcDrift {
          from { transform: scale(1.04) translate3d(0, 0, 0); }
          to   { transform: scale(1.13) translate3d(-1.2%, -1.4%, 0); }
        }
        @keyframes vqcPulse {
          0%   { transform: scale(0.92); opacity: 0.85; }
          70%  { transform: scale(1.28); opacity: 0; }
          100% { transform: scale(1.28); opacity: 0; }
        }
        @media (max-width: 767px) {
          .vqc-panel {
            grid-template-columns: 1fr;
            justify-items: start;
          }
          .vqc-scrim {
            background:
              linear-gradient(180deg, rgba(8, 15, 28, 0.94) 0%, rgba(8, 15, 28, 0.86) 45%, rgba(8, 15, 28, 0.72) 100%),
              linear-gradient(0deg, rgba(8, 15, 28, 0.66) 0%, rgba(8, 15, 28, 0) 58%);
          }
          .vqc-play {
            flex-direction: row;
            margin-right: 0;
            margin-top: 8px;
          }
          .vqc-play-label {
            max-width: none;
            text-align: left;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .vqc-media img,
          .vqc-play-disc::after {
            animation: none;
          }
          .vqc-media img {
            transform: none;
          }
        }
        /* ------------------------------------------------------------------
           Category tab wall. The home page used to show three curated cards and
           nothing else, so the 300+ SKU range had no browse surface above the
           fold. Eight tabs, three to six cards each: the tab strip is the only
           interactive part, and the cards reuse the featured-card language so
           the page does not grow a second visual system.
           ------------------------------------------------------------------ */
        .hw-tabs {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          justify-content: center;
          margin: 0 auto 38px;
          max-width: 1080px;
        }
        .hw-tab {
          appearance: none;
          border: 1px solid #dbe5f0;
          background: #ffffff;
          color: #334155;
          font-size: 13.5px;
          font-weight: 600;
          line-height: 1;
          padding: 11px 17px;
          border-radius: 999px;
          cursor: pointer;
          transition: background 0.18s ease, color 0.18s ease, border-color 0.18s ease;
        }
        .hw-tab:hover { border-color: #9dc4e4; color: #0369a1; }
        .hw-tab.is-on {
          background: #0284c7;
          border-color: #0284c7;
          color: #ffffff;
        }
        .hw-tab-count {
          display: inline-block;
          margin-left: 7px;
          font-size: 11.5px;
          font-weight: 700;
          opacity: 0.72;
        }
        .hw-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 24px;
          max-width: 940px;
          margin: 0 auto;
        }
        .hw-card {
          display: flex;
          min-width: 0;
          flex-direction: column;
          background: #ffffff;
          border: 1px solid #e8eef6;
          border-radius: 14px;
          overflow: hidden;
          box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);
          transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease;
        }
        .hw-card:hover {
          transform: translateY(-4px);
          border-color: #cfe3f5;
          box-shadow: 0 18px 32px -18px rgba(15, 23, 42, 0.28);
        }
        .hw-shot {
          aspect-ratio: 1 / 1;
          background: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          border-bottom: 1px solid #f2f6fb;
        }
        .hw-body {
          display: flex;
          flex-direction: column;
          flex: 1;
          padding: 14px 14px 16px;
        }
        .hw-name {
          font-size: 13.5px;
          font-weight: 700;
          line-height: 1.45;
          color: #0f172a;
          margin: 0 0 8px;
          min-height: 3.9em;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .hw-meta {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin: auto 0 0;
        }
        .hw-chip {
          font-size: 11px;
          font-weight: 600;
          color: #0f172a;
          background: #f1f5f9;
          border-radius: 999px;
          padding: 4px 9px;
          white-space: nowrap;
        }
        .hw-chip-lead { color: #0369a1; background: #e0f2fe; }
        .hw-all {
          text-align: center;
          margin: 38px 0 0;
        }
        .hw-all a {
          display: inline-block;
          padding: 12px 28px;
          border: 1px solid #cbd9e8;
          border-radius: 9px;
          color: #0369a1;
          font-weight: 700;
          font-size: 14px;
          text-decoration: none;
          transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease;
        }
        .hw-all a:hover {
          background: #0284c7;
          border-color: #0284c7;
          color: #ffffff;
        }

        /* Five-step rail. Same visual grammar as the OEM/ODM page rail
           (.proc-rail) but scoped locally so the homepage does not depend on
           a stylesheet owned by another route. */
        .hw-steps {
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: 16px;
          list-style: none;
          margin: 0;
          padding: 0;
          counter-reset: hwstep;
        }
        .hw-step {
          position: relative;
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          padding: 24px 20px 22px;
        }
        .hw-step-num {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 30px;
          height: 30px;
          border-radius: 50%;
          background: #0284c7;
          color: #ffffff;
          font-size: 14px;
          font-weight: 800;
          margin: 0 0 14px;
        }
        .hw-step-title {
          font-size: 14.5px;
          font-weight: 700;
          color: #0f172a;
          line-height: 1.4;
          margin: 0 0 8px;
        }
        .hw-step-desc {
          font-size: 13px;
          color: #64748b;
          line-height: 1.6;
          margin: 0;
        }
        @media (max-width: 1019px) {
          .hw-grid { gap: 16px; }
          .hw-steps { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .hw-step:last-child { grid-column: 1 / -1; }
        }
        @media (max-width: 640px) {
          .hw-steps { grid-template-columns: 1fr; }
          .hw-step:last-child { grid-column: auto; }
          .hw-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
          /* Three cards in a two-column grid leaves the last one stranded on the
             left of row two. Span it across both tracks but hold it at one card
             width and centre it, so the group still reads as balanced. */
          .hw-card:nth-child(3) { grid-column: 1 / -1; justify-self: center; width: calc((100% - 14px) / 2); }
          .hw-tabs { justify-content: flex-start; flex-wrap: nowrap; overflow-x: auto; padding-bottom: 6px; -webkit-overflow-scrolling: touch; }
          .hw-tab { flex: 0 0 auto; }
        }
      `}</style>
{/* REPLACED WITH PROFESSIONAL RAIN-DRIVING BANNER */}
      <section id="hero" className="hero-home">
        <picture className="hero-home-bg" aria-hidden="true">
          <source media="(max-width: 900px)" srcSet="/hero-factory-2026-1280w.webp" />
          <img src="/hero-factory-2026.webp" alt="" width={1920} height={640} fetchPriority="high" decoding="async" />
        </picture>
        <div className="hero-home-inner">
        <div className="hero-home-copy">
          <span style={{ backgroundColor: "var(--accent-strong)", padding: "6px 16px", borderRadius: "20px", fontSize: "12px", fontWeight: "bold", textTransform: "uppercase", marginBottom: "18px", display: "inline-block", letterSpacing: "0.04em" }}>{t.heroTag}</span>
          <h1 style={{ fontSize: "var(--h1-hero, clamp(34px, 5vw, 56px))", fontWeight: 800, marginBottom: "18px", lineHeight: 1.12, textShadow: "0 2px 12px rgba(0,0,0,0.35)", maxWidth: "620px" }}>{t.heroTitle}</h1>
          <p style={{ fontSize: "clamp(15px, 1.6vw, 18px)", color: "#dbe4ee", marginBottom: "18px", lineHeight: 1.65, maxWidth: "600px", textShadow: "0 1px 6px rgba(0,0,0,0.3)" }}>{t.heroSubtitle}</p>
          {/* The five trust chips that used to sit below the buttons are folded in
              here: four were paraphrase duplicates of these checks, and the fifth
              ("60+ countries") is the only line they added. No claim is dropped. */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px 26px", justifyContent: "flex-start", marginBottom: "24px", fontSize: "15px", fontWeight: 600, maxWidth: "600px" }}>
            <span>✓ {t.hpMoq}</span>
            <span>✓ {t.hpLead}</span>
            <span>✓ {t.hpCert}</span>
            <span>✓ {t.hpSample}</span>
            <span>✓ {t.trustShipping}</span>
          </div>
          <div style={{ display: "flex", gap: "16px", justifyContent: "flex-start", flexWrap: "wrap" }}>
            <Link href={l("/contact")} className="btn-primary" style={{ padding: "clamp(13px, 2vw, 18px) clamp(22px, 4vw, 45px)", fontSize: "clamp(15px, 1.6vw, 18px)", textDecoration: "none", backgroundColor: "var(--accent-strong)", color: "white", borderRadius: "8px", fontWeight: "bold", boxShadow: "0 10px 25px rgba(3, 105, 161, 0.4)" }}>{t.heroInquireBtn}</Link>
            <Link href={l("/products")} className="btn-secondary" style={{ padding: "clamp(13px, 2vw, 18px) clamp(22px, 4vw, 45px)", fontSize: "clamp(15px, 1.6vw, 18px)", backgroundColor: "white", color: "#0f172a", textDecoration: "none", borderRadius: "8px", fontWeight: "bold" }}>{t.heroProductsBtn}</Link>
          </div>
          <p style={{ marginTop: "12px", fontSize: "14px", color: "#a8b6c6" }}>
            {t.hpHint} <Link href={l("/products/bw-861-multifunction-wiper-blade")} style={{ color: "#fff", textDecoration: "underline" }}>BW-861</Link>
          </p>
          <p style={{ marginTop: "12px", fontSize: "13px", color: "#e2e8f0" }}>{t.trustSampleNote}</p>
        </div>
        </div>
      </section>

      <section style={{ padding: "clamp(50px, 7vw, 90px) 20px", backgroundColor: "#ffffff" }}>
        <div style={{ maxWidth: "1440px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "55px" }}>
            <h2 style={{ fontSize: "clamp(24px, 3vw, 34px)", fontWeight: 800, color: "#0f172a" }}>{t.statsTitle}</h2>
            <div style={{ height: "4px", width: "60px", backgroundColor: "#0284c7", margin: "15px auto" }}></div>
            <p style={{ color: "#64748b", maxWidth: "640px", margin: "0 auto" }}>{t.statsSubtitle}</p>
          </div>
          <div className="packing-scroll" style={{ maxWidth: "760px", marginBottom: "50px" }}>
            <table className="packing-table">
              <thead>
                <tr>
                  <th scope="col">{t.statColLabel}</th>
                  <th scope="col">{t.statColValue}</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { v: t.stat1Value, l: t.stat1Label },
                  { v: t.stat2Value, l: t.stat2Label },
                  { v: t.stat3Value, l: t.stat3Label },
                  { v: t.stat4Value, l: t.stat4Label }
                ].map((s) => (
                  <tr key={s.l}>
                    <td>{s.l}</td>
                    <td style={{ fontWeight: 800, fontSize: "20px", color: "#0284c7", whiteSpace: "nowrap" }}>{s.v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="vqc-panel">
            <div className="vqc-media" aria-hidden="true">
              <img
                src="/hero-video-poster.webp"
                alt=""
                width={960}
                height={540}
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="vqc-scrim" aria-hidden="true" />
            {playVideo && (
              <iframe
                className="vqc-frame"
                src="https://www.youtube.com/embed/ppMeBaDm2hk?autoplay=1&rel=0"
                title="Lelion Wiper Factory Tour"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            )}
            <div className="vqc-copy">
              <h2 className="vqc-title">{t.videoQcTitle}</h2>
              <p className="vqc-desc">{t.videoQcDesc}</p>
              <div className="vqc-actions">
                <Link href={l("/contact")} className="vqc-cta">{t.videoQcCta}</Link>
              </div>
            </div>
            {!playVideo && (
              <button type="button" className="vqc-play" onClick={() => setPlayVideo(true)} aria-label={t.watchFactoryVideo}>
                <span className="vqc-play-disc"><span className="vqc-play-tri" /></span>
                <span className="vqc-play-label">{t.watchFactoryVideo}</span>
              </button>
            )}
          </div>
        </div>
      </section>
      <section style={{ padding: "clamp(54px, 8vw, 100px) 20px", maxWidth: "1440px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <h2 style={{ fontSize: "clamp(25px, 3.2vw, 36px)", fontWeight: 800, color: "#0f172a" }}>{hs.tabsTitle}</h2>
          <div style={{ height: "4px", width: "60px", backgroundColor: "#0284c7", margin: "15px auto" }}></div>
          <p style={{ color: "#64748b", maxWidth: "760px", margin: "0 auto", lineHeight: 1.65 }}>{hs.tabsSubtitle}</p>
        </div>
        <div className="hw-tabs" role="tablist" aria-label={hs.tabsTitle}>
          {tabs.map((tab, i) => (
            <button
              key={tab.slug}
              type="button"
              role="tab"
              id={"hw-tab-" + tab.slug}
              aria-selected={activeTab === i}
              aria-controls={"hw-panel-" + tab.slug}
              className={"hw-tab" + (activeTab === i ? " is-on" : "")}
              onClick={() => setActiveTab(i)}
            >
              {tab.labelKey ? t[tab.labelKey as keyof typeof t] : tab.category}
              <span className="hw-tab-count">{tab.total}</span>
            </button>
          ))}
        </div>
        {/* Every panel is rendered, not just the selected one. The wall exists to
            put the model links on the page, and a crawler only reads the DOM:
            mounting a panel on click would leave twenty-one of the twenty-four
            invisible to search and to AI answer engines. Inactive panels are
            hidden with the `hidden` attribute instead, which keeps them out of the
            tab order and the accessibility tree while staying in the crawlable
            markup. */}
        {tabs.map((tab, i) => (
          <div
            key={tab.slug}
            id={"hw-panel-" + tab.slug}
            role="tabpanel"
            aria-labelledby={"hw-tab-" + tab.slug}
            hidden={activeTab !== i}
          >
            <div className="hw-grid">
              {tab.items.map((p) => (
                <Link key={p.id} href={l(`/products/${p.id}`)} className="hw-card">
                  <span className="hw-shot">
                    <Image src={p.image} alt={p.name} width={300} height={300} sizes="(max-width: 640px) 45vw, (max-width: 1019px) 30vw, 200px" style={{ width: "100%", height: "100%", objectFit: "contain" }} loading="lazy" />
                  </span>
                  <span className="hw-body">
                    <span className="hw-name">{p.name}</span>
                    <span className="hw-meta">
                      <span className="hw-chip">MOQ {p.moq}</span>
                      <span className="hw-chip hw-chip-lead">{p.tag}</span>
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        ))}
        <p className="hw-all">
          <Link href={tabs[activeTab] ? l(`/products/category/${tabs[activeTab].slug}/all`) : l("/products")}>
            {tabs[activeTab]
              ? hs.viewAllCount
                  .replace("{n}", String(tabs[activeTab].total))
                  .replace("{u}", modelUnit(tabs[activeTab].total))
                  .replace("{name}", tabs[activeTab].labelKey ? String(t[tabs[activeTab].labelKey as keyof typeof t]) : tabs[activeTab].category)
              : `${hs.viewAll} ${String(t.navProducts)}`} →
          </Link>
        </p>
        <nav className="hw-cats" aria-label={t.hwAllCats}>
          <span className="hw-cats-label">{t.hwAllCats}:</span>
          {CATEGORY_SLUGS.map((slug) => {
            const label = CATEGORY_LABEL_KEYS[CATEGORY_MAP[slug]];
            return (
              <Link key={slug} href={l(`/products/category/${slug}`)}>
                {label ? String(t[label as keyof typeof t]) : CATEGORY_MAP[slug]}
              </Link>
            );
          })}
        </nav>
      </section>

      {/* Certification strip. Sits directly under the catalogue so a procurement
          visitor meets the verifiable numbers before the factory pitch, and it is
          the same three certificates published in full on /certifications. */}
      <section style={{ padding: "clamp(46px, 6vw, 78px) 20px", backgroundColor: "#f8fafc" }}>
        <div style={{ maxWidth: "1440px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "34px" }}>
            <h2 style={{ fontSize: "clamp(22px, 2.6vw, 30px)", fontWeight: 800, color: "#0f172a" }}>{hs.certTitle}</h2>
            <div style={{ height: "4px", width: "60px", backgroundColor: "#0284c7", margin: "15px auto" }}></div>
            <p style={{ color: "#64748b", maxWidth: "760px", margin: "0 auto", lineHeight: 1.65 }}>{hs.certSub}</p>
          </div>
          {/* Certificate summary as a table: the numbers are what a QA team checks,
              so they get their own columns and stay byte-identical. The scan stays as a
              thumbnail linked to /certifications — the full sheets are still one click
              away, which is what makes the numbers checkable. Scope and validity are
              not published anywhere on the site, so those cells say "—" rather than
              asserting a validity period the factory has never given us. */}
          <div className="packing-scroll" style={{ maxWidth: "1000px" }}>
            <table className="packing-table" style={{ minWidth: "760px" }}>
              <thead>
                <tr>
                  <th scope="col">{hs.certColStandard}</th>
                  <th scope="col">{hs.certColIssuer}</th>
                  <th scope="col">{hs.certColNumber}</th>
                  <th scope="col">{hs.certColScope}</th>
                  <th scope="col">{hs.certColValidity}</th>
                </tr>
              </thead>
              <tbody>
                {[
                  {
                    name: "ISO 9001:2015",
                    num: "No. 134956",
                    issuer: "NQA",
                    img: "/media/cert-iso-9001-134956.webp",
                    alt: "ISO 9001:2015 certificate No. 134956 issued to Ningbo Zhenhai Bowang Autoparts by NQA",
                  },
                  {
                    name: "CE Certification",
                    num: "No. M.2022.206.C79712",
                    issuer: "UDEM",
                    img: "/media/cert-ce-udem.webp",
                    alt: "CE certificate No. M.2022.206.C79712 issued by UDEM",
                  },
                  {
                    // The scan on disk is the rubber compound's physical-property test
                    // report (Q/TD-2016, tested 2023-06-23), NOT the ISO 12100 safety
                    // assessment. The caption names the document that is actually shown;
                    // lending it the ISO 12100 label would mislabel a real certificate,
                    // and buyers do verify these numbers.
                    name: hs.certReportName,
                    num: "Q/TD-2016",
                    issuer: hs.certReportIssuer,
                    img: "/media/report-physical-properties.webp",
                    alt: hs.certReportAlt,
                  },
                ].map((c) => (
                  <tr key={c.num}>
                    <td>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "10px" }}>
                        <Link href={l("/certifications")} style={{ flex: "0 0 auto", display: "block", lineHeight: 0 }}>
                          <Image
                            src={c.img}
                            alt={c.alt || c.name}
                            width={36}
                            height={45}
                            sizes="36px"
                            style={{ width: "36px", height: "45px", objectFit: "cover", borderRadius: "4px", border: "1px solid #e2e8f0" }}
                            loading="lazy"
                          />
                        </Link>
                        <span style={{ fontWeight: 700, color: "#0f172a" }}>{c.name}</span>
                      </span>
                    </td>
                    <td>{c.issuer}</td>
                    <td style={{ fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace", whiteSpace: "nowrap" }}>{c.num}</td>
                    <td style={{ color: "#94a3b8" }}>—</td>
                    <td style={{ color: "#94a3b8" }}>—</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={{ textAlign: "center", margin: 0 }}>
            <Link href={l("/certifications")} style={{ color: "var(--accent-strong)", fontSize: "14.5px", fontWeight: 600, textDecoration: "none" }}>{hs.certCta} →</Link>
          </p>
        </div>
      </section>

      {/* Five-step summary. The full process lives on /oem-odm; this is the
          three-line version a first-time buyer needs before they will open a
          quote form, so the site does not hide its strongest conversion path
          behind a second-level page. */}
      <section style={{ padding: "clamp(46px, 6.5vw, 86px) 20px", backgroundColor: "#ffffff" }}>
        <div style={{ maxWidth: "1440px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "38px" }}>
            <h2 style={{ fontSize: "clamp(22px, 2.6vw, 30px)", fontWeight: 800, color: "#0f172a" }}>{hs.stepsTitle}</h2>
            <div style={{ height: "4px", width: "60px", backgroundColor: "#0284c7", margin: "15px auto" }}></div>
            <p style={{ color: "#64748b", maxWidth: "720px", margin: "0 auto", lineHeight: 1.65 }}>{hs.stepsSub}</p>
          </div>
          <ol className="hw-steps">
            {hs.steps.map((s, i) => (
              <li className="hw-step" key={i}>
                <span className="hw-step-num">{i + 1}</span>
                <h3 className="hw-step-title">{s.title.replace(/^[^\u00b7]{1,20}\u00b7\s*/, "")}</h3>
                <p className="hw-step-desc">{s.desc}</p>
              </li>
            ))}
          </ol>
          <p style={{ textAlign: "center", margin: "34px 0 0" }}>
            <Link href={l("/oem-odm")} style={{ color: "var(--accent-strong)", fontSize: "14.5px", fontWeight: 600, textDecoration: "none" }}>{hs.stepsCta} →</Link>
            <span style={{ display: "block", color: "#94a3b8", fontSize: "13px", marginTop: "10px" }}>{hs.stepsNote}</span>
          </p>
        </div>
      </section>

      
      {/* Wiper-size chart band.
          The size pages shipped with sitemap entries but no inbound links, so all
          279 of them were orphans: reachable from Google, not from the site. This
          band puts the section one click from the homepage, which also feeds it
          the strongest internal-link equity the site has. */}
      <section style={{ padding: "clamp(46px, 6vw, 78px) 20px", backgroundColor: "#0f172a" }}>
        <div style={{ maxWidth: "1440px", margin: "0 auto", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "26px" }}>
          <div style={{ flex: "1 1 420px", minWidth: 0 }}>
            <h2 style={{ fontSize: "clamp(22px, 2.6vw, 30px)", fontWeight: 800, color: "#ffffff", margin: "0 0 10px", lineHeight: 1.25 }}>
              {wiperLabels.homeTitle}
            </h2>
            <p style={{ color: "#94a3b8", fontSize: "15px", lineHeight: 1.7, margin: 0, maxWidth: "640px" }}>
              {sizeIdx >= 0 ? (
                <>
                  {sizeCopy.text.slice(0, sizeIdx)}
                  <Link href={l("/wiper-blade-size")} style={{ color: "#e2e8f0", textDecoration: "underline", textUnderlineOffset: "2px" }}>
                    {sizeCopy.anchor}
                  </Link>
                  {sizeCopy.text.slice(sizeIdx + sizeCopy.anchor.length)}
                </>
              ) : (
                sizeCopy.text
              )}
            </p>
          </div>
          <Link
            href={l("/wiper-blade-size")}
            style={{ flex: "0 0 auto", display: "inline-block", padding: "14px 32px", backgroundColor: "#ffffff", color: "#0f172a", borderRadius: "8px", textDecoration: "none", fontWeight: 700, fontSize: "15px" }}
          >
            {wiperLabels.homeCta} →
          </Link>
        </div>
      </section>

      <PackagingSection title={t.packagingTitle} desc={t.packagingDesc} locale={urlLang} moreLabel={t.packingLinkLabel} moreHref={l("/packing")} />

      {/* Carton reference entry point: one line, so it does not add a block. */}
      <div style={{ textAlign: "center", padding: "0 20px 24px", backgroundColor: "#ffffff" }}>
        <Link href={l("/packing")} style={{ color: "var(--accent-strong)", fontSize: "15px", fontWeight: 600, textDecoration: "underline" }}>
          {t.packingLinkLabel}
        </Link>
      </div>

      {/* The page had no inquiry entry between the hero and the form roughly 12,000 px
          further down. This band sits ahead of the reviews, so a buyer who has just read
          three testimonials is one click from the form. Same dark treatment as the size
          strip, one line only, so it stays around 110 px on a phone. */}
      <section style={{ padding: "clamp(18px, 3vw, 36px) 20px", backgroundColor: "#0f172a" }}>
        <div style={{ maxWidth: "1440px", margin: "0 auto", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "10px" }}>
          <p style={{ margin: 0, color: "#ffffff", fontSize: "clamp(16px, 1.9vw, 21px)", fontWeight: 700, lineHeight: 1.35 }}>
            {t.quoteBandTitle}
          </p>
          <Link href="#contact" style={{ flex: "0 0 auto", display: "inline-block", padding: "11px 26px", backgroundColor: "var(--accent-strong)", color: "#ffffff", borderRadius: "8px", textDecoration: "none", fontWeight: 700, fontSize: "15px" }}>
            {t.heroInquireBtn} →
          </Link>
        </div>
      </section>

      <section style={{ padding: "clamp(50px, 7vw, 90px) 20px", backgroundColor: "#f8fafc" }}>
        <div style={{ maxWidth: "1440px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "55px" }}>
            <div style={{ display: "inline-block", backgroundColor: "var(--accent-strong)", color: "white", padding: "8px 20px", borderRadius: "20px", fontSize: "14px", fontWeight: 700, marginBottom: "18px" }}>{t.reviewsBadge}</div>
            <h2 style={{ fontSize: "clamp(24px, 3vw, 34px)", fontWeight: 800, color: "#0f172a" }}>{t.reviewsTitle}</h2>
            <div style={{ height: "4px", width: "60px", backgroundColor: "#0284c7", margin: "15px auto" }}></div>
            <p style={{ color: "#64748b" }}>{t.reviewsSubtitle}</p>
          </div>
          <div className="hg-3 hg-rev">
            {reviews.map((r, i) => (
              <div key={i} style={{ backgroundColor: "#ffffff", borderRadius: "12px", border: "1px solid #e2e8f0", padding: "clamp(18px, 2.5vw, 30px)", display: "flex", flexDirection: "column" }}>
                <div style={{ color: "#f59e0b", fontSize: "clamp(15px, 1.6vw, 18px)", letterSpacing: "2px", marginBottom: "15px" }}>★★★★★</div>
                <p style={{ color: "#334155", lineHeight: 1.7, fontSize: "15px", flex: 1, margin: 0 }}>“{r.text}”</p>
                <div style={{ marginTop: "20px", borderTop: "1px solid #f1f5f9", paddingTop: "15px" }}>
                  <div style={{ fontWeight: 700, color: "#0f172a" }}>{r.name}</div>
                  <div style={{ color: "#64748b", fontSize: "13px" }}>{r.meta}</div>
                </div>
              </div>
            ))}
          </div>
          <p style={{ textAlign: "center", color: "#64748b", fontSize: "13px", marginTop: "30px", marginBottom: 0 }}>{t.reviewsSource}</p>
        </div>
      </section>


      {/* Related insights — real article links, three hops saved. Previously the only
          route from the front page into the blog was the nav item. */}
      {posts.length > 0 && (
        <section style={{ padding: "clamp(50px, 7vw, 90px) 20px", backgroundColor: "#ffffff" }}>
          <div style={{ maxWidth: "1440px", margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: "55px" }}>
              <h2 style={{ fontSize: "clamp(24px, 3vw, 34px)", fontWeight: 800, color: "#0f172a" }}>{t.relatedInsightsTitle}</h2>
              <div style={{ height: "4px", width: "60px", backgroundColor: "#0284c7", margin: "15px auto" }}></div>
              <p style={{ color: "#64748b" }}>{t.relatedInsightsSubtitle}</p>
            </div>
            <div className="hg-3 hg-blog">
              {posts.map((post) => (
                <div key={post.id} style={{ backgroundColor: "#ffffff", borderRadius: "12px", overflow: "hidden", border: "1px solid #e2e8f0", display: "flex", flexDirection: "column" }}>
                  {/* Fixed 200px frame with object-fit: cover, matching the blog index
                      (components/BlogClient.tsx). Without a fixed height each image set
                      its own from its intrinsic ratio, and the three newest posts carry
                      ratios of 3.00, 1.78 and 1.00 — a 267px spread that left the row
                      ragged. The 3:1 factory shot is cropped at the sides by design. */}
                  <Link href={l(`/blog/${post.id}`)} style={{ display: "block", height: "200px", overflow: "hidden", backgroundColor: "#f1f5f9" }}>
                    <Image src={post.image} alt={post.title} width={400} height={225} sizes="(max-width: 640px) 100vw, 400px" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} loading="lazy" />
                  </Link>
                  <div style={{ padding: "26px", display: "flex", flexDirection: "column", flexGrow: 1 }}>
                    <div style={{ color: "#94a3b8", fontSize: "13px", marginBottom: "10px" }}>{post.date}</div>
                    <h3 style={{ fontSize: "19px", fontWeight: 800, lineHeight: 1.4, margin: "0 0 12px 0" }}>
                      <Link href={l(`/blog/${post.id}`)} style={{ color: "#0f172a", textDecoration: "none" }}>{post.title}</Link>
                    </h3>
                    <p style={{ color: "#64748b", fontSize: "14.5px", lineHeight: 1.7, margin: 0, flexGrow: 1 }}>{post.excerpt}</p>
                    <p style={{ margin: "18px 0 0 0" }}>
                      <Link href={l(`/blog/${post.id}`)} style={{ color: "var(--accent-strong)", fontWeight: 600, fontSize: "14.5px", textDecoration: "none" }}>{t.readMore}</Link>
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <p style={{ textAlign: "center", marginTop: "45px", marginBottom: 0 }}>
              <Link href={l("/blog")} style={{ color: "var(--accent-strong)", fontWeight: 600, textDecoration: "none" }}>{t.navBlog} →</Link>
            </p>
          </div>
        </section>
      )}

      <section style={{ padding: "clamp(54px, 8vw, 100px) 20px", backgroundColor: "#f8fafc" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "60px" }}>
            <h2 style={{ fontSize: "clamp(25px, 3.2vw, 36px)", fontWeight: 800, color: "#0f172a" }}>{t.faqTitle}</h2>
            <div style={{ height: "4px", width: "60px", backgroundColor: "#0284c7", margin: "15px auto" }}></div>
            <p style={{ color: "#64748b" }}>{t.faqSubtitle}</p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
            {faqItems.map((item, idx) => (
              <div key={idx} style={{ backgroundColor: "#ffffff", borderRadius: "12px", border: "1px solid #e2e8f0", overflow: "hidden" }}>
                {/* The question is a heading, not a span: an answer engine reads a Q/A
                    pair from the heading structure, and the toggle needs its state
                    exposed. The button stays inside the h3 so the whole row is the
                    click target and the tab order is unchanged. */}
                <h3 style={{ margin: 0 }}>
                  <button
                    type="button"
                    id={`faq-btn-${idx}`}
                    aria-expanded={openFaq === idx}
                    aria-controls={`faq-panel-${idx}`}
                    onClick={() => toggleFaq(idx)}
                    style={{ width: "100%", padding: "clamp(14px, 2vw, 20px) clamp(16px, 2.5vw, 30px)", display: "flex", justifyContent: "space-between", alignItems: "center", backgroundColor: "transparent", border: "none", cursor: "pointer", textAlign: "left", font: "inherit", lineHeight: 1.2 }}
                  >
                    <span style={{ fontSize: "clamp(15px, 1.6vw, 18px)", fontWeight: 700, color: openFaq === idx ? "var(--accent-strong)" : "#0f172a" }}>{item.q}</span>
                    <span aria-hidden="true" style={{ fontSize: "24px", color: "#64748b", transform: openFaq === idx ? "rotate(45deg)" : "rotate(0)", transition: "transform 0.3s" }}>+</span>
                  </button>
                </h3>
                <div
                  id={`faq-panel-${idx}`}
                  role="region"
                  aria-labelledby={`faq-btn-${idx}`}
                  style={{ maxHeight: openFaq === idx ? "300px" : "0", overflow: "hidden", transition: "all 0.3s ease-out", padding: openFaq === idx ? "0 30px 25px 30px" : "0 30px" }}
                >
                  <p style={{ fontSize: "16px", color: "#64748b", lineHeight: 1.6, margin: 0 }}>{item.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" style={{ padding: "clamp(54px, 8vw, 100px) 20px", backgroundColor: "#ffffff" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto", backgroundColor: "#f8fafc", padding: "clamp(22px, 5vw, 60px)", borderRadius: "16px", border: "1px solid #e2e8f0" }}>
          <div style={{ textAlign: "center", marginBottom: "45px" }}>
            <h2 style={{ fontSize: "clamp(23px, 2.8vw, 32px)", fontWeight: 800, color: "#0f172a" }}>{t.contactTitle}</h2>
            <p style={{ color: "#64748b" }}>{t.contactSubtitle}</p>
          </div>
          <form onSubmit={handleSubmit}>
            <input type="text" name="website" tabIndex={-1} autoComplete="off" style={{ position: "absolute", left: "-9999px", opacity: 0 }} aria-hidden="true" />
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))", gap: "25px", marginBottom: "25px" }}>
              <input type="text" name="name" required value={formData.name} onChange={handleChange} placeholder={t.contactNameLabel} style={{ width: "100%", padding: "14px", border: "1px solid #e2e8f0", borderRadius: "8px" }} />
              <input type="email" name="email" required value={formData.email} onChange={handleChange} placeholder={t.contactEmailLabel} style={{ width: "100%", padding: "14px", border: "1px solid #e2e8f0", borderRadius: "8px" }} />
            </div>
            <input type="text" name="company" value={formData.company} onChange={handleChange} placeholder={t.contactCompanyLabel} style={{ width: "100%", padding: "14px", border: "1px solid #e2e8f0", borderRadius: "8px", marginBottom: "25px" }} />
            <select name="product" aria-label={t.contactProductRange} value={formData.product} onChange={handleChange} style={{ width: "100%", padding: "14px", border: "1px solid #e2e8f0", borderRadius: "8px", marginBottom: "25px" }}>
              <option value="Universal Wiper Blades">{t.footerUniversal}</option><option value="Specific Fit Wiper Blades">{t.footerSpecific}</option><option value="Multifunction Wiper Blades">{t.footerMultifunction}</option>
            </select>
            <textarea name="message" required rows={4} value={formData.message} onChange={handleChange} placeholder={t.contactMessagePlaceholder} style={{ width: "100%", padding: "14px", border: "1px solid #e2e8f0", borderRadius: "8px", marginBottom: "35px" }} />
            {status.submitted && <div style={{ backgroundColor: "#ecfdf5", color: "#065f46", padding: "15px", borderRadius: "8px", marginBottom: "25px" }}><strong>{t.contactSuccessMsg}</strong></div>}
            <button type="submit" disabled={status.loading} style={{ width: "100%", backgroundColor: "var(--accent-strong)", color: "white", padding: "16px", borderRadius: "8px", fontSize: "16px", fontWeight: "bold", cursor: "pointer" }}>{status.loading ? t.contactSubmittingBtn : t.contactSubmitBtn}</button>
          </form>
        </div>
      </section>
    </main>
  );
}
