"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import { useLanguage } from "../../../../components/LanguageContext";
import { translations } from "../../../translations";
import { allProducts } from "../../../data/products";
import { WIPER_SIZE_LABELS } from "../../../data/wiperSizeLabels";
import { blogPosts } from "../../../data/blog";
import { getBlogTranslation } from "../../../data/blogTranslations";
import { BLOG_CATEGORY_LABELS } from "../../../data/blogCategoryLabels";
import { getProductTranslation } from "../../../data/productTranslations";
import { productUniqueContent } from "../../../data/productUniqueContent";
import { handLocalized } from "../../../data/handLocalized";
import { applicationLabels } from "../../../data/applicationLabels";
import { CATEGORY_LABEL_KEYS } from "../../../data/categories";
import { buildDescription } from "../../../../lib/seo";
import { PRODUCT_TAG_LABELS } from "../../../data/productTagLabels";
import { productPageCopy, hsCodeForCategory, drivingSteerFor, FITMENT_BRANDS, SIZE_OPTIONS, COMPANY_METRICS } from "../../../data/productPageCopy";

// Wholesale-status claim ("Factory Direct / In Stock / Ready to Ship") is only
// shown for the flagship product the owner asked to keep it on. Every other
// product page omits the two lines; the MOQ block below them stays on all
// products because it is verifiable data, not a marketing claim.
const WHOLESALE_STATUS_PRODUCT_IDS = new Set<string>([
  "bw-026-toyota-vitz-yaris-front-wiper-arm-8521152520",
]);

export default function ProductDetail() {
  const params = useParams();
  const id = params.id as string;
  const { lang } = useLanguage();
  const [selectedImg, setSelectedImg] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [showFaq, setShowFaq] = useState<number | null>(null);

  const product = allProducts.find(p => p.id === id);
  const showWholesaleStatus = WHOLESALE_STATUS_PRODUCT_IDS.has(id);
  const t = translations[lang];
  const l = (p: string) => "/" + lang + p;
  const wiperLabels = WIPER_SIZE_LABELS[lang] || WIPER_SIZE_LABELS.en;
  const productTrans = getProductTranslation(id, lang);
  // Per-SEO 2026-11 every product renders unique, data-derived copy from this map.
  // CAVEAT: that map is written in English only. Rendering it on a /zh, /es, /ru,
  // /de or /fr page printed whole English paragraphs inside a localized document
  // (measured: 37-59% of the visible body words), so it is now applied to the
  // English page alone. Other locales read their own translation below.
  const unique = lang === "en" ? productUniqueContent[id || ""] : undefined;
  // The nine hand-written products predate the migration pipeline and carry no
  // longDesc / technicalDetails in productTranslations.ts, so their localized
  // long copy and spec table live in their own table.
  const handLoc = handLocalized[id || ""]?.[lang];
  const productName = productTrans?.name || product?.name || "";
  const productDesc = unique?.desc || productTrans?.desc || product?.desc || "";
  // MOQ is derived from product.moq, never read from technicalDetails: the two
  // used to disagree (300 PCS in the table, 500 in the headline). The row is
  // re-inserted at its original place — before HS Code when present, otherwise
  // at index 5, which is where every migrated product carried it.
  const productTechnicalDetails = (() => {
    const source =
      productTrans?.technicalDetails || handLoc?.technicalDetails || product?.technicalDetails || {};
    const entries = Object.entries(source).filter(([key]) => key !== "MOQ");
    if (!product) return Object.fromEntries(entries);
    const hsIndex = entries.findIndex(([key]) => key === "HS Code");
    const insertAt = hsIndex >= 0 ? hsIndex : Math.min(5, entries.length);
    entries.splice(insertAt, 0, ["MOQ", product.moq]);
    return Object.fromEntries(entries);
  })();
  const productLongDesc =
    unique?.longDesc || productTrans?.longDesc || handLoc?.longDesc || product?.longDesc || "";
  const productSpecs = unique?.specs || productTrans?.specs || product?.specs || [];
  const productFeatures = unique?.features || productTrans?.features || product?.features || [];
  const images = (product?.gallery && product.gallery.length > 0) ? [product.image, ...product.gallery] : [product?.image || ""];

  // Trade-info rows, evidence links and anchor-nav copy (six languages).
  const pc = productPageCopy[lang];
  const hsCode = hsCodeForCategory(product?.category || "");
  const driveSteer = drivingSteerFor(id, productName);
  const driveSteerText =
    driveSteer === "both" ? pc.drivingSteerBoth :
    driveSteer === "rhd" ? pc.drivingSteerRhd :
    driveSteer === "lhd" ? pc.drivingSteerLhd : pc.drivingSteerUniversal;
  const hasHsCode = Object.keys(productTechnicalDetails).includes(pc.hsCodeLabel);
  const extraSpecRows: [string, string][] = [
    ...(hasHsCode ? [] : [[pc.hsCodeLabel, hsCode]] as [string, string][]),
    [pc.tradeTermsLabel, pc.tradeTermsValue],
    [pc.packagingLabel, pc.packagingValue],
    [pc.drivingSteerLabel, driveSteerText],
  ];

  // The anchor nav renders above "Technical Specifications" on every product
  // (site-wide). isPilotProduct now gates only the SKU-specific blocks — the
  // 23-adapter fitment claim and the 12-30 inch size range — which carry data
  // that belongs to BW-861 alone and must not be cloned onto other SKUs.
  const isPilotProduct = id === "bw-861-multifunction-wiper-blade";
  const anchorLinks = [
    ["overview", pc.anchorOverview],
    ["specs", pc.anchorSpecs],
    ["quality", pc.anchorQuality],
    ["packaging", pc.anchorPackaging],
    ["faq", pc.anchorFaq],
    ["inquiry", pc.anchorInquiry],
  ].map(([href, label], idx) => (
    <a key={href} href={"#" + href} className="anchor-pill">
      <span className="anchor-num">{idx + 1}</span>
      {label}
    </a>
  ));
  const productExtrasStyles = `
    .size-chip { display:inline-flex; align-items:center; padding:7px 13px; border-radius:8px; border:1px solid #d6e4f0; background:#fff; color:#1e3a5f; font-size:14px; font-weight:700; line-height:1; cursor:default; transition:all .15s ease; }
    .size-chip:hover { border-color:#0369a1; color:#0369a1; background:#f0f9ff; }
    .fit-chip { display:inline-flex; align-items:center; padding:5px 12px; border-radius:6px; background:#eef4fb; color:#2c3e50; font-size:13px; font-weight:600; line-height:1.3; }
    .cert-badge { display:inline-flex; align-items:center; justify-content:center; width:44px; height:44px; border-radius:10px; background:#0369a1; color:#fff; font-size:15px; font-weight:800; letter-spacing:.5px; margin-bottom:14px; }
    .metrics-grid { display:grid; grid-template-columns:repeat(4, minmax(0,1fr)); gap:16px; max-width:1100px; margin:0 auto; }
    @media (max-width: 900px) { .metrics-grid { grid-template-columns:repeat(2, minmax(0,1fr)); } }
    @media (max-width: 520px) { .metrics-grid { grid-template-columns:1fr; } }
  `;
  const anchorStyles = `
    .anchor-bar { display:flex; flex-wrap:wrap; gap:12px; justify-content:center; }
    .anchor-pill { display:inline-flex; align-items:center; gap:10px; padding:13px 24px; border-radius:12px; border:1px solid #d6e4f0; background:linear-gradient(180deg,#ffffff,#f1f6fb); color:#1e3a5f; font-size:15px; font-weight:700; line-height:1; text-decoration:none; box-shadow:0 2px 6px -2px rgba(15,23,42,.12); transition:all .18s ease; }
    .anchor-num { display:inline-flex; align-items:center; justify-content:center; width:24px; height:24px; border-radius:8px; background:#0369a1; color:#fff; font-size:13px; font-weight:800; transition:all .18s ease; }
    .anchor-pill:hover { background:linear-gradient(180deg,#0284c7,#0369a1); border-color:#0369a1; color:#fff; transform:translateY(-2px); box-shadow:0 14px 26px -12px rgba(2,132,199,.6); }
    .anchor-pill:hover .anchor-num { background:rgba(255,255,255,.28); color:#fff; }
  `;


  // Product-specific FAQ — the question text carries this product's own model,
  // vehicle and OE reference so it differs from page to page (good for GEO/AI).
  // Per-product FAQ comes from the content map (each answer quotes this product's
  // own model/vehicle/OE). Shared translation FAQ is a fallback for unmapped ids.
  const uniqueFaq = unique?.faq || [];
  const faqItems = uniqueFaq.length ? uniqueFaq : [
    { q: t.faqQ1, a: t.faqA1 }, { q: t.faqQ2, a: t.faqA2 }, { q: t.faqQ3, a: t.faqA3 },
    { q: t.faqQ4, a: t.faqA4 }, { q: t.faqQ5, a: t.faqA5 }, { q: t.faqQ6, a: t.faqA6 }
  ];
  const reviews = [
    { text: "Great product and service, will work with Ken once again.", name: "W****l", meta: "United States · 25 Aug 2026", date: "2026-08-25" },
    { text: "Great products, great prices—their staff are very professional.", name: "T****a", meta: "United States · 02 Aug 2026", date: "2026-08-02" },
    { text: "Excelente servicio, tal cual lo que pedimos de principio a fin.", name: "V****z", meta: "United States · 04 Aug 2026", date: "2026-08-04" }
  ];


  if (!product) {
    return (
      <main>
        <div style={{ padding: "100px 20px", textAlign: "center" }}>
          <h1>{t.productNotFoundTitle}</h1>
          <Link href={l("/products")} style={{ color: "var(--accent-strong)" }}>{t.backToProducts}</Link>
        </div>
      </main>
    );
  }

  const categoryKey = CATEGORY_LABEL_KEYS[product.category];
  const categoryLabel = categoryKey ? String(t[categoryKey as keyof typeof t]) : product.category;
  // The related-products heading used to append `wiperBladesWord` to every
  // category, producing "Wiper Arm Wiper Blades" / "Rear Wiper Wiper Blades".
  // Categories whose localized name already carries the "wiper/arm/parts"
  // concept must not get the extra word. Keyed off the stable English category
  // name so it works for all six locales.
  const CAT_NO_BLADE_SUFFIX = new Set([
    "Wiper Arm", "Wiper Parts", "Rear Wiper", "Rear Wiper Combo",
    "Bus Truck Wiper", "Snow Wiper", "Electric Spray Wiper",
  ]);
  const relatedCatName = CAT_NO_BLADE_SUFFIX.has(product.category)
    ? categoryLabel
    : `${categoryLabel} ${t.wiperBladesWord}`;
  const relatedProducts = allProducts.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
  // The carton table covers wiper blades only. An arm or a rubber strip has no row
  // in it, so the link would be noise there; bus/truck blades are blades but sit
  // above the table's range, so they point at their own section instead.
  // Matching on the exact category name on purpose: "Rear Wiper" is a prefix of
  // "Rear Wiper Combo", so a substring test would silently mix the two.
  const CARTON_HIDDEN_CATEGORIES = ["Wiper Arm", "Wiper Parts"];
  const isBusTruckBlade = product.category === "Bus Truck Wiper";
  const showCartonLink = !CARTON_HIDDEN_CATEGORIES.includes(product.category);
  const modelNo = product.id.split("-").slice(0, 2).join("-").toUpperCase();
const categorySlug = product.category.toLowerCase().replace(/ /g, "-");
const productKeywords = (product.keywords || []).join(" ").toLowerCase();
const relatedBlog = blogPosts
  .slice()
  .sort((a, b) => {
    const aScore = a.tags.filter((tag) => productKeywords.includes(tag.toLowerCase())).length;
    const bScore = b.tags.filter((tag) => productKeywords.includes(tag.toLowerCase())).length;
    return bScore - aScore;
  })
  .slice(0, 2);
  // ---------------------------------------------------------------------------
  // Product structured data (2026-10 fix)
  //
  // Every product page now declares a Product node. It deliberately carries NO
  // `offers` node: this catalogue is inquiry-only and publishes no price
  // anywhere, and an Offer without `price` only raises "Missing field 'price'"
  // in Search Console. The entity signals below (name / image / description /
  // brand / sku / mpn / category) are honest and complete as they stand.
  //
  // `aggregateRating` / `review` are likewise not declared. The 4.7/5 block on
  // the page is an Alibaba-sourced aggregate, not first-party on-site reviews,
  // and Google requires rating markup to reflect reviews published on the page.
  //
  // OFFERS: omitting them is the ratified policy (owner decision, 2026-10-15) —
  // no `price` and no `offers` block is published for this inquiry-only catalogue.
  // If that policy ever changes, add the block here, e.g.
  //   "offers": { "@type": "Offer", "url": SITE_URL + "/" + lang + "/contact",
  //               "availability": "https://schema.org/InStock" }
  // ---------------------------------------------------------------------------
  const SITE_URL = "https://www.lelionautopart.com";
  const absoluteImage = (src: string) =>
    /^https?:\/\//i.test(src) ? src : SITE_URL + src;
  const productImageUrls = images.filter(Boolean).map(absoluteImage);
  const productSpecsForSchema = [
    ...Object.entries(productTechnicalDetails).map(([key, value]) => ({
      "@type": "PropertyValue",
      "name": key,
      "value": String(value)
    })),
    ...extraSpecRows.map(([key, value]) => ({
      "@type": "PropertyValue",
      "name": key,
      "value": String(value)
    }))
  ];

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": productName,
    "description": buildDescription(productDesc, productName),
    "image": productImageUrls,
    "sku": product.id,
    "mpn": modelNo,
    "category": categoryLabel,
    "brand": { "@type": "Brand", "name": "Lelion" },
    "manufacturer": {
      "@type": "Organization",
      "name": "Ningbo Zhenhai Bowang Autoparts Co., Ltd.",
      "url": SITE_URL
    },
    "url": SITE_URL + "/" + lang + "/products/" + product.id,
    ...(productSpecsForSchema.length ? { "additionalProperty": productSpecsForSchema } : {})
  };

  const detailBreadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": t.navHome, "item": `https://www.lelionautopart.com/${lang}` },
      { "@type": "ListItem", "position": 2, "name": t.navProducts, "item": `https://www.lelionautopart.com/${lang}/products` },
      { "@type": "ListItem", "position": 3, "name": productName }
    ]
  };

  const productFaqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqItems.map((item) => ({
      "@type": "Question",
      "name": item.q,
      "acceptedAnswer": { "@type": "Answer", "text": item.a }
    }))
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(detailBreadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productFaqSchema) }} />
      <style dangerouslySetInnerHTML={{ __html: productExtrasStyles }} />
      {/* Visible breadcrumb — internal links to home + products hub */}
      <nav aria-label="Breadcrumb" style={{ maxWidth: "1200px", margin: "0 auto", padding: "16px 20px 0", fontSize: "13px", color: "#64748b" }}>
        <Link href={l("/")} style={{ color: "var(--accent-strong)", textDecoration: "underline" }}>{t.navHome}</Link>
        {" / "}
        <Link href={l("/products")} style={{ color: "var(--accent-strong)", textDecoration: "underline" }}>{t.navProducts}</Link>
        {" / "}
        <span aria-current="page" style={{ fontWeight: 600 }}>{productName}</span>
      </nav>
      {/* In-page anchor navigation — renders above the spec table (see below)
          on every product. */}
      <section className="section product-detail-layout" id="overview" style={{maxWidth:"1200px",margin:"0 auto"}}>
        {/* Image */}
        <div className="product-image-box">
          <div className="gallery-main" onClick={() => setLightboxOpen(true)}>
            {/* Prev arrow */}
            {images.length > 1 && (
              <button className="gallery-arrow prev" onClick={(e) => { e.stopPropagation(); setSelectedImg((selectedImg - 1 + images.length) % images.length); }}>&lsaquo;</button>
            )}
            <Image src={images[selectedImg]} alt={product.name + " - image " + (selectedImg + 1)} width={800} height={600} sizes="(max-width: 768px) 100vw, 50vw" priority />
            {images.length > 1 && (
              <button className="gallery-arrow next" onClick={(e) => { e.stopPropagation(); setSelectedImg((selectedImg + 1) % images.length); }}>&rsaquo;</button>
            )}
          </div>
          {/* Thumbnails */}
          {images.length > 1 && (
            <div className="gallery-thumbnails">
              {images.map((url, i) => (
                <div key={i} className={"gallery-thumb" + (i === selectedImg ? " active" : "")} onClick={() => setSelectedImg(i)}>
                  <Image src={url} alt={product.name + " thumbnail " + (i+1)} width={100} height={75} sizes="80px" />
                </div>
              ))}
            </div>
          )}

          {/* Lightbox Modal */}
          {lightboxOpen && (
            <div className="gallery-overlay" onClick={() => setLightboxOpen(false)}>
              <button className="gallery-overlay-close" onClick={() => setLightboxOpen(false)}>&times;</button>
              {images.length > 1 && (
                <button className="gallery-overlay-arrow prev-lb" onClick={(e) => { e.stopPropagation(); setSelectedImg((selectedImg - 1 + images.length) % images.length); }}>&lsaquo;</button>
              )}
              <Image src={images[selectedImg]} alt={product.name + " full view"} width={1200} height={900} style={{ maxWidth: "90vw", maxHeight: "80vh", width: "auto", height: "auto", objectFit: "contain", borderRadius: "12px" }} onClick={(e) => e.stopPropagation()} />
              {images.length > 1 && (
                <button className="gallery-overlay-arrow next-lb" onClick={(e) => { e.stopPropagation(); setSelectedImg((selectedImg + 1) % images.length); }}>&rsaquo;</button>
              )}
              <div className="gallery-overlay-counter">{selectedImg + 1} / {images.length}</div>
            </div>
          )}
        </div>
        {/* Info */}
        <div className="product-info-box">
          <span className="tag-category">{categoryLabel}</span>
          <h1 style={{fontSize:"36px",fontWeight:800,margin:"10px 0 20px",color:"#0f172a",lineHeight:1.2}}>{productName}</h1>

          {/* Pilot product only (BW-861): these two blocks carry this SKU's own
              data — a 23-adapter fitment claim and a 12-30 inch size range — so
              they are hidden on every other product until the owner signs off on
              syncing them. Certifications & company metrics below are site-wide. */}
          {isPilotProduct && (
            <>
              {/* Available sizes — mirrors the size-SKU selector buyers see on
                  marketplaces, without pretending to be a live stock selector. */}
              <div style={{marginBottom:"22px"}}>
                <div style={{fontSize:"14px",fontWeight:800,color:"#0f172a",marginBottom:"10px"}}>{pc.sizeTitle}</div>
                <div style={{display:"flex",gap:"8px",flexWrap:"wrap"}}>
                  {SIZE_OPTIONS.map((sz) => (
                    <span key={sz} className="size-chip">{sz}″</span>
                  ))}
                </div>
                <div style={{color:"#64748b",fontSize:"12px",marginTop:"8px"}}>{pc.sizeNote}</div>
              </div>

              {/* Vehicle fitment — brand-level coverage claim (generic, verifiable)
                  instead of a per-model table we cannot confirm for this SKU. */}
              <div style={{marginBottom:"25px",padding:"18px",backgroundColor:"#f8fafc",borderRadius:"12px",border:"1px solid #e8eef6"}}>
                <div style={{display:"flex",alignItems:"center",gap:"10px",marginBottom:"12px",flexWrap:"wrap"}}>
                  <h2 style={{fontSize:"16px",fontWeight:800,color:"#0f172a",margin:0}}>{pc.fitmentTitle}</h2>
                  <span style={{backgroundColor:"#e0f2fe",color:"#0369a1",fontSize:"12px",fontWeight:700,padding:"3px 10px",borderRadius:"999px"}}>{pc.fitmentCoverage}</span>
                </div>
                <div style={{display:"flex",gap:"6px",flexWrap:"wrap"}}>
                  {FITMENT_BRANDS.map((b) => (
                    <span key={b} className="fit-chip">{b}</span>
                  ))}
                </div>
                <p style={{color:"#64748b",fontSize:"13px",margin:"12px 0 0",lineHeight:1.6}}>{pc.fitmentSubtitle}</p>
              </div>
            </>
          )}

          {/* Wholesale status box */}
          <div style={{backgroundColor:"#f8fafc",padding:"25px",borderRadius:"12px",marginBottom:"30px",borderLeft:"4px solid var(--accent)"}}>
            {showWholesaleStatus && (
              <>
                <span className="text-muted" style={{fontWeight:600}}>{t.wholesaleStatus}</span>
                <p style={{fontSize:"20px",fontWeight:700,color:"#1e293b",margin:"5px 0"}}>{t.wholesaleStatusValue}</p>
              </>
            )}
            <div style={{marginTop:showWholesaleStatus ? "10px" : "0"}}>
              <span className="text-muted">{t.minOrderQty}</span>
              <p style={{fontSize:"16px",fontWeight:800,color:"var(--accent-strong)",margin:"2px 0"}}>{product.moq}{t.perOrder}</p>
              <span className="text-muted" style={{fontSize:"13px"}}>{t.moqPerSize}</span>
            </div>
          </div>

          {/* Description */}
          <p style={{fontSize:"16px",lineHeight:1.8,color:"#475569",marginBottom:"25px"}}>{productLongDesc}</p>

          {/* Key Features */}
          <div style={{marginBottom:"30px"}}>
            <h2 style={{fontSize:"16px",marginBottom:"15px",color:"#0f172a"}}>{t.productHighlights}</h2>
            <ul style={{listStyle:"none",padding:0,margin:0}}>
              {productSpecs.map((spec, i) => (
                <li key={i} style={{marginBottom:"10px",display:"flex",alignItems:"flex-start",fontSize:"14px",color:"#475569"}}>
                  <span style={{color:"var(--accent)",marginRight:"10px",flexShrink:0}}>✓</span> {spec}
                </li>
              ))}
            </ul>
          </div>

          {/* Application tags */}
          <div style={{marginBottom:"30px"}}>
            <h2 style={{fontSize:"16px",marginBottom:"15px",color:"#0f172a"}}>{t.targetMarkets}</h2>
            <div style={{display:"flex",gap:"8px",flexWrap:"wrap"}}>
              {product.applications.map((app, i) => (
                <span key={i} className="tag">{applicationLabels[app]?.[lang] || app}</span>
              ))}
            </div>
          </div>

          {/* B2B Support */}
          <div style={{borderTop:"1px solid var(--border-light)",paddingTop:"25px",marginBottom:"30px"}}>
            <h2 style={{fontSize:"16px",marginBottom:"15px",color:"#0f172a"}}>{t.oemServicesTitle}</h2>
            <ul style={{listStyle:"none",padding:0,margin:0,fontSize:"14px",color:"#64748b"}}>
              {(unique?.oemLines || [t.oemService1, t.oemService2, t.oemService3]).map((line, i, arr) => (
                <li key={i} style={{marginBottom:i<arr.length-1?"8px":"0",display:"flex",alignItems:"center"}}><span style={{color:"var(--accent)",marginRight:"10px"}}>★</span> {line}</li>
              ))}
            </ul>
          </div>

          {/* CTA Buttons */}
          <div style={{display:"flex",gap:"15px"}}>
            <Link href={l("/contact?product=" + encodeURIComponent(productName))} className="btn-primary" style={{flex:1,padding:"16px",textAlign:"center"}}>{t.getBulkPrice}</Link>
            <a href="/Catalog.pdf" target="_blank" className="btn-outline" style={{flex:1,padding:"16px",textAlign:"center"}}>{t.downloadCatalog}</a>
          </div>

          {/* SEO Keywords */}
          <div style={{marginTop:"25px",paddingTop:"20px",borderTop:"1px solid var(--border-light)"}}>
            <div style={{display:"flex",gap:"6px",flexWrap:"wrap"}}>
              {product.keywords.slice(0, 5).map((kw, i) => (
                <span key={i} style={{color:"#64748b",fontSize:"11px"}}>{kw}{i < 4 ? " ·" : ""}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Technical Specifications */}
      <section className="section section-alt" id="specs">
        <div className="container">
          {/* Anchor nav sits above the spec table so it reads as a section
              jump-bar rather than a top-of-page toolbar (site-wide). */}
          <nav aria-label="Sections" style={{maxWidth:"900px",margin:"0 auto 28px"}}>
            <style dangerouslySetInnerHTML={{ __html: anchorStyles }} />
            <div className="anchor-bar">{anchorLinks}</div>
          </nav>
          <h2 className="section-title">{t.techSpecsTitle} {modelNo}</h2>
           <p className="section-subtitle">{t.techSpecsSubtitle} {modelNo}{" "}{categoryLabel} {t.wiperBladesWord}.</p>
          <table className="spec-table" style={{maxWidth:"900px",margin:"0 auto",backgroundColor:"var(--bg-white)",borderRadius:"12px",overflow:"hidden",boxShadow:"var(--shadow-sm)"}}>
            <tbody>
              {Object.entries(productTechnicalDetails).map(([key, value], idx) => (
                <tr key={key} style={{backgroundColor: idx % 2 === 0 ? "#fafafa" : "transparent"}}>
                  <td style={{padding:"15px 25px",fontWeight:600,color:"#0f172a",width:"35%",borderBottom:"1px solid var(--border-light)"}}>{key}</td>
                  <td style={{padding:"15px 25px",color:"#475569",borderBottom:"1px solid var(--border-light)"}}>{value}</td>
                </tr>
              ))}
              {extraSpecRows.map(([key, value], idx) => (
                <tr key={"extra-" + key} style={{backgroundColor: (Object.keys(productTechnicalDetails).length + idx) % 2 === 0 ? "#fafafa" : "transparent"}}>
                  <td style={{padding:"15px 25px",fontWeight:600,color:"#0f172a",width:"35%",borderBottom:"1px solid var(--border-light)"}}>{key}</td>
                  <td style={{padding:"15px 25px",color:"#475569",borderBottom:"1px solid var(--border-light)"}}>{value}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Carton reference sits under the spec table: that is where a buyer
              works out container loading. The label names the 12-28 inch range so
              a 32 inch bus-blade buyer does not read this table as their own. */}
          {showCartonLink && (
            <p style={{ maxWidth: "900px", margin: "18px auto 0", textAlign: "center" }}>
              <Link
                href={l(isBusTruckBlade ? "/packing#above-28-inches" : "/packing")}
                style={{ color: "var(--accent-strong)", fontSize: "15px", fontWeight: 600, textDecoration: "underline" }}
              >
                {isBusTruckBlade ? t.packingBusLinkLabel : t.packingLinkLabel}
              </Link>
            </p>
          )}
        </div>
      </section>

      {/* Certifications — owner-verified certificate numbers, linked to the
          /certifications evidence page. */}
      <section className="section section-white">
        <div className="container">
          <h2 className="section-title">{pc.certTitle}</h2>
          <div className="grid-2col" style={{maxWidth:"900px",margin:"0 auto",gap:"16px"}}>
            <Link href={l("/certifications")} className="card" style={{padding:"26px",textDecoration:"none",color:"inherit",display:"block"}}>
              <div className="cert-badge">ISO</div>
              <div style={{fontWeight:700,color:"#0f172a",marginBottom:"6px",lineHeight:1.4}}>{pc.certIso}</div>
              <div style={{color:"#64748b",fontSize:"14px"}}>{t.viewDetails}</div>
            </Link>
            <Link href={l("/certifications")} className="card" style={{padding:"26px",textDecoration:"none",color:"inherit",display:"block"}}>
              <div className="cert-badge">CE</div>
              <div style={{fontWeight:700,color:"#0f172a",marginBottom:"6px",lineHeight:1.4}}>{pc.certCe}</div>
              <div style={{color:"#64748b",fontSize:"14px"}}>{t.viewDetails}</div>
            </Link>
          </div>
        </div>
      </section>

      {/* Company strengths — owner-confirmed figures (60+ countries / 15+ years /
          20,000+㎡ two plants / 8,000㎡ Ningbo-port warehouse). */}
      <section className="section section-white">
        <div className="container">
          <h2 className="section-title">{pc.companyTitle}</h2>
          <div className="metrics-grid">
            {COMPANY_METRICS.map((m) => (
              <div key={m.value} className="card" style={{padding:"24px",textAlign:"center"}}>
                <div style={{fontSize:"30px",fontWeight:800,color:"var(--accent-strong)",lineHeight:1.1}}>{m.value}</div>
                <div style={{color:"#64748b",fontSize:"14px",marginTop:"8px"}}>{pc[m.label]}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Crawl path back to the catalogue hub.
          Each product page used to link to only 4 sibling products and never to
          /products/all, so 345 deep pages formed a closed cluster with no route
          back to the hub. /products/all carries all 326 product hrefs as real
          server-rendered anchors, so this single link connects every product
          page to the whole catalogue. */}
      <section className="section section-white" style={{ paddingBottom: 0 }}>
        <div className="container" style={{ textAlign: "center" }}>
          <Link
            href={l("/products/all")}
            style={{
              display: "inline-block",
              padding: "13px 30px",
              border: "1px solid #0284c7",
              borderRadius: 8,
              color: "var(--accent-strong)",
              backgroundColor: "#ffffff",
              fontWeight: 600,
              fontSize: 15,
              textDecoration: "none",
            }}
          >
            {t.viewFullCatalog} →
          </Link>
        </div>
      </section>

      {/* Reverse link into the size chart.
          A buyer who has landed on a blade usually has a fitment question, and the
          size pages had no inbound link from anywhere — this is both a useful exit
          and the link that stops 278 size pages being orphans. */}
      <section className="section section-white" style={{ paddingBottom: 0 }}>
        <div className="container" style={{ maxWidth: 900, margin: "0 auto" }}>
          <div className="card" style={{ padding: "24px 26px" }}>
            <h2 style={{ fontSize: 18, fontWeight: 800, margin: "0 0 8px", color: "#0f172a" }}>
              {wiperLabels.productTitle}
            </h2>
            <p style={{ color: "#475569", fontSize: 14.5, lineHeight: 1.65, margin: "0 0 14px" }}>
              {wiperLabels.productSub}
            </p>
            <Link
              href={l("/wiper-blade-size")}
              style={{ display: "inline-block", padding: "11px 24px", border: "1px solid #0284c7", color: "var(--accent-strong)", borderRadius: 8, textDecoration: "none", fontWeight: 600, fontSize: 14, background: "#fff" }}
            >
              {wiperLabels.nav} →
            </Link>
          </div>
        </div>
      </section>

      {/* Quality & compliance evidence links */}
      <section className="section section-white" id="quality">
        <div className="container">
          <h2 className="section-title">{pc.evidenceTitle}</h2>
          <div className="grid-2col" style={{maxWidth:"900px",margin:"0 auto",gap:"16px"}}>
            <Link href={l("/certifications")} className="card" style={{padding:"22px",textDecoration:"none",color:"inherit",display:"block"}}>
              <div style={{fontWeight:700,color:"#0f172a",marginBottom:"6px"}}>{pc.evidenceCert}</div>
              <div style={{color:"#64748b",fontSize:"14px"}}>{t.viewDetails}</div>
            </Link>
            <Link href={l("/factory")} className="card" style={{padding:"22px",textDecoration:"none",color:"inherit",display:"block"}}>
              <div style={{fontWeight:700,color:"#0f172a",marginBottom:"6px"}}>{pc.evidenceFactory}</div>
              <div style={{color:"#64748b",fontSize:"14px"}}>{t.viewDetails}</div>
            </Link>
            <Link href={l("/quality")} className="card" style={{padding:"22px",textDecoration:"none",color:"inherit",display:"block"}}>
              <div style={{fontWeight:700,color:"#0f172a",marginBottom:"6px"}}>{pc.evidenceQuality}</div>
              <div style={{color:"#64748b",fontSize:"14px"}}>{t.viewDetails}</div>
            </Link>
            <Link href={l(isBusTruckBlade ? "/packing#above-28-inches" : "/packing")} id="packaging" className="card" style={{padding:"22px",textDecoration:"none",color:"inherit",display:"block"}}>
              <div style={{fontWeight:700,color:"#0f172a",marginBottom:"6px"}}>{pc.anchorPackaging}</div>
              <div style={{color:"#64748b",fontSize:"14px"}}>{t.viewDetails}</div>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section section-white">
        <div className="container">
          <h2 className="section-title">{t.whyChooseTitle} {modelNo}?</h2>
          <p className="section-subtitle">{unique?.whySub || t.whyChooseSubtitle}</p>
          <div className="grid-2col" style={{maxWidth:"900px",margin:"0 auto"}}>
            {productFeatures.map((feature, i) => (
              <div key={i} className="card" style={{padding:"30px"}}>
                <div className="feature-icon" style={{width:"48px",height:"48px",fontSize:"24px",fontWeight:800,color:"var(--accent)",marginBottom:"15px"}}>
                  <span>{["❶","❷","❸","❹","❺","❻"][i]}</span>
                </div>
                <p style={{color:"#475569",fontSize:"15px",lineHeight:1.6,margin:0}}>{feature}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product FAQ Section */}
      <section className="section section-alt" id="faq">
        <div className="container">
          <h2 className="section-title">{t.faqSectionTitle} {modelNo}</h2>
           <p className="section-subtitle">{t.faqSectionSubtitle} {product.category.toLowerCase()} {t.wiperBladesWord}.</p>
          <div className="faq-container">
            {faqItems.map((item, idx) => (
              <div key={idx} className="faq-item">
                <button onClick={() => setShowFaq(showFaq === idx ? null : idx)} className="faq-question">
                  <span>{item.q}</span>
                  <span style={{fontSize:"20px",transition:"transform 0.3s",transform: showFaq === idx ? "rotate(45deg)" : "rotate(0)"}}>+</span>
                </button>
                <div className="faq-answer" style={{maxHeight: showFaq === idx ? "500px" : "0",padding: showFaq === idx ? "0 30px 25px" : "0 30px"}}>
                  <p style={{color:"#64748b",lineHeight:1.6,margin:0,fontSize:"15px"}}>{item.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="section section-white">
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "50px" }}>
            <div style={{ display: "inline-block", backgroundColor: "var(--accent-strong)", color: "white", padding: "8px 20px", borderRadius: "20px", fontSize: "14px", fontWeight: 700, marginBottom: "18px" }}>4.7 / 5 · 101 Reviews</div>
            <h2 className="section-title">{t.reviewsTitle}</h2>
            <p className="section-subtitle">{unique?.reviewNote || t.reviewsSubtitle}</p>
          </div>
          <div className="grid-products" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))" }}>
            {reviews.map((r, i) => (
              <div key={i} className="card" style={{ padding: "28px", display: "flex", flexDirection: "column", textAlign: "left" }}>
                <div style={{ color: "#f59e0b", fontSize: "18px", letterSpacing: "2px", marginBottom: "15px" }}>★★★★★</div>
                <p style={{ color: "#334155", lineHeight: 1.7, fontSize: "15px", flex: 1, margin: 0 }}>“{r.text}”</p>
                <div style={{ marginTop: "20px", borderTop: "1px solid #e2e8f0", paddingTop: "15px" }}>
                  <div style={{ fontWeight: 700, color: "#0f172a" }}>{r.name}</div>
                  <div style={{ color: "#64748b", fontSize: "13px" }}>{r.meta}</div>
                </div>
              </div>
            ))}
          </div>
          <p style={{ textAlign: "center", color: "#64748b", fontSize: "13px", marginTop: "30px", marginBottom: 0 }}>{t.reviewsSource}</p>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="section section-white">
          <div className="container">
            <h2 className="section-title">{t.moreCatProductsTitle} {relatedCatName}</h2>
            <p className="section-subtitle">{t.moreCatProductsSubtitle} {relatedCatName}.</p>
            <div className="grid-products">
              {relatedProducts.map(rp => (
                <Link key={rp.id} href={l("/products/" + rp.id)} style={{textDecoration:"none",color:"inherit"}}>
                  <div className="product-card card-hover">
                    <div className="product-card-img">
                      <Image src={rp.image} alt={(getProductTranslation(rp.id, lang)?.name || rp.name)} width={400} height={300} style={{ maxWidth: "100%", maxHeight: "100%", width: "auto", height: "auto", objectFit: "contain" }} loading="lazy" />
                    </div>
                    <div className="product-card-body">
                      <span className="card-tag">{PRODUCT_TAG_LABELS[rp.tag]?.[lang] || rp.tag}</span>
                      <h3 style={{fontSize:"16px",fontWeight:700,margin:"12px 0 8px",color:"#0f172a",lineHeight:1.4}}>{(getProductTranslation(rp.id, lang)?.name || rp.name)}</h3>
                      <p className="card-text">{(getProductTranslation(rp.id, lang)?.desc || rp.desc)}</p>
                      <div className="product-card-footer">
                        <span className="card-link">{t.viewDetails}</span>
                        <span className="text-muted" style={{fontSize:"12px"}}>MOQ: {rp.moq}{t.perOrder} · {t.leadTimeLabel}: {t.leadTimeValue}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Industry Blog CTA */}
      {relatedBlog.length > 0 && (
        <section className="section section-alt">
          <div className="container">
            <h2 className="section-title">{t.relatedInsightsTitle}</h2>
            <p className="section-subtitle">{t.relatedInsightsSubtitle}</p>
            <div className="grid-auto" style={{gridTemplateColumns:"repeat(auto-fill, minmax(min(300px, 100%), 1fr))"}}>
              {relatedBlog.map(post => (
                <Link key={post.id} href={l("/blog/" + post.id)} style={{textDecoration:"none",color:"inherit"}}>
                  <div className="blog-card" style={{margin:0}}>
                    <div className="blog-card-img">
                      <Image src={post.image} alt={(getBlogTranslation(post.id, lang)?.title || post.title)} width={400} height={225} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    </div>
                    <div className="blog-card-body">
                      <span className="card-tag">{BLOG_CATEGORY_LABELS[post.category]?.[lang] || post.category}</span>
                      <h3 style={{fontSize:"15px",fontWeight:700,margin:"10px 0 8px",lineHeight:1.4}}>{(getBlogTranslation(post.id, lang)?.title || post.title)}</h3>
                      <p className="card-text">{(getBlogTranslation(post.id, lang)?.excerpt || post.excerpt).substring(0, 100)}...</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Final CTA */}
      <section className="section section-lg text-center" id="inquiry" style={{background:"linear-gradient(rgba(15,23,42,0.92),rgba(15,23,42,0.92))",color:"white"}}>
        <div className="container-narrow">
          <h2 style={{fontSize:"32px",fontWeight:800,marginBottom:"15px"}}>{t.finalCtaTitle}</h2>
          <p style={{color:"#cbd5e1",marginBottom:"35px",fontSize:"17px"}}>{t.finalCtaSub} {modelNo}.</p>
          <Link href={l("/contact")} className="btn-hero">{t.inquireNow}</Link>
          <a href="/Catalog.pdf" target="_blank" className="btn-hero-outline" style={{marginLeft:"15px"}}>{t.downloadFullCatalog}</a>
        </div>
      </section>

    </main>
  );
}
