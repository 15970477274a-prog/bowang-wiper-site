"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { translations, Locale } from "../app/translations";
import { CATEGORY_MAP, CATEGORY_LABEL_KEYS } from "../app/data/categories";
import { categoryIntros } from "../app/data/categoryIntros";
import Pager from "./Pager";
import type { ProductListItem } from "../app/data/productList";
import HotProducts from "./HotProducts";

type Props = { locale: Locale; slug: string; products: ProductListItem[]; hotProducts: ProductListItem[] };

// Label on the collapsed series-overview line. The copy itself stays in the
// server-rendered HTML inside <details> so it is still indexable and quotable;
// only the presentation changed (it used to be a 4-line wall of text directly
// under the banner).
const INTRO_LABEL: Record<string, string> = {
  en: "About this series",
  es: "Sobre esta serie",
  ru: "Об этой серии",
  fr: "À propos de cette série",
  de: "Über diese Serie",
  zh: "系列介绍",
};

export default function ProductCategoryClient({ locale, slug, products, hotProducts }: Props) {
  const urlLang = locale;
  const category = CATEGORY_MAP[slug];
  const [currentPage, setCurrentPage] = useState(1);
  // 12 (was 6): doubles the product anchors a single server-rendered page
  // carries. The whole series is additionally reachable from the /all listing
  // linked under the pager below — the pager itself is client-side, so page 2..n
  // products would otherwise have no href anywhere in the HTML.
  const ITEMS_PER_PAGE = 12;

  useEffect(() => {
    localStorage.setItem("lelion_lang", urlLang);
  }, [urlLang]);

  const t = translations[urlLang];
  const getCategoryName = () => {
    const key = CATEGORY_LABEL_KEYS[category];
    return key ? t[key as keyof typeof t] : category;
  };
  const l = (p: string) => "/" + urlLang + p;

  if (!category) {
    return <div style={{padding:"100px",textAlign:"center"}}><h1>{t.categoryNotFound}</h1><Link href={l("/products")} style={{color:"var(--accent-strong)"}}>{t.backToProducts}</Link></div>;
  }
  const filtered = products;
  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));

  // BreadcrumbList Schema
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {"@type":"ListItem","position":1,"name":"Home","item":"https://www.lelionautopart.com/" + urlLang},
      {"@type":"ListItem","position":2,"name":"Products","item":"https://www.lelionautopart.com/" + urlLang + "/products"},
      {"@type":"ListItem","position":3,"name":category + " " + t.wiperBladesWord,"item":"https://www.lelionautopart.com/" + urlLang + "/products/category/" + slug}
    ]
  };

  // CollectionPage Schema
  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": category + " " + t.wiperBladesWord + " - Wholesale | Lelion Autoparts",
    "description": "Browse our wholesale " + category.toLowerCase() + " " + t.wiperBladesWord.toLowerCase() + ". OEM/ODM manufacturer with factory-direct pricing, ISO certified, global shipping.",
    "url": "https://www.lelionautopart.com/" + urlLang + "/products/category/" + slug,
    "inLanguage": urlLang,
    "isPartOf": {"@type":"WebSite","name":"Lelion Autoparts"}
  };

  return (
    <main>
<style>{`
        .lc-card {
          display: flex;
          flex-direction: column;
          background: #ffffff;
          border: 1px solid #e8eef6;
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);
          transition: transform .24s ease, box-shadow .24s ease, border-color .24s ease;
        }
        .lc-card:hover {
          transform: translateY(-5px);
          border-color: #cfe3f5;
          box-shadow: 0 20px 38px -18px rgba(15, 23, 42, 0.28);
        }
        .lc-shot {
          aspect-ratio: 1 / 1;
          background: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
        }
        .lc-tag {
          position: absolute;
          top: 14px;
          left: 14px;
          background: #ecfdf5;
          color: #047857;
          font-size: 11px;
          font-weight: 700;
          padding: 5px 12px;
          border-radius: 6px;
          z-index: 10;
        }
        .lc-body {
          display: flex;
          flex-direction: column;
          flex: 1;
          padding: 20px 22px 22px;
          border-top: 1px solid #f2f6fb;
        }
        .lc-name {
          font-size: 16.5px;
          font-weight: 700;
          line-height: 1.45;
          color: #0f172a;
          margin: 0 0 12px;
          min-height: 2.9em;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .lc-pills {
          display: flex;
          gap: 7px;
          flex-wrap: wrap;
          margin: 0 0 16px;
        }
        .lc-pill {
          font-size: 11.5px;
          font-weight: 600;
          color: #0f172a;
          background: #f1f5f9;
          border-radius: 999px;
          padding: 5px 11px;
          white-space: nowrap;
        }
        .lc-pill-lead { color: #0369a1; background: #e0f2fe; }
        .lc-specs {
          list-style: none;
          padding: 0;
          margin: 0 0 18px;
        }
        .lc-specs li {
          font-size: 13px;
          color: #475569;
          margin-bottom: 8px;
          display: flex;
          align-items: center;
        }
        .lc-btns {
          display: flex;
          gap: 10px;
          margin-top: auto;
        }
        .lc-btn-primary {
          flex: 1;
          text-align: center;
          background: #0284c7;
          color: #ffffff;
          padding: 11px;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 700;
          text-decoration: none;
          transition: background .2s ease;
        }
        .lc-btn-primary:hover { background: #0369a1; }
        .lc-btn-ghost {
          flex: 1;
          text-align: center;
          border: 1.5px solid #cbd9e8;
          color: #0369a1;
          padding: 11px;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 700;
          text-decoration: none;
          transition: background .2s ease, color .2s ease, border-color .2s ease;
        }
        .lc-btn-ghost:hover { background: #0284c7; border-color: #0284c7; color: #ffffff; }
        .category-intro { max-width: 980px; margin: 0 auto 4px; padding: 0 20px; }
        .category-intro summary {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          cursor: pointer;
          list-style: none;
          padding: 7px 0 7px;
          font-size: 13px;
          font-weight: 600;
          line-height: 1.2;
          color: #94a3b8;
          transition: color .2s ease;
        }
        .category-intro summary::-webkit-details-marker { display: none; }
        .category-intro summary::before {
          content: "";
          width: 6px;
          height: 6px;
          border-right: 1.5px solid currentColor;
          border-bottom: 1.5px solid currentColor;
          transform: rotate(-45deg);
          transition: transform .2s ease;
        }
        .category-intro[open] summary::before { transform: rotate(45deg); }
        .category-intro summary:hover { color: #64748b; }
        .category-intro p {
          font-size: 14.5px;
          line-height: 1.75;
          color: #64748b;
          margin: 2px 0 10px;
        }
      `}</style>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(breadcrumbSchema)}} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(collectionSchema)}} />


      <section className="banner-photo">
        <h1 className="banner-title">{getCategoryName()}</h1>
        <p className="banner-subtitle">{t.categoryBannerSub}</p>
      </section>

      <section className="category-intro">
        <details>
          <summary>{INTRO_LABEL[urlLang] || INTRO_LABEL.en}</summary>
          <p>{categoryIntros[slug]?.[urlLang] || categoryIntros[slug]?.en || ""}</p>
        </details>
      </section>

      <section className="section">
        <div className="container">
          <div className="pl-layout">
            {/* Sidebar */}
            <aside className="sidebar pl-aside">
              <h2 className="sidebar-title">{t.seriesFilter}</h2>
              {/* <ul> may only contain <li>; the anchor fills the row (.sidebar-link). */}
              <ul className="sidebar-list pl-aside-list">
                <li className="sidebar-item"><Link href={l("/products")} className="sidebar-link" style={{textDecoration:"none",color:"inherit"}}>{t.allWipers}</Link></li>
                {Object.entries(CATEGORY_MAP).map(([s, c]) => {
                  const key = CATEGORY_LABEL_KEYS[c];
                  const label = key ? t[key as keyof typeof t] : c;
                  return (
                    <li key={s} className={"sidebar-item" + (s === slug ? " active" : "")}>
                      <Link href={l("/products/category/" + s)} className="sidebar-link" style={{textDecoration:"none",color:"inherit"}}>{label}</Link>
                    </li>
                  );
                })}
              </ul>

              <HotProducts items={hotProducts} title={t.hotProducts} localePrefix={"/" + urlLang} />
            </aside>

            {/* Product Grid */}
            <div className="pl-gridcol">
              {filtered.length === 0 ? (
                <p style={{color:"#64748b",textAlign:"center",padding:"40px"}}>{t.categoryNotFoundDesc || "No products found in this category."}</p>
              ) : (
                <>
                  <div className="pl-grid">
                    {(filtered.length <= ITEMS_PER_PAGE ? filtered : filtered.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE)).map(product => (
                      <div key={product.id} className="lc-card">
                        <Link href={l("/products/" + product.id)} className="lc-shot">
                          <span className="lc-tag">{product.tag}</span>
                          <Image src={product.image} alt={product.name} fill sizes="(max-width: 768px) 100vw, 33vw" style={{ objectFit: "contain" }} loading="lazy" />
                        </Link>
                        <div className="lc-body">
                          <h3 className="lc-name">
                            <Link href={l("/products/" + product.id)} style={{color:"#0f172a",textDecoration:"none"}}>{product.name}</Link>
                          </h3>
                          <div className="lc-pills">
                            <span className="lc-pill">MOQ {product.moq}{t.perOrder}</span>
                            <span className="lc-pill lc-pill-lead">{t.leadTimeLabel} {t.leadTimeValue}</span>
                          </div>
                          <ul className="lc-specs">
                            {product.specs.slice(0, 3).map((s, i) => (
                              <li key={i}>
                                <span style={{color:"#10b981",marginRight:"10px"}}>✓</span> {s}
                              </li>
                            ))}
                          </ul>
                          <div className="lc-btns">
                            <Link href={l("/contact")} className="lc-btn-primary">{t.inquiry}</Link>
                            <Link href={l("/products/" + product.id)} className="lc-btn-ghost">{t.details}</Link>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Pagination - shared windowed pager (components/Pager.tsx) */}
                  <Pager
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={setCurrentPage}
                    prevLabel={t.prev}
                    nextLabel={t.next}
                  />

                  {/* Crawlable path to every product in this series. The pager above is
                      client-side (buttons, no href), so without this link the products on
                      later pages are unreachable by crawlers, not just hard to find. */}
                  {filtered.length > 0 && (
                    <p style={{textAlign:"center",marginTop:"30px"}}>
                      <Link href={l("/products/category/" + slug + "/all")}
                        style={{display:"inline-block",padding:"12px 26px",border:"1px solid #0284c7",
                          borderRadius:"8px",color:"var(--accent-strong)",fontWeight:600,
                          fontSize:"15px",textDecoration:"none",backgroundColor:"#ffffff"}}>
                        {t.viewAllInSeries} ({filtered.length}) →
                      </Link>
                    </p>
                  )}
                </>
              )}
            </div>
          </div>

          {/* All Series Navigation - identical on every category page and in every language.
              Items are generated from the shared CATEGORY_MAP source, never hand-written. */}
          <div style={{marginTop:"70px",paddingTop:"45px",borderTop:"1px solid #e2e8f0"}}>
            <h2 style={{fontSize:"26px",fontWeight:800,color:"#0f172a",textAlign:"center",marginBottom:"30px"}}>{t.allSeriesTitle}</h2>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(min(200px, 100%), 1fr))",gap:"14px"}}>
              {Object.entries(CATEGORY_MAP).map(([s, c]) => {
                const key = CATEGORY_LABEL_KEYS[c];
                const label = key ? t[key as keyof typeof t] : c;
                const isCurrent = s === slug;
                return (
                  <Link key={s} href={l("/products/category/" + s)} aria-current={isCurrent ? "page" : undefined}
                    style={{display:"block",textAlign:"center",textDecoration:"none",padding:"14px 16px",borderRadius:"10px",
                      fontSize:"14.5px",fontWeight:isCurrent?700:600,color:isCurrent?"var(--accent-strong)":"#0f172a",
                      backgroundColor:isCurrent?"#f0f9ff":"#ffffff",
                      border:"1px solid " + (isCurrent?"#0284c7":"#e2e8f0"),
                      boxShadow:isCurrent?"0 0 0 1px #0284c7":"none"
                    }}>{label}</Link>
                );
              })}
            </div>
            <p style={{textAlign:"center",marginTop:"34px"}}>
              <Link href={l("/products/all")} style={{color:"var(--accent-strong)",fontWeight:600,textDecoration:"none",fontSize:"15px"}}>{t.fullCatalogTitle} →</Link>
            </p>
          </div>
        </div>
      </section>

      <section style={{ padding: "60px 20px", backgroundColor: "#f8fafc", textAlign: "center" }}>
        <div style={{ maxWidth: "600px", margin: "0 auto" }}>
          <h2 style={{ fontSize: "28px", fontWeight: 800, color: "#0f172a", marginBottom: "16px" }}>{t.needCustomSolution}</h2>
          <p style={{ fontSize: "16px", color: "#64748b", lineHeight: "1.7", marginBottom: "30px", maxWidth: "480px", marginLeft: "auto", marginRight: "auto" }}>{t.needCustomSolutionDesc}</p>
          <Link href={l("/contact")} style={{ display: "inline-block", backgroundColor: "var(--accent-strong)", color: "#ffffff", padding: "14px 36px", borderRadius: "8px", fontSize: "16px", fontWeight: 600, textDecoration: "none" }}>{t.contactOurTeam}</Link>
        </div>
      </section>
    </main>
  );
}
