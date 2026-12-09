"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { trackInquiry } from "../lib/analytics";
import { homeSections, type HomeSectionsLang } from "../app/data/homeSections";

/**
 * Floating action stack, bottom-right, present on every page.
 *
 * Three contact channels plus a back-to-top control.
 *
 * The buttons are icon-only. Previous versions animated a text label open on
 * hover, which made three circles slide and shove each other every time the
 * pointer crossed them; the icons (speech bubble / envelope / WhatsApp mark) do
 * not need a caption, and each button keeps its aria-label so assistive tech
 * still names it.
 */
export default function WhatsAppFloat() {
  const pathname = usePathname();
  const locale = pathname?.split("/")[1] || "en";
  const hs = homeSections[locale as HomeSectionsLang] || homeSections.en;

  /*
   * Back-to-top only makes sense once there is something above the fold to go
   * back to. One viewport of scroll is the threshold: below that the button
   * would be a decoration, and it would compete with the contact buttons that
   * are the reason this stack exists.
   */
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > window.innerHeight);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    // Respect the OS-level motion preference: animate only when allowed.
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  const items = [
    {
      key: "inquiry",
      href: "/" + locale + "/contact",
      label: hs.floatInquiry,
      source: "float_inquiry" as const,
      cls: "cf-inquiry",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      ),
    },
    {
      key: "email",
      href: "mailto:bwb@bwwiper.com",
      label: hs.floatEmail,
      source: "email_button" as const,
      cls: "cf-email",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="m2 7 10 6 10-6" />
        </svg>
      ),
    },
    {
      key: "whatsapp",
      href: "https://wa.me/8618867886795",
      label: "WhatsApp",
      source: "whatsapp_float" as const,
      cls: "cf-whatsapp",
      icon: (
        <svg width="26" height="26" viewBox="0 0 448 512" fill="currentColor" aria-hidden="true" focusable="false">
          <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.1 0-65.6-8.9-93.3-25.7l-6.7-4.1-69.5 18.3 18.7-67.7-4.5-7.1C51.3 322.2 42.1 289 42.1 254c0-100.1 81.3-181.5 181.6-181.5 48.5 0 94.1 18.9 128.4 53.3 34.3 34.4 53.2 80 53.2 128.4 0 100.2-81.4 181.5-181.4 181.5zm113.8-154.2c-6.2-3.1-36.8-18.1-42.5-20.1-5.7-2-9.8-3.1-13.9 3.1-4.1 6.2-15.8 20.1-19.4 24.1-3.6 4-7.2 4.5-13.4 1.5-6.2-3.1-26.2-9.6-49.9-27.5-18.4-16.4-30.8-36.7-34.4-42.8-3.6-6.2-.4-9.6 2.7-12.7 2.8-2.8 6.2-7.2 9.3-10.8 3.1-3.6 4.1-6.2 6.2-10.3 2-4.1 1-7.7-.5-10.8-1.5-3.1-13.9-33.5-19.1-45.8-5-12.2-10.2-10.5-13.9-10.6-3.6-.1-7.7-.1-11.8-.1-4.1 0-10.8 1.5-16.5 7.7-5.7 6.2-21.6 21.1-21.6 51.5 0 30.4 22.1 59.8 25.2 64 3.1 4.1 43.5 33.2 105.3 59.8 14.7 6.3 26.2 10.1 35.1 13 14.8 2.8 28.2 2.4 38.9 1 11.9-1.5 36.8-4.8 42-9.5 5.1-4.6 5.1-8.7 3.6-10.8-1.5-2.1-5.7-3.1-11.8-6.2z" />
        </svg>
      ),
    },
  ];

  return (
    <div className="contact-float" role="complementary" aria-label="Contact Lelion">
      {showTop ? (
        <button
          type="button"
          className="cf-btn cf-top"
          onClick={scrollToTop}
          aria-label={hs.floatBackToTop}
          title={hs.floatBackToTop}
        >
          <span className="cf-icon">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
              <path d="M12 19V5" />
              <path d="m5 12 7-7 7 7" />
            </svg>
          </span>
        </button>
      ) : null}
      {items.map((item) => {
        // Icon only. aria-label carries the name.
        const inner = <span className="cf-icon">{item.icon}</span>;

        if (item.key === "inquiry") {
          return (
            <Link
              key={item.key}
              href={item.href}
              className={"cf-btn " + item.cls}
              aria-label={item.label}
              onClick={() => trackInquiry({ source: item.source, locale })}
            >
              {inner}
            </Link>
          );
        }

        const external = item.key === "whatsapp";
        return (
          <a
            key={item.key}
            href={item.href}
            className={"cf-btn " + item.cls}
            aria-label={item.label}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            onClick={() => trackInquiry({ source: item.source, locale })}
          >
            {inner}
          </a>
        );
      })}
    </div>
  );
}
