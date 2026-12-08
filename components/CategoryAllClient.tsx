"use client";

import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { translations, Locale } from "../app/translations";
import { CATEGORY_MAP, CATEGORY_LABEL_KEYS } from "../app/data/categories";
import type { ProductListItem } from "../app/data/productList";

type Props = { locale: Locale; slug: string; products: ProductListItem[] };

export default function CategoryAllClient({ locale, slug, products }: Props) {
  const urlLang = locale;
  const category = CATEGORY_MAP[slug];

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

  // Every product of this series, rendered as real links so the whole series is reachable.
  const items = products;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {"@type":"ListItem","position":1,"name":"Home","item":"https://www.lelionautopart.com/" + urlLang},
      {"@type":"ListItem","position":2,"name":"Products","item":"https://www.lelionautopart.com/" + urlLang + "/products"},
      {"@type":"ListItem","position":3,"name":getCategoryName(),"item":"https://www.lelionautopart.com/" + urlLang + "/products/category/" + slug},
      {"@type":"ListItem","position":4,"name":getCategoryName() + " " + t.viewAllInSeries,"item":"https://www.lelionautopart.com/" + urlLang + "/products/category/" + slug + "/all"}
    ]
  };

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": getCategoryName() + " - " + t.fullCatalogTitle + " | Lelion Autoparts",
    "description": t.categoryBannerSub,
    "url": "https://www.lelionautopart.com/" + urlLang + "/products/category/" + slug + "/all",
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
      `}</style>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(breadcrumbSchema)}} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(collectionSchema)}} />

      <section className="banner-photo">
        <h1 className="banner-title">{getCategoryName()}</h1>
        <p className="banner-subtitle">{t.categoryBannerSub}</p>
      </section>

      <section className="section">
        <div className="container">
          <div style={{display:"flex",gap:"40px",flexWrap:"wrap"}}>
            <aside className="sidebar">
              <h2 className="sidebar-title">{t.seriesFilter}</h2>
              {/* <ul> may only contain <li>; the anchor fills the row (.sidebar-link). */}
              <ul className="sidebar-list">
                <li className="sidebar-item"><Link href={l("/products")} className="sidebar-link" style={{textDecoration:"none",color:"inherit"}}>{t.allWipers}</Link></li>
                {Object.entries(CATEGORY_MAP).map(([s, c]) => {
                  const key = CATEGORY_LABEL_KEYS[c];
                  const label = key ? t[key as keyof typeof t] : c;
                  return (
                    <li key={s} className={"sidebar-item" + (s === slug ? " active" : "")}>
                      <Link href={l("/products/category/" + s + "/all")} className="sidebar-link" style={{textDecoration:"none",color:"inherit"}}>{label}</Link>
                    </li>
                  );
                })}
              </ul>
            </aside>

            <div style={{flex:"1 1 800px"}}>
              <p style={{marginBottom:"25px"}}>
                <Link href={l("/products/category/" + slug)} style={{color:"var(--accent-strong)",fontWeight:600,textDecoration:"none",fontSize:"14px"}}>{t.backToProducts}</Link>
              </p>

              {items.length === 0 ? (
                <p style={{color:"#64748b",textAlign:"center",padding:"40px"}}>{t.categoryNotFoundDesc || "No products found in this category."}</p>
              ) : (
                <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(min(260px, 100%), 1fr))",gap:"28px"}}>
                  {items.map(product => (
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
                          <span className="lc-pill">MOQ {product.moq}</span>
                          <span className="lc-pill lc-pill-lead">{t.leadTimeLabel} {t.leadTimeValue}</span>
                        </div>
                        <div className="lc-btns">
                          <Link href={l("/contact")} className="lc-btn-primary">{t.inquiry}</Link>
                          <Link href={l("/products/" + product.id)} className="lc-btn-ghost">{t.details}</Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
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
