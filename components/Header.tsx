"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { homeSections, type HomeSectionsLang } from "../app/data/homeSections";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "./LanguageContext";
import { translations, Locale, type TranslationDict } from "../app/translations";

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

  // The bar floats transparent over the first screen of banner pages (home,
  // listings, about, contact, …) so the hero photo runs edge to edge under the
  // white links. Only product detail pages and /privacy start on white, where
  // white links would be invisible — they keep the solid bar and its flow space.
  //
  // Once the page scrolls past SCROLL_SOLID_AT the overlay bar gains an opaque
  // backdrop. Without it the bar stayed transparent all the way down and scrolled
  // content showed straight through it, which read as the page overflowing.
  // The threshold is the bar's own height (86px): the badge sits 150px into the
  // hero, so it reaches the underside of the bar once the page has scrolled.
  const pathname = usePathname() || "";
  const solidTop =
    /^\/[a-z]{2}\/products\/(?!all\/?$|category\/)[^/]+\/?$/.test(pathname) ||
    /^\/[a-z]{2}\/privacy\/?$/.test(pathname);

  // Overlay pages only: flip to an opaque backdrop after the hero badge scrolls up.
  const [scrolledPast, setScrolledPast] = useState(false);

  useEffect(() => {
    if (solidTop) {
      document.body.removeAttribute("data-nav");
      setScrolledPast(false);
      return;
    }
    /*
     * 68px = the bar's own height (11px inner padding + 46px logo + 11px). The
     * header is position:fixed so it occupies no flow space, which means the
     * hero starts at document y=0 and its badge sits at y=150 (the hero's
     * padding-top). The bar's bottom edge is at y=68, so scrolling brings the
     * badge up into the bar from there.
     *
     * Absolute px rather than a viewport fraction: a vh-based trigger drifts with
     * screen height and would let the badge cross the links on tall displays.
     */
    const SCROLL_SOLID_AT = 68;
    const onScroll = () => setScrolledPast(window.scrollY >= SCROLL_SOLID_AT);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [solidTop]);

  useEffect(() => {
    if (solidTop) {
      document.body.removeAttribute("data-nav");
      return;
    }
    document.body.setAttribute("data-nav", "overlay");
    return () => {
      document.body.removeAttribute("data-nav");
    };
  }, [solidTop]);

  const headerClass =
    "header " +
    (solidTop
      ? "header--solid"
      : "header--overlay" + (scrolledPast ? " header--overlay-solid" : ""));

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
            <Link href={l("/")} style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "12px" }}>
              {/* Two files because the artwork is a full lockup: logo.jpg keeps the
                  original colours on its white plate for the solid-bar pages, while
                  logo-lockup-light.webp is the same mark with the wordmark knocked out
                  to white on transparent pixels for the overlay bar. A black wordmark
                  would be invisible over the dark hero. */}
              <Image
                src={solidTop ? "/logo.jpg" : "/logo-lockup-light.webp"}
                alt="Lelion Wiper — Professional Wiper Blade Manufacturer"
                width={130}
                height={46}
                priority
                className="header-logo"
              />
              {/* The lockup already carries 雷利欧 and LELION, so only the strapline is
                  rendered as live text — a matching title would print LELION twice. */}
              <span className="header-subtitle">Autoparts Manufacturer</span>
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
          {/* Right-hand group: search, quote CTA and language. A sibling of .nav rather than a child, so the link row keeps its own space instead of being pushed against these three controls. */}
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
              <Link href={l("/contact")} className="nav-cta">{t.navGetQuote}</Link>
              <select value={lang} onChange={(e) => handleLangChange(e.target.value as Locale)} aria-label={langAria[lang]} className="lang-select">
                <option value="en">English</option><option value="es">Español</option><option value="ru">Русский</option><option value="fr">Français</option><option value="de">Deutsch</option><option value="zh">中文</option>
              </select>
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
