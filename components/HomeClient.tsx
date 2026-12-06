"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { translations, Locale } from "../app/translations";
import PackagingSection from "./PackagingSection";
import { WIPER_SIZE_LABELS } from "../app/data/wiperSizeLabels";
import { trackInquiry } from "../lib/analytics";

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
export default function HomeClient({ locale, featured, posts }: Props) {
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
      {/* LCP: the hero background is a CSS url() inside an inline style, which the
          preload scanner cannot discover. Declaring it explicitly lets the browser
          start the fetch with the HTML instead of waiting for style resolution. */}
      <link rel="preload" as="image" href="/hero-factory-2026.webp" fetchPriority="high" />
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
      `}</style>
{/* REPLACED WITH PROFESSIONAL RAIN-DRIVING BANNER */}
      <section id="hero" className="hero-home">
        <div className="hero-home-inner">
        <div className="hero-home-copy">
          <span style={{ backgroundColor: "var(--accent-strong)", padding: "6px 16px", borderRadius: "20px", fontSize: "12px", fontWeight: "bold", textTransform: "uppercase", marginBottom: "22px", display: "inline-block", letterSpacing: "0.04em" }}>{t.heroTag}</span>
          <h1 style={{ fontSize: "var(--h1-hero, clamp(34px, 5vw, 56px))", fontWeight: 800, marginBottom: "22px", lineHeight: 1.12, textShadow: "0 2px 12px rgba(0,0,0,0.35)", maxWidth: "620px" }}>{t.heroTitle}</h1>
          <p style={{ fontSize: "clamp(15px, 1.6vw, 18px)", color: "#dbe4ee", marginBottom: "26px", lineHeight: 1.65, maxWidth: "600px", textShadow: "0 1px 6px rgba(0,0,0,0.3)" }}>{t.heroSubtitle}</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px 26px", justifyContent: "flex-start", marginBottom: "32px", fontSize: "15px", fontWeight: 600, maxWidth: "600px" }}>
            <span>✓ {t.hpMoq}</span>
            <span>✓ {t.hpLead}</span>
            <span>✓ {t.hpCert}</span>
            <span>✓ {t.hpSample}</span>
          </div>
          <div style={{ display: "flex", gap: "16px", justifyContent: "flex-start", flexWrap: "wrap" }}>
            <Link href={l("/contact")} className="btn-primary" style={{ padding: "clamp(13px, 2vw, 18px) clamp(22px, 4vw, 45px)", fontSize: "clamp(15px, 1.6vw, 18px)", textDecoration: "none", backgroundColor: "var(--accent-strong)", color: "white", borderRadius: "8px", fontWeight: "bold", boxShadow: "0 10px 25px rgba(3, 105, 161, 0.4)" }}>{t.heroInquireBtn}</Link>
            <Link href={l("/products")} className="btn-secondary" style={{ padding: "clamp(13px, 2vw, 18px) clamp(22px, 4vw, 45px)", fontSize: "clamp(15px, 1.6vw, 18px)", backgroundColor: "white", color: "#0f172a", textDecoration: "none", borderRadius: "8px", fontWeight: "bold" }}>{t.heroProductsBtn}</Link>
          </div>
          <p style={{ marginTop: "20px", fontSize: "14px", color: "#a8b6c6" }}>
            {t.hpHint} <Link href={l("/products/bw-861-multifunction-wiper-blade")} style={{ color: "#fff", textDecoration: "underline" }}>BW-861</Link>
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", justifyContent: "flex-start", marginTop: "44px", maxWidth: "640px" }}>
            {[t.trustMoa, t.trustLeadTime, t.trustShipping, t.trustCert, t.trustSample].map((item, i) => (
              <span key={i} style={{ backgroundColor: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.25)", padding: "10px 18px", borderRadius: "8px", fontSize: "14px", fontWeight: 600 }}>{item}</span>
            ))}
          </div>
          <p style={{ marginTop: "18px", fontSize: "13px", color: "#e2e8f0" }}>{t.trustSampleNote}</p>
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
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(220px, 100%), 1fr))", gap: "25px", marginBottom: "50px" }}>
            {[
              { v: t.stat1Value, l: t.stat1Label },
              { v: t.stat2Value, l: t.stat2Label },
              { v: t.stat3Value, l: t.stat3Label },
              { v: t.stat4Value, l: t.stat4Label }
            ].map((s, i) => (
              <div key={i} style={{ textAlign: "center", padding: "clamp(22px, 3vw, 35px) 20px", backgroundColor: "#f8fafc", borderRadius: "12px", border: "1px solid #e2e8f0" }}>
                <div style={{ fontSize: "clamp(26px, 3.5vw, 38px)", fontWeight: 800, color: "#0284c7" }}>{s.v}</div>
                <div style={{ color: "#475569", fontSize: "15px", marginTop: "8px" }}>{s.l}</div>
              </div>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(320px, 100%), 1fr))", gap: "30px", alignItems: "stretch" }}>
            <div style={{ backgroundColor: "#0f172a", color: "white", borderRadius: "14px", padding: "40px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <div style={{ fontSize: "clamp(20px, 2.4vw, 26px)", fontWeight: 800, marginBottom: "15px" }}>{t.videoQcTitle}</div>
              <p style={{ color: "#cbd5e1", lineHeight: 1.7, fontSize: "16px", margin: 0 }}>{t.videoQcDesc}</p>
            </div>
            <div style={{ position: "relative", borderRadius: "14px", overflow: "hidden", minHeight: "300px", backgroundColor: "#000" }}>
              {playVideo ? (
                              <iframe
                                src="https://www.youtube.com/embed/ppMeBaDm2hk?autoplay=1"
                                title="Lelion Wiper Factory Tour"
                                style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", border: 0 }}
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                              />
                            ) : (
                              <button
                                type="button"
                                onClick={() => setPlayVideo(true)}
                                aria-label="Play the Lelion factory tour video"
                                style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", padding: 0, border: 0, cursor: "pointer", backgroundColor: "#000", display: "flex", alignItems: "center", justifyContent: "center" }}
                              >
                                <img
                                  src="https://i.ytimg.com/vi/ppMeBaDm2hk/hqdefault.jpg"
                                  alt=""
                                  loading="lazy"
                                  width={480}
                                  height={360}
                                  style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", objectFit: "cover" }}
                                />
                                <span style={{ position: "relative", width: "72px", height: "72px", borderRadius: "50%", backgroundColor: "#dc2626", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 8px 24px rgba(0,0,0,0.4)" }}>
                                  <span style={{ width: 0, height: 0, borderTop: "14px solid transparent", borderBottom: "14px solid transparent", borderLeft: "22px solid #fff", marginLeft: "6px" }} />
                                </span>
                              </button>
                            )}
            </div>
          </div>
        </div>
      </section>
      <section style={{ padding: "clamp(54px, 8vw, 100px) 20px", maxWidth: "1440px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "60px" }}>
          <h2 style={{ fontSize: "clamp(25px, 3.2vw, 36px)", fontWeight: 800, color: "#0f172a" }}>{t.featuredCategories}</h2>
          <div style={{ height: "4px", width: "60px", backgroundColor: "#0284c7", margin: "15px auto" }}></div>
        </div>
        <div className="hg-3 hg-feat">
          {featured.map(p => {
              const pName = p.name;
              const pDesc = p.desc;
              return (
            <div key={p.id} className="feat-card">
               <div className="feat-shot">
                 <Image src={p.image} alt={pName} width={400} height={400} sizes="(max-width: 699px) 92vw, (max-width: 1019px) 45vw, 30vw" style={{ width: "100%", height: "100%", objectFit: "contain" }} loading="lazy" />
               </div>
               <div className="feat-body">
                 <h3 className="feat-name">{pName}</h3>
                 <p className="feat-desc">{pDesc}</p>
                 <div className="feat-pills"><span className="feat-pill">MOQ {p.moq}{t.perOrder}</span><span className="feat-pill feat-pill-lead">{t.leadTimeLabel} {t.leadTimeValue}</span></div>
                 <Link href={l(`/products/${p.id}`)} className="feat-cta">{t.viewProducts}</Link>
               </div>
            </div>
          )})}
        </div>
        <div style={{ textAlign: "center", marginTop: "60px" }}>
           <Link href={l("/products")} style={{ background: "linear-gradient(rgba(15, 23, 42, 0.7), rgba(15, 23, 42, 0.7)), url('/hero-factory-2026.webp') center/cover no-repeat", color: "white", padding: "15px 40px", borderRadius: "8px", textDecoration: "none", fontWeight: "bold" }}>{t.enterProductCenter}</Link>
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
            <p style={{ color: "#94a3b8", fontSize: "15px", lineHeight: 1.65, margin: 0, maxWidth: "640px" }}>
              {wiperLabels.homeSub}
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

      <PackagingSection title={t.packagingTitle} desc={t.packagingDesc} locale={urlLang} />

      {/* Carton reference entry point: one line, so it does not add a block. */}
      <div style={{ textAlign: "center", padding: "0 20px 24px", backgroundColor: "#ffffff" }}>
        <Link href={l("/packing")} style={{ color: "var(--accent-strong)", fontSize: "15px", fontWeight: 600, textDecoration: "underline" }}>
          {t.packingLinkLabel}
        </Link>
      </div>

      <section style={{ padding: "clamp(50px, 7vw, 90px) 20px", backgroundColor: "#f8fafc" }}>
        <div style={{ maxWidth: "1440px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "55px" }}>
            <div style={{ display: "inline-block", backgroundColor: "var(--accent-strong)", color: "white", padding: "8px 20px", borderRadius: "20px", fontSize: "14px", fontWeight: 700, marginBottom: "18px" }}>4.7 / 5 · 101 Reviews</div>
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
                  <Link href={l(`/blog/${post.id}`)} style={{ display: "block", backgroundColor: "#f1f5f9" }}>
                    <Image src={post.image} alt={post.title} width={400} height={225} sizes="(max-width: 640px) 100vw, 400px" style={{ width: "100%", height: "auto", display: "block" }} loading="lazy" />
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
                <button onClick={() => toggleFaq(idx)} style={{ width: "100%", padding: "clamp(14px, 2vw, 20px) clamp(16px, 2.5vw, 30px)", display: "flex", justifyContent: "space-between", alignItems: "center", backgroundColor: "transparent", border: "none", cursor: "pointer", textAlign: "left" }}>
                  <span style={{ fontSize: "clamp(15px, 1.6vw, 18px)", fontWeight: 700, color: openFaq === idx ? "var(--accent-strong)" : "#0f172a" }}>{item.q}</span>
                  <span style={{ fontSize: "24px", color: "#64748b", transform: openFaq === idx ? "rotate(45deg)" : "rotate(0)", transition: "transform 0.3s" }}>+</span>
                </button>
                <div style={{ maxHeight: openFaq === idx ? "300px" : "0", overflow: "hidden", transition: "all 0.3s ease-out", padding: openFaq === idx ? "0 30px 25px 30px" : "0 30px" }}>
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
            <select name="product" aria-label="Product range" value={formData.product} onChange={handleChange} style={{ width: "100%", padding: "14px", border: "1px solid #e2e8f0", borderRadius: "8px", marginBottom: "25px" }}>
              <option value="Universal Wiper Blades">Universal</option><option value="Specific Fit Wiper Blades">Specific Fit</option><option value="Multifunction Wiper Blades">Multifunction</option>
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
