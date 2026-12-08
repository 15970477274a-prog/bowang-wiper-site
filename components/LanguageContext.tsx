"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { Locale } from "../app/translations";

interface LanguageContextType {
  lang: Locale;
  setLang: (lang: Locale) => void;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: "en",
  setLang: () => {},
});

export function LanguageProvider({ children, initialLang = "en" }: { children: ReactNode; initialLang?: Locale }) {
  const [lang, setLangState] = useState<Locale>(initialLang);

  // The URL is the single source of truth for the language: /en renders English,
  // /zh renders Chinese, and nothing in storage is allowed to override that.
  //
  // This used to read a `lelion_lang` value out of localStorage and apply it when
  // it differed from the URL locale, so a visitor whose browser had once been on
  // /zh kept seeing a Chinese header and footer on /en — including after the root
  // was pinned to English. localStorage is still written on switch (see below) so
  // a future feature can use it, but it is no longer read back here.
  const setLang = (newLang: Locale) => {
    setLangState(newLang);
    try {
      localStorage.setItem("lelion_lang", newLang);
    } catch {
      // Storage can be unavailable (private mode, blocked cookies); the URL still
      // carries the language, so a failed write must not break the switch.
    }
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}