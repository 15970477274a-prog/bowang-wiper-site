"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { translations, Locale } from "../app/translations";
import type { BlogListItem } from "../app/data/blogList";
import { BLOG_CATEGORY_LABELS } from "../app/data/blogCategoryLabels";

type Props = { locale: Locale; posts: BlogListItem[] };

/**
 * Interactive blog index shell.
 *
 * This JSX used to live in app/[lang]/blog/page.tsx, which forced that page to
 * be a client component — and therefore pulled the whole blog corpus plus its
 * five translation tables into the browser bundle (~350 KB) to render a card
 * grid and a tag filter. The page is a server component now and passes only the
 * fields a card renders.
 */
export default function BlogClient({ locale, posts }: Props) {
  const lang = locale;
  const [activeTag, setActiveTag] = useState("All");

  useEffect(() => {
    localStorage.setItem("lelion_lang", locale);
  }, [locale]);

  const t = translations[lang];
  const tagMap: Record<string, Record<string, string>> = {
    en: { "All": "All Posts", "wiper blade manufacturer": "Wiper Blade Manufacturer", "China supplier": "China Supplier", "OEM wiper blades": "OEM Wiper Blades", "sourcing guide": "Sourcing Guide", "B2B procurement": "B2B Procurement", "wiper blade materials": "Wiper Blade Materials", "natural rubber": "Natural Rubber", "silicone wiper": "Silicone Wiper", "wiper blade quality": "Wiper Blade Quality" },
    zh: { "All": "全部文章", "wiper blade manufacturer": "雨刮片制造商", "China supplier": "中国供应商", "OEM wiper blades": "OEM雨刮片", "sourcing guide": "采购指南", "B2B procurement": "B2B采购", "wiper blade materials": "雨刮片材料", "natural rubber": "天然橡胶", "silicone wiper": "硅胶雨刮", "wiper blade quality": "雨刮片质量" },
    es: { "All": "Todos", "wiper blade manufacturer": "Fabricante", "China supplier": "Proveedor Chino", "OEM wiper blades": "OEM", "sourcing guide": "Guía", "B2B procurement": "B2B", "wiper blade materials": "Materiales", "natural rubber": "Caucho Natural", "silicone wiper": "Silicona", "wiper blade quality": "Calidad" },
    ru: { "All": "Все", "wiper blade manufacturer": "Производитель", "China supplier": "Китайский Поставщик", "OEM wiper blades": "OEM", "sourcing guide": "Гид", "B2B procurement": "B2B", "wiper blade materials": "Материалы", "natural rubber": "Натуральный Каучук", "silicone wiper": "Силикон", "wiper blade quality": "Качество" },
    fr: { "All": "Tout", "wiper blade manufacturer": "Fabricant", "China supplier": "Fournisseur Chinois", "OEM wiper blades": "OEM", "sourcing guide": "Guide", "B2B procurement": "B2B", "wiper blade materials": "Matériaux", "natural rubber": "Caoutchouc Naturel", "silicone wiper": "Silicone", "wiper blade quality": "Qualité" },
    de: { "All": "Alle", "wiper blade manufacturer": "Hersteller", "China supplier": "China-Lieferant", "OEM wiper blades": "OEM", "sourcing guide": "Leitfaden", "B2B procurement": "B2B", "wiper blade materials": "Materialien", "natural rubber": "Naturkautschuk", "silicone wiper": "Silikon", "wiper blade quality": "Qualität" }
  };
  const getTag = (tag: string) => (tagMap[lang] || tagMap.en)[tag] || tag;
  const l = (p: string) => "/" + lang + p;
  
  // BreadcrumbList schema
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.lelionautopart.com/" + lang },
      { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://www.lelionautopart.com/" + lang + "/blog" }
    ]
  };

  // BlogPosting schema for the listing page
  const blogListingSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "Wiper Blade Industry Blog | Lelion Autoparts",
    "description": "Industry insights, buying guides, and technical articles about wiper blade manufacturing and the automotive aftermarket.",
    "url": "https://www.lelionautopart.com/blog",
    "isPartOf": { "@type": "WebSite", "name": "Lelion Autoparts" }
  };

  // Extract unique tags
  const allTags = ["All", ...new Set(posts.flatMap(p => p.tags))];
  
  const filteredPosts = activeTag === "All"
    ? posts
    : posts.filter(p => p.tags.includes(activeTag));

  // `posts` arrives already sorted newest-first from the server.

  return (
    <main style={{ fontFamily: "system-ui, -apple-system, sans-serif", color: "#1e293b", backgroundColor: "#fcfcfc" }}>
      
      {/* JSON-LD Schemas */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogListingSchema) }} />

      {/* Banner — factory gate photo behind the title, see .banner-gate */}
      <section className="banner-gate">
        <h1 className="banner-title">{t.blogPageTitle}</h1>
        <p className="banner-subtitle">
          {t.blogPageSub}
        </p>
      </section>

      {/* Tag Filter */}
      <section style={{ padding: "40px 20px 0", maxWidth: "1250px", margin: "0 auto" }}>
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginBottom: "40px" }}>
          {allTags.slice(0, 10).map(tag => (
            <button key={tag} onClick={() => setActiveTag(tag)} style={{
              padding: "8px 18px", borderRadius: "20px", cursor: "pointer", fontSize: "13px", fontWeight: 500,
              border: activeTag === tag ? "none" : "1px solid #e2e8f0",
              backgroundColor: activeTag === tag ? "var(--accent-strong)" : "#ffffff",
              color: activeTag === tag ? "#ffffff" : "#64748b",
              transition: "all 0.2s ease"
            }}>
              {getTag(tag)}
            </button>
          ))}
        </div>
      </section>

      {/* Blog Grid */}
      <section style={{ padding: "0 20px 80px", maxWidth: "1250px", margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(370px, 100%), 1fr))", gap: "35px" }}>
          {filteredPosts.map(post => (
            <Link key={post.id} href={l(`/blog/${post.id}`)} style={{ textDecoration: "none", color: "inherit" }}>
              <article style={{
                backgroundColor: "#ffffff", borderRadius: "12px", overflow: "hidden",
                border: "1px solid #e2e8f0", transition: "transform 0.3s ease, box-shadow 0.3s ease",
                height: "100%", display: "flex", flexDirection: "column"
              }} className="card-hover">
                <div style={{ height: "200px", overflow: "hidden", backgroundColor: "#f1f5f9" }}>
                  <Image src={post.image} alt={post.title} width={400} height={225} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
                <div style={{ padding: "25px", flex: 1, display: "flex", flexDirection: "column" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
                    <span style={{ backgroundColor: "#e0f2fe", color: "#0369a1", padding: "4px 12px", borderRadius: "12px", fontSize: "12px", fontWeight: 600 }}>{BLOG_CATEGORY_LABELS[post.category]?.[lang] || post.category}</span>
                    <span style={{ color: "#64748b", fontSize: "12px" }}>{post.date}</span>
                  </div>
                  <h2 style={{ fontSize: "18px", fontWeight: 700, margin: "0 0 12px 0", lineHeight: 1.4, color: "#0f172a" }}>{post.title}</h2>
                  <p style={{ color: "#64748b", fontSize: "14px", lineHeight: 1.6, flex: 1, margin: "0 0 15px 0" }}>{post.excerpt}</p>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid #f1f5f9", paddingTop: "15px" }}>
                    <span style={{ color: "var(--accent-strong)", fontSize: "13px", fontWeight: 700 }}>{lang === "zh" ? "阅读更多 →" : lang === "es" ? "Leer Más →" : lang === "ru" ? "Читать Далее →" : lang === "fr" ? "Lire Plus →" : lang === "de" ? "Weiterlesen →" : "Read More →"}</span>
                    <span style={{ color: "#64748b", fontSize: "12px" }}>{post.author}</span>
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "80px 20px", textAlign: "center", backgroundColor: "#f8fafc" }}>
        <div style={{ maxWidth: "700px", margin: "0 auto" }}>
          <h2 style={{ fontSize: "30px", fontWeight: 800, marginBottom: "15px", color: "#0f172a" }}>{lang === "zh" ? "想了解更多产品信息？" : lang === "es" ? "¿Quiere Saber Más Sobre Nuestros Productos?" : lang === "ru" ? "Хотите Узнать Больше о Нашей Продукции?" : lang === "fr" ? "En Savoir Plus Sur Nos Produits ?" : lang === "de" ? "Mehr Über Unsere Produkte Erfahren?" : "Want to Learn More About Our Products?"}</h2>
          <p style={{ color: "#64748b", marginBottom: "30px" }}>{lang === "zh" ? "浏览我们完整的雨刮片目录，或联系我们的出口团队获取批发价格。" : lang === "es" ? "Explore nuestro catálogo completo de escobillas o contacte a nuestro equipo de exportación para precios al por mayor." : lang === "ru" ? "Просмотрите наш полный каталог щеток стеклоочистителя или свяжитесь с нашим экспортным отделом для оптовых цен." : lang === "fr" ? "Parcourez notre catalogue complet de balais d'essuie-glace ou contactez notre équipe export pour des prix de gros." : lang === "de" ? "Durchsuchen Sie unseren vollständigen Wischerblatt-Katalog oder kontaktieren Sie unser Exportteam für Großhandelspreise." : "Browse our complete wiper blade catalog or contact our export team for bulk pricing."}</p>
          <div style={{ display: "flex", gap: "15px", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href={l("/products")} style={{ backgroundColor: "var(--accent-strong)", color: "white", padding: "14px 35px", borderRadius: "8px", textDecoration: "none", fontWeight: "bold", fontSize: "15px" }}>{t.viewProducts}</Link>
            <Link href={l("/contact")} style={{ backgroundColor: "#ffffff", color: "var(--accent-strong)", padding: "14px 35px", borderRadius: "8px", textDecoration: "none", fontWeight: "bold", fontSize: "15px", border: "2px solid var(--accent-strong)" }}>{lang === "zh" ? "联系我们" : lang === "es" ? "Contacto" : lang === "ru" ? "Контакты" : lang === "fr" ? "Contact" : lang === "de" ? "Kontakt" : "Contact Us"}</Link>
          </div>
        </div>
      </section>

      {/* Footer */}
    </main>
  );
}
