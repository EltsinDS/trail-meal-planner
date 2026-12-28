"use client";

import { createContext, useContext, useEffect, type PropsWithChildren } from "react";
import { useLocalStorageState } from "./hooks/useLocalStorageState";
import { en, ru, type Language } from "./messages";

type Locale = { language: Language; setLanguage: (language: Language) => void; t: typeof ru };
const LanguageContext = createContext<Locale | null>(null);

export function LanguageProvider({ children }: PropsWithChildren) {
  const { value, setValue } = useLocalStorageState<Language>("trail_interface_language", "ru");
  const language = value === "en" ? "en" : "ru";
  const t = language === "en" ? en : ru;
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage: setValue, t }}>
      <title>{t.title}</title>
      <meta name="description" content={t.tagline} />
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const locale = useContext(LanguageContext);
  if (!locale) throw Error("LanguageProvider is missing");
  return locale;
}
