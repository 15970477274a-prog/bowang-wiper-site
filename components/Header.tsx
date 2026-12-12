"use client";

import { useEffect, useRef, useState } from "react";
import { homeSections, type HomeSectionsLang } from "../app/data/homeSections";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "./LanguageContext";
import { translations, Locale, type TranslationDict } from "../app/translations";

// Language options. Kept next to the component because the custom dropdown renders
// them itself — a native <select> cannot style its popup (no border, transparent
// falls back to white), which is why this list exists as data.
const LANG_OPTIONS: { value: Locale; label: string }[] = [
  { value: "en", label: "English" },
  { value: "es", label: "Español" },
  { value: "ru", label: "Русский" },
  { value: "fr", label: "Français" },
  { value: "de", label: "Deutsch" },
  { value: "zh", label: "中文" },
];

// Submenu: the 14 product categories as one flat list (no invented groupings).
// Each item reuses its short cat* label — the same wording as the category pages
// themselves — so the menu is self-consistent across languages.
const CATEGORY_ITEMS: { slug: string; labelKey: keyof TranslationDict }[] = [
  { slug: "universal", labelKey: "catUniversal" },
  { slug: "specific-fit", labelKey: "catSpecificFit" },
  { slug: "multifunction", labelKey: "catMultifunction" },
  { slug: "hybrid", labelKey: "catHybrid" },
  { slug: "frame-wiper", labelKey: "catFrameWiper" },
  { slug: "specific-fit-frame-wiper", labelKey: "catSpecificFitFrame" },
  { slug: "rear-wiper", labelKey: "catRearWiper" },
  { slug: "rear-wiper-combo", labelKey: "catRearWiperCombo" },
  { slug: "colored-wiper-blade", labelKey: "catColoredWiper" },
  { slug: "electric-spray-wiper", labelKey: "catElectricSpray" },
  { slug: "bus-truck-wiper", labelKey: "catBusTruck" },
  { slug: "snow-wiper", labelKey: "catSnowWiper" },
  { slug: "wiper-arm", labelKey: "catWiperArm" },
  { slug: "wiper-parts", labelKey: "catWiperParts" },
];

export default function Header() {
  const { lang, setLang } = useLanguage();
  const [mobileMenu, setMobileMenu] = useState(false);
  const closeMobileMenu = () => setMobileMenu(false);

  // Custom language dropdown. The native <select> popup cannot be styled, so the
  // list is rendered by hand and needs its own open state, outside-click and Escape.
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!langOpen) return;
    const onDown = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) setLangOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLangOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [langOpen]);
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

  const pathname = usePathname() || "";
  // Product detail and /privacy start on white: a transparent bar there would show
  // white links on white, so they keep the solid white bar and its reserved space.
  const solidTop =
    /^\/[a-z]{2}\/products\/(?!all\/?$|category\/)[^/]+\/?$/.test(pathname) ||
    /^\/[a-z]{2}\/privacy\/?$/.test(pathname);

  /*
   * Banner pages float a transparent bar over the hero, then turn it solid white
   * once the ISO9001 badge (y=150, the hero's padding-top) meets the bar. 76px is
   * the bar's own height (11 + 54 + 11) — an absolute px value, not a viewport
   * fraction, which would drift with screen height and let the badge cross the
   * links on tall displays.
   */
  const [scrolledPast, setScrolledPast] = useState(false);

  useEffect(() => {
    if (solidTop) {
      setScrolledPast(false);
      return;
    }
    const SCROLL_SOLID_AT = 76;
    const onScroll = () => setScrolledPast(window.scrollY >= SCROLL_SOLID_AT);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [solidTop]);

  // Exactly one state class at a time, so the transparent-state CSS overrides do
  // not also apply after the bar has turned white.
  const headerClass =
    "header " +
    (solidTop
      ? "header--solid"
      : scrolledPast
        ? "header--overlay-solid"
        : "header--overlay");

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
      <header className={headerClass}>
        <div className="header-inner">
          <div className="header-brand">
            <Link href={l("/")} style={{ textDecoration: "none", display: "flex", alignItems: "center" }}>
              {/* Strapline removed and white plate removed, per the owner's explicit
                  instruction; colours untouched. NOTE: the glyphs are black, so in the
                  transparent top state over the dark hero this logo is effectively
                  invisible. That trade-off was shown and accepted — do not swap in a
                  light variant here without asking. */}
              <Image
                src="/logo-noplate.png"
                alt="Lelion Wiper"
                width={142}
                height={54}
                priority
                className="header-logo"
              />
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
            <div className="nav-item">
              <Link href={l("/products")} className="nav-link">{t.navProducts}<span className="nav-caret" aria-hidden="true">▾</span></Link>
              <div className="nav-dropdown">
                {CATEGORY_ITEMS.map((item) => (
                  <Link key={item.slug} href={l("/products/category/" + item.slug)} className="nav-group-link">
                    {t[item.labelKey]}
                  </Link>
                ))}
                <Link href={l("/products/all")} className="nav-dropdown-all">{t.allWipers} →</Link>
              </div>
            </div>
            <Link href={l("/oem-odm")} className="nav-link">{t.navOemOdm}</Link>
            <Link href={l("/blog")} className="nav-link">{t.navBlog || "Blog"}</Link>
            <Link href={l("/about")} className="nav-link">{t.navAboutUs}</Link>
            <a href="/Catalog.pdf" target="_blank" className="nav-link" style={{color:"var(--accent-glow)",fontWeight:600}}>{t.navCatalog}</a>
          </nav>
          {/* Right-hand group: search and language. A sibling of .nav so the link row
            keeps its own space instead of being pushed against these controls. */}
          <div className="nav-right">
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
              {/* Custom dropdown: the expanded list is transparent with a 1px black
                  border, which a native <select> popup cannot do. */}
              <div className="lang-dd" ref={langRef}>
                <button
                  type="button"
                  className="lang-select lang-dd-btn"
                  aria-haspopup="listbox"
                  aria-expanded={langOpen}
                  aria-label={langAria[lang]}
                  onClick={() => setLangOpen((v) => !v)}
                >
                  <span>{LANG_OPTIONS.find((o) => o.value === lang)?.label ?? lang}</span>
                  <span className="lang-dd-caret" aria-hidden="true">▾</span>
                </button>
                {langOpen ? (
                  <ul className="lang-list" role="listbox" aria-label={langAria[lang]}>
                    {LANG_OPTIONS.map((o) => (
                      <li
                        key={o.value}
                        role="option"
                        aria-selected={o.value === lang}
                        tabIndex={0}
                        onClick={() => {
                          handleLangChange(o.value);
                          setLangOpen(false);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            handleLangChange(o.value);
                            setLangOpen(false);
                          }
                        }}
                      >
                        {o.label}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </div>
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
        <div className="mobile-subcats">
          {CATEGORY_ITEMS.map((item) => (
            <a key={item.slug} href={l("/products/category/" + item.slug)} onClick={closeMobileMenu}>{t[item.labelKey]}</a>
          ))}
        </div>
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
