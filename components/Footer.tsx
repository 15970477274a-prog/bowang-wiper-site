"use client";

import Link from "next/link";
import { useLanguage } from "./LanguageContext";
import Image from "next/image";
import { translations } from "../app/translations";
import { COOKIE_SETTINGS_EVENT } from "./CookieConsent";
import { WIPER_SIZE_LABELS } from "../app/data/wiperSizeLabels";

export default function Footer() {
  const { lang } = useLanguage();
  const t = translations[lang];
  const l = (path: string) => "/" + lang + path;
  const evidenceLabels: Record<string, { certifications: string; factory: string; quality: string; exhibitions: string }> = {
    en: { certifications: "Certifications", factory: "Factory", quality: "Quality", exhibitions: "Exhibitions" },
    es: { certifications: "Certificaciones", factory: "Fábrica", quality: "Calidad", exhibitions: "Exposiciones" },
    ru: { certifications: "Сертификаты", factory: "Завод", quality: "Качество", exhibitions: "Выставки" },
    fr: { certifications: "Certifications", factory: "Usine", quality: "Qualité", exhibitions: "Expositions" },
    de: { certifications: "Zertifizierungen", factory: "Fabrik", quality: "Qualität", exhibitions: "Messen" },
    zh: { certifications: "认证资质", factory: "工厂实力", quality: "质量控制", exhibitions: "展会活动" },
  };
  const trustTitles: Record<string, string> = {
    en: "Trust & Compliance",
    es: "Confianza y cumplimiento",
    ru: "Доверие и соответствие",
    fr: "Confiance et conformité",
    de: "Vertrauen & Compliance",
    zh: "资质与合规",
  };
  const socialTitles: Record<string, string> = {
    en: "Follow Us",
    es: "Síguenos",
    ru: "Мы в соцсетях",
    fr: "Suivez-nous",
    de: "Folgen Sie uns",
    zh: "关注我们",
  };

  return (
    <footer style={{ background: "linear-gradient(180deg, rgba(214,229,241,0.66) 0%, rgba(184,205,223,0.50) 34%, rgba(126,152,177,0.36) 68%, rgba(62,100,124,0.38) 100%)", color: "#334155", fontSize: "14px", position: "relative" }}>
      {/* Top CTA Bar */}
      <div style={{
        borderBottom: "1px solid rgba(15,23,42,0.10)",
        padding: "32px 20px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "24px"
      }}>
        <span style={{ fontSize: "22px", fontWeight: 700, color: "#0f172a", textAlign: "center" as const }}>
          {t.footerTagline}
        </span>
        <a
          href={l("/contact")}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            backgroundColor: "#0D68B0",
            color: "#ffffff",
            padding: "12px 28px",
            borderRadius: "6px",
            textDecoration: "none",
            fontWeight: 600,
            fontSize: "15px",
            transition: "background 0.3s"
          }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
          {t.footerCta}
            </a>
      </div>

      {/* Main Columns */}
      <div style={{
        maxWidth: "1440px",
        margin: "0 auto",
        padding: "56px 20px 40px",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(min(210px, 100%), 1fr))",
        gap: "32px"
      }}>
        {/* Column 1: Brand + Description */}
        <div>
          <div style={{ marginBottom: "20px" }}>
            {/* The complete lockup, strapline included — the same file the header
                uses. No separate "LELION WIPER" line: the artwork already carries it. */}
            <Image src="/logo-noplate.png" alt="Lelion Wiper" width={137} height={52} style={{ height: "52px", width: "auto", marginBottom: "8px" }} />
          </div>
          <p style={{ color: "#334155", lineHeight: "1.8", fontSize: "14px", maxWidth: "300px" }}>
            {t.footerBrandDesc}
          </p>
        </div>

        {/* Column 2: Products */}
        <div>
          <h3 style={{ color: "#0f172a", fontSize: "16px", fontWeight: 700, marginBottom: "20px", textTransform: "uppercase", letterSpacing: "0.05em", position: "relative", paddingBottom: "12px" }}>
            {t.footerProducts}
            <span style={{ position: "absolute", bottom: 0, left: 0, width: "40px", height: "2px", background: "#0D68B0", display: "block" }}></span>
          </h3>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "10px" }}>
            <li><Link href={l("/products/category/universal")} style={{ color: "#334155", textDecoration: "none", fontSize: "14px", transition: "color 0.3s" }}>{t.footerUniversal}</Link></li>
            <li><Link href={l("/products/category/specific-fit")} style={{ color: "#334155", textDecoration: "none", fontSize: "14px", transition: "color 0.3s" }}>{t.footerSpecific}</Link></li>
            <li><Link href={l("/products/category/multifunction")} style={{ color: "#334155", textDecoration: "none", fontSize: "14px", transition: "color 0.3s" }}>{t.footerMultifunction}</Link></li>
            <li><Link href={l("/products/category/hybrid")} style={{ color: "#334155", textDecoration: "none", fontSize: "14px", transition: "color 0.3s" }}>{t.footerHybrid}</Link></li>
            <li><Link href={l("/products/category/wiper-arm")} style={{ color: "#334155", textDecoration: "none", fontSize: "14px", transition: "color 0.3s" }}>{t.footerWiperArm}</Link></li>
            <li><Link href={l("/products/category/rear-wiper-combo")} style={{ color: "#334155", textDecoration: "none", fontSize: "14px", transition: "color 0.3s" }}>{t.footerRearCombo}</Link></li>
          </ul>
        </div>

        {/* Column 3: Company / Navigation */}
        <div>
          <h3 style={{ color: "#0f172a", fontSize: "16px", fontWeight: 700, marginBottom: "20px", textTransform: "uppercase", letterSpacing: "0.05em", position: "relative", paddingBottom: "12px" }}>
            {t.footerInformation}
            <span style={{ position: "absolute", bottom: 0, left: 0, width: "40px", height: "2px", background: "#0D68B0", display: "block" }}></span>
          </h3>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "10px" }}>
            <li><Link href={l("/")} style={{ color: "#334155", textDecoration: "none", fontSize: "14px", transition: "color 0.3s" }}>{t.navHome}</Link></li>
            <li><Link href={l("/products")} style={{ color: "#334155", textDecoration: "none", fontSize: "14px", transition: "color 0.3s" }}>{t.navProducts}</Link></li>
            {/* Wiper-size chart. The size pages launched with sitemap entries only, so
                all 279 of them were orphans: no page on the site linked to any of them.
                The footer link makes the index reachable from every page. */}
            <li><Link href={l("/wiper-blade-size")} style={{ color: "#334155", textDecoration: "none", fontSize: "14px", transition: "color 0.3s" }}>{(WIPER_SIZE_LABELS[lang] || WIPER_SIZE_LABELS.en).nav}</Link></li>
            <li><Link href={l("/about")} style={{ color: "#334155", textDecoration: "none", fontSize: "14px", transition: "color 0.3s" }}>{t.navAboutUs}</Link></li>
            <li><Link href={l("/blog")} style={{ color: "#334155", textDecoration: "none", fontSize: "14px", transition: "color 0.3s" }}>{t.navBlog}</Link></li>
            <li><Link href={l("/contact")} style={{ color: "#334155", textDecoration: "none", fontSize: "14px", transition: "color 0.3s" }}>{t.navGetQuote}</Link></li>
            <li><a href="/Catalog.pdf" target="_blank" style={{ color: "#334155", textDecoration: "none", fontSize: "14px", transition: "color 0.3s" }}>{t.navCatalog}</a></li>
          </ul>
        </div>
        {/* Column 4: Trust & Compliance */}
        <div>
          <h3 style={{ color: "#0f172a", fontSize: "16px", fontWeight: 700, marginBottom: "20px", textTransform: "uppercase", letterSpacing: "0.05em", position: "relative", paddingBottom: "12px" }}>
            {trustTitles[lang]}
            <span style={{ position: "absolute", bottom: 0, left: 0, width: "40px", height: "2px", background: "#0D68B0", display: "block" }}></span>
          </h3>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "10px" }}>
            <li><Link href={l("/certifications")} style={{ color: "#334155", textDecoration: "none", fontSize: "14px", transition: "color 0.3s" }}>{evidenceLabels[lang].certifications}</Link></li>
            <li><Link href={l("/factory")} style={{ color: "#334155", textDecoration: "none", fontSize: "14px", transition: "color 0.3s" }}>{evidenceLabels[lang].factory}</Link></li>
            <li><Link href={l("/quality")} style={{ color: "#334155", textDecoration: "none", fontSize: "14px", transition: "color 0.3s" }}>{evidenceLabels[lang].quality}</Link></li>
            <li><Link href={l("/exhibitions")} style={{ color: "#334155", textDecoration: "none", fontSize: "14px", transition: "color 0.3s" }}>{evidenceLabels[lang].exhibitions}</Link></li>
            <li><Link href={l("/privacy")} style={{ color: "#334155", textDecoration: "none", fontSize: "14px", transition: "color 0.3s" }}>{t.footerPrivacy}</Link></li>
            <li><button type="button" onClick={() => window.dispatchEvent(new Event(COOKIE_SETTINGS_EVENT))} style={{ background: "none", border: 0, padding: 0, color: "#334155", textDecoration: "none", fontSize: "14px", cursor: "pointer", transition: "color 0.3s" }}>{t.cookieSettings}</button></li>
          </ul>
        </div>
        {/* Column 5: Contact Us */}
        <div>
          <h3 style={{ color: "#0f172a", fontSize: "16px", fontWeight: 700, marginBottom: "20px", textTransform: "uppercase", letterSpacing: "0.05em", position: "relative", paddingBottom: "12px" }}>
            {t.footerContact}
            <span style={{ position: "absolute", bottom: 0, left: 0, width: "40px", height: "2px", background: "#0D68B0", display: "block" }}></span>
          </h3>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "14px" }}>
            <li style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
              <div style={{ width: "20px", height: "20px", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: "2px" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0369a1" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
              </div>
              <div>
                <span style={{ color: "#3f5265", fontSize: "11px", textTransform: "uppercase", display: "block", marginBottom: "2px" }}>{t.emailLabel}</span>
                <a href="mailto:bwb@bwwiper.com" style={{ color: "#1e293b", textDecoration: "none", fontSize: "14px" }}>bwb@bwwiper.com</a>
              </div>
            </li>
            <li style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
              <div style={{ width: "20px", height: "20px", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: "2px" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="#0369a1"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              </div>
              <div>
                <span style={{ color: "#3f5265", fontSize: "11px", textTransform: "uppercase", display: "block", marginBottom: "2px" }}>{t.footerWhatsapp}</span>
                <a href="https://api.whatsapp.com/send?phone=8618867886795" style={{ color: "#1e293b", textDecoration: "none", fontSize: "14px" }}>+8618867886795</a>
              </div>
            </li>
            <li style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
              <div style={{ width: "20px", height: "20px", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: "2px" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0369a1" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              </div>
              <div>
                <span style={{ color: "#3f5265", fontSize: "11px", textTransform: "uppercase", display: "block", marginBottom: "2px" }}>{t.addressLabel}</span>
                <span style={{ color: "#1e293b", fontSize: "14px", lineHeight: "1.6" }}>{t.footerAddress}</span>
              </div>
            </li>
          </ul>
        </div>
      </div>

      {/* Social Media — real, clickable profiles */}
      <div style={{ padding: "0 20px 40px" }}>
        <div style={{ maxWidth: "1440px", margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "14px", flexWrap: "wrap", paddingTop: "32px", borderTop: "1px solid rgba(15,23,42,0.10)" }}>
            <span style={{ color: "#334155", fontSize: "13px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>
              {socialTitles[lang] || socialTitles.en}
            </span>
            <a href="https://www.instagram.com/lelion_allen/" target="_blank" rel="noopener noreferrer" aria-label="LELION on Instagram" title="LELION on Instagram" className="ft-social-link">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
            </a>
            <a href="https://www.facebook.com/profile.php?id=61577279301573" target="_blank" rel="noopener noreferrer" aria-label="LELION on Facebook" title="LELION on Facebook" className="ft-social-link">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
            </a>
            <a href="https://www.youtube.com/channel/UCxgd3bIU_kAivg0xL4XOh2Q" target="_blank" rel="noopener noreferrer" aria-label="LELION on YouTube" title="LELION on YouTube" className="ft-social-link">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
            </a>
            <a href="https://www.tiktok.com/@lelion_allen" target="_blank" rel="noopener noreferrer" aria-label="LELION on TikTok" title="LELION on TikTok" className="ft-social-link">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>
            </a>
            <a href="https://www.linkedin.com/in/qingjiang-cao/" target="_blank" rel="noopener noreferrer" aria-label="LELION founder Qingjiang Cao on LinkedIn" title="Qingjiang Cao (Founder) on LinkedIn" className="ft-social-link">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            </a>
          </div>
        </div>
      </div>

      <style>{`
        .ft-social-link {
          width: 40px;
          height: 40px;
          border-radius: 8px;
          background-color: rgba(15,23,42,0.07);
          color: #334155;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          transition: background-color .25s, color .25s, transform .25s;
        }
        .ft-social-link:hover {
          background-color: #0D68B0;
          color: #ffffff;
          transform: translateY(-2px);
        }
        .ft-social-link:focus-visible {
          outline: 2px solid #38bdf8;
          outline-offset: 2px;
        }
      `}</style>

      {/* Bottom Bar */}
      <div style={{
        borderTop: "1px solid rgba(15,23,42,0.10)",
        padding: "20px",
        textAlign: "center",
        color: "#3f5265",
        fontSize: "13px"
      }}>
        {t.footerCopyright}
      </div>
    </footer>
  );
}