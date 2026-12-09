"use client";

import { useState } from "react";
import { homeSections, type HomeSectionsLang } from "../app/data/homeSections";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "./LanguageContext";
import { translations, Locale } from "../app/translations";

export default function Header() {
  const { lang, setLang } = useLanguage();
  const [mobileMenu, setMobileMenu] = useState(false);
  const closeMobileMenu = () => setMobileMenu(false);
  const t = translations[lang];
  // The language switcher has no visible label, so it needs an accessible name.
  const langAria: Record<Locale, string> = {
    en: "Select language", es: "Seleccionar idioma", ru: "Выбрать язык",
    fr: "Choisir la langue", de: "Sprache wählen", zh: "选择语言",
  };

  const handleLangChange = (newLang: Locale) => {
    setLang(newLang);
    localStorage.setItem("lelion_lang", newLang);
    const pathParts = window.location.pathname.split("/").filter(Boolean);
    if (pathParts.length > 0 && ["en","es","ru","fr","de","zh"].includes(pathParts[0])) {
      pathParts[0] = newLang;
    } else {
      pathParts.unshift(newLang);
    }
    window.location.href = "/" + pathParts.join("/") + window.location.search;
  };
  const l = (path: string) => "/" + lang + path;
  const hs = homeSections[(lang as HomeSectionsLang)] || homeSections.en;

  // Plain GET form: the browser navigates to /<lang>/products/all?q=... and the
  // catalogue filters on the server, so no product data is shipped to render the
  // field and the result page stays crawlable as a real URL.
  const onSubmitSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const input = event.currentTarget.elements.namedItem("q") as HTMLInputElement | null;
    const q = (input?.value || "").trim();
    if (!q) return;
    closeMobileMenu();
    window.location.href = l("/products/all") + "?q=" + encodeURIComponent(q);
  };

  return (
    <>
      <header className="header">
        <div className="header-inner">
          <div className="header-brand">
            <Link href={l("/")} style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "12px" }}>
              <Image src="/logo.jpg" alt="Lelion Wiper" width={112} height={56} priority style={{ height: "56px", width: "auto" }} />
              <div>
                <span className="header-title">LELION WIPER</span>
                <span className="header-subtitle" style={{ display: "block" }}>Autoparts Manufacturer</span>
              </div>
            </Link>
          </div>
          <button
            className={"hamburger" + (mobileMenu ? " open" : "")}
            onClick={() => setMobileMenu(!mobileMenu)}
            aria-label="Toggle navigation menu"
          >
            <span></span><span></span><span></span>
          </button>
          <nav className="nav">
            <Link href={l("/")} className="nav-link">{t.navHome}</Link>
            <Link href={l("/products")} className="nav-link">{t.navProducts}</Link>
            <Link href={l("/oem-odm")} className="nav-link">{t.navOemOdm}</Link>
            <Link href={l("/blog")} className="nav-link">{t.navBlog || "Blog"}</Link>
            <Link href={l("/about")} className="nav-link">{t.navAboutUs}</Link>
            <a href="/Catalog.pdf" target="_blank" className="nav-link" style={{color:"var(--accent-glow)",fontWeight:600}}>{t.navCatalog}</a>
            <form className="hdr-search" role="search" onSubmit={onSubmitSearch}>
              <input
                type="search"
                name="q"
                className="hdr-search-input"
                placeholder={hs.searchPlaceholder}
                aria-label={hs.searchLabel}
                autoComplete="off"
              />
              <button type="submit" className="hdr-search-btn" aria-label={hs.searchLabel}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true" focusable="false">
                  <circle cx="11" cy="11" r="7" />
                  <line x1="16.5" y1="16.5" x2="21" y2="21" />
                </svg>
              </button>
            </form>
            <Link href={l("/contact")} className="nav-cta">{t.navGetQuote}</Link>
            <select value={lang} onChange={(e) => handleLangChange(e.target.value as Locale)} aria-label={langAria[lang]} className="lang-select">
              <option value="en">English</option><option value="es">Español</option><option value="ru">Русский</option><option value="fr">Français</option><option value="de">Deutsch</option><option value="zh">中文</option>
            </select>
          </nav>
        </div>
      </header>
      <div className={"mobile-menu-overlay" + (mobileMenu ? " open" : "")}>
        <form className="hdr-search hdr-search-mobile" role="search" onSubmit={onSubmitSearch}>
          <input
            type="search"
            name="q"
            className="hdr-search-input"
            placeholder={hs.searchPlaceholder}
            aria-label={hs.searchLabel}
            autoComplete="off"
          />
          <button type="submit" className="hdr-search-btn" aria-label={hs.searchLabel}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true" focusable="false">
              <circle cx="11" cy="11" r="7" />
              <line x1="16.5" y1="16.5" x2="21" y2="21" />
            </svg>
          </button>
        </form>
        <a href={l("/")} onClick={closeMobileMenu}>{t.navHome}</a>
        <a href={l("/products")} onClick={closeMobileMenu}>{t.navProducts}</a>
        <a href={l("/oem-odm")} onClick={closeMobileMenu}>{t.navOemOdm}</a>
        <a href={l("/blog")} onClick={closeMobileMenu}>{t.navBlog || "Blog"}</a>
        <a href={l("/about")} onClick={closeMobileMenu}>{t.navAboutUs}</a>
        <a href="/Catalog.pdf" target="_blank" onClick={closeMobileMenu} style={{color:"var(--accent-glow)",fontWeight:600}}>{t.navCatalog}</a>
        <a href={l("/contact")} className="nav-cta" onClick={closeMobileMenu}>{t.navGetQuote}</a>
        <select value={lang} onChange={(e) => { handleLangChange(e.target.value as Locale); }} aria-label={langAria[lang]} className="lang-select-mobile">
          <option value="en">English</option><option value="es">Español</option><option value="ru">Русский</option><option value="fr">Français</option><option value="de">Deutsch</option><option value="zh">中文</option>
        </select>
      </div>
    </>
  );
}