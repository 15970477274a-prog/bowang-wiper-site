"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { translations, Locale } from "../app/translations";
import { CATEGORY_MAP, CATEGORY_LABEL_KEYS } from "../app/data/categories";
import Pager from "./Pager";
import type { ProductListItem } from "../app/data/productList";

/**
 * Sidebar "Hot Products" strip. Stored as ids rather than copied records so the
 * block always reflects the real catalogue: names are already localised by the
 * server and the images are the actual product photos.
 *
 * BW-802 ships in blue/yellow/purple; the blue one is featured here.
 */
const HOT_PRODUCT_IDS = [
  "bw-802-blue-colored-wiper-blade-bw-802-blue",
  "bw-808-bw-808-golden-hybrid-wiper-blade",
  "bw-861-color-wiper-blade-pink",
  "bw-410-bw-410-metal-frame-wiper-blade",
  "bw-026-toyota-vitz-yaris-front-wiper-arm-8521152520",
  "bw-904-267",
];

type Props = { locale: Locale; products: ProductListItem[] };

export default function ProductsClient({ locale, products }: Props) {
  const urlLang = locale;
  const [activeCategory, setActiveCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  // 12 (was 6): doubles the anchors per page. /products/all (linked below and in
  // the sitemap) carries the other 331 products as real hrefs.
  const ITEMS_PER_PAGE = 12;

  useEffect(() => {
    localStorage.setItem("lelion_lang", urlLang);
  }, [urlLang]);

  const t = translations[urlLang];
  const l = (p: string) => "/" + urlLang + p;

  const filteredProducts = activeCategory === "All" 
    ? products 
    : products.filter(p => p.category === activeCategory);
  
  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / ITEMS_PER_PAGE));
  // Resolve the featured ids against the localised list the server sent.
  const hotProducts = HOT_PRODUCT_IDS
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is ProductListItem => Boolean(p));

  const paginatedProducts = filteredProducts.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);
  
  // Reset to page 1 when category changes
  useEffect(() => {
    setCurrentPage(1);
  }, [activeCategory]);

  // BreadcrumbList schema for AEO
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.lelionautopart.com/" + urlLang },
      { "@type": "ListItem", "position": 2, "name": "Products", "item": "https://www.lelionautopart.com/" + urlLang + "/products" }
    ]
  };

  return (
    <main>
      
      {/* BreadcrumbList JSON-LD for AEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* LCP: the banner background is a CSS url() inside a class, which the
          preload scanner cannot discover from the markup alone. Declaring it
          here lets the fetch start with the HTML. Same file as the home hero,
          so a visitor arriving from the home page already has it cached. */}
      <link rel="preload" as="image" href="/hero-factory-2026.webp" fetchPriority="high" />

      {/* Banner */}
      <section className="banner-photo">
        <h1 className="banner-title">{t.productsBannerTitle}</h1>
        <p className="banner-subtitle">{t.productsBannerSub}</p>
        <p className="banner-cta">
          <Link href={l("/products/all")} style={{ display: "inline-block", backgroundColor: "var(--accent-strong)", color: "#ffffff", padding: "12px 28px", borderRadius: "8px", fontSize: "15px", fontWeight: 600, textDecoration: "none" }}>{t.viewFullCatalog}</Link>
        </p>
      </section>

      {/* Main Content */}
      <section style={{ padding: "80px 20px", maxWidth: "1250px", margin: "0 auto" }}>
        <div className="pl-layout">
          
          {/* Categories Sidebar */}
          <aside className="pl-aside">
            <h2 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "25px", color: "#0f172a" }}>{t.seriesFilter}</h2>
            {/* <ul> may only contain <li>, so the row is the <li> and the anchor fills it
                (.sidebar-link). The link text previously lived in <li> inside <a>, which is
                invalid nesting and left each row sized to its own label. */}
            <ul className="sidebar-list pl-aside-list">
                <li className="sidebar-item active"><Link href={l("/products")} className="sidebar-link" style={{textDecoration:"none",color:"inherit"}}>{t.allWipers}</Link></li>
                {Object.entries(CATEGORY_MAP).map(([slug, catName]) => {
                  const key = CATEGORY_LABEL_KEYS[catName];
                  const label = key ? t[key as keyof typeof t] : catName;
                  return (
                    <li key={slug} className="sidebar-item">
                      <Link href={l("/products/category/" + slug)} className="sidebar-link" style={{textDecoration:"none",color:"inherit"}}>{label}</Link>
                    </li>
                  );
                })}
              </ul>

            {/* Hot Products — fills the empty space under the series filter. Only
                products that exist in the catalogue are rendered, so a missing id
                degrades to a shorter list instead of a broken card. */}
            {hotProducts.length > 0 ? (
              <div className="pl-hot">
                <h3 className="pl-hot-title">{t.hotProducts}</h3>
                <ul className="pl-hot-list">
                  {hotProducts.map((hp) => {
                    // specs[0] is "Product Model: BW-802-Blue" — surface the model so
                    // the SKU the buyer is looking for is visible, since three of these
                    // six product names do not contain it.
                    const model = (hp.specs || [])
                      .map((s) => s.match(/Product Model:\s*(.+)$/i))
                      .find(Boolean)?.[1];
                    return (
                      <li key={hp.id} className="pl-hot-item">
                        <Link href={l(`/products/${hp.id}`)} className="pl-hot-link">
                          <span className="pl-hot-thumb">
                            <Image src={hp.image} alt={hp.name} fill sizes="64px" style={{ objectFit: "contain" }} />
                          </span>
                          <span className="pl-hot-text">
                            <span className="pl-hot-name">{hp.name}</span>
                            <span className="pl-hot-meta">
                              {model ? <span className="pl-hot-model">{model}</span> : null}
                              <span className="pl-hot-cat">{hp.category}</span>
                            </span>
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ) : null}
          </aside>

          {/* Product Grid - Fixed Image Display */}
          <div className="pl-gridcol">
             <div className="pl-grid">
              {paginatedProducts.length === 0 ? (
                  <p style={{textAlign:"center",padding:"60px 20px",color:"#64748b",fontSize:"16px",width:"100%"}}>No products found in this category.</p>
                ) : paginatedProducts.map(p => (
                <div key={p.id} style={{
                  backgroundColor: "white", borderRadius: "16px", overflow: "hidden", border: "1px solid #f1f5f9",
                  display: "flex", flexDirection: "column", transition: "transform 0.3s ease"
                }}>
                  <Link href={l(`/products/${p.id}`)} style={{ 
                    height: "300px", 
                    backgroundColor: "#f8fafc", 
                    display: "flex", 
                    alignItems: "center", 
                    justifyContent: "center", 
                    position: "relative",
                    padding: "20px"
                  }}>
                     <span style={{ position: "absolute", top: "20px", left: "20px", backgroundColor: "#ecfdf5", color: "#047857", fontSize: "11px", fontWeight: "bold", padding: "5px 12px", borderRadius: "6px", zIndex: 10 }}>{p.tag}</span>
                     <Image src={p.image} alt={p.name} fill sizes="(max-width: 768px) 100vw, 33vw" style={{ objectFit: "contain" }} loading="lazy" />
                  </Link>
                  <div style={{ padding: "25px", flexGrow: 1, display: "flex", flexDirection: "column" }}>
                    <h3 style={{ fontSize: "19px", fontWeight: 800, marginBottom: "10px" }}>
                      <Link href={l(`/products/${p.id}`)} style={{ color: "#0f172a", textDecoration: "none" }}>{p.name}</Link>
                    </h3>
                    <div style={{ marginBottom: "20px" }}>
                      <span style={{ fontSize: "13px", color: "#64748b", fontWeight: 600 }}>MOQ: {p.moq}{t.perOrder}</span><span style={{ fontSize: "13px", color: "#64748b", fontWeight: 600 }}>{t.leadTimeLabel}: {t.leadTimeValue}</span>
                    </div>
                    <ul style={{ padding: 0, margin: "0 0 25px 0", listStyle: "none" }}>
                      {p.specs.slice(0, 3).map((s, i) => (
                        <li key={i} style={{ fontSize: "13.5px", color: "#475569", marginBottom: "8px", display: "flex", alignItems: "center" }}>
                          <span style={{ color: "#10b981", marginRight: "10px" }}>✓</span> {s}
                        </li>
                      ))}
                    </ul>
                    <div style={{ display: "flex", gap: "12px", marginTop: "auto" }}>
                      <Link href={l("/contact")} style={{ flex: 1, textAlign: "center", backgroundColor: "var(--accent-strong)", color: "white", padding: "12px", borderRadius: "8px", fontSize: "14px", fontWeight: "bold", textDecoration: "none" }}>{t.inquiry}</Link>
                      <Link href={l(`/products/${p.id}`)} style={{ flex: 1, textAlign: "center", border: "1.5px solid #0f172a", color: "#0f172a", padding: "12px", borderRadius: "8px", fontSize: "14px", fontWeight: "bold", textDecoration: "none" }}>{t.details}</Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Pagination - shared windowed pager (components/Pager.tsx) */}
            {totalPages > 1 && (
              <Pager
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
                prevLabel={t.prev}
                nextLabel={t.next}
              />
            )}

            {/* Crawlable path into the rest of the catalogue: the pager is client-side,
                so page 2..n products have no href in the HTML at all. */}
            {filteredProducts.length > ITEMS_PER_PAGE && (
              <p style={{ textAlign: "center", marginTop: "30px" }}>
                <Link href={l("/products/all")}
                  style={{ display: "inline-block", padding: "12px 26px", border: "1px solid #0284c7", borderRadius: "8px", color: "var(--accent-strong)", fontWeight: 600, fontSize: "15px", textDecoration: "none", backgroundColor: "#ffffff" }}>
                  {t.viewFullCatalog} ({filteredProducts.length}) →
                </Link>
              </p>
            )}
          </div>

        </div>
      </section>

      {/* Footer */}
</main>
  );
}


