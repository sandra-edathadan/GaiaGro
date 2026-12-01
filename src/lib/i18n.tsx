import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type Language = "en" | "ar";

type LanguageContextValue = {
  language: Language;
  direction: "ltr" | "rtl";
  setLanguage: (language: Language) => void;
  tx: (english: string, arabic: string) => string;
  formatDate: (timestamp: number, options?: Intl.DateTimeFormatOptions) => string;
  formatNumber: (value: number, options?: Intl.NumberFormatOptions) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");

  useEffect(() => {
    if (window.localStorage.getItem("gaiagro-language") === "ar") setLanguage("ar");
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    window.localStorage.setItem("gaiagro-language", language);
  }, [language]);

  const tx = useCallback((english: string, arabic: string) => language === "ar" ? arabic : english, [language]);
  const formatDate = useCallback((timestamp: number, options?: Intl.DateTimeFormatOptions) => {
    return new Intl.DateTimeFormat(language === "ar" ? "ar-AE" : "en-GB", {
      day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Dubai", ...options,
    }).format(timestamp);
  }, [language]);
  const formatNumber = useCallback((value: number, options?: Intl.NumberFormatOptions) => {
    return new Intl.NumberFormat(language === "ar" ? "ar-AE" : "en-GB", options).format(value);
  }, [language]);

  const value = useMemo(() => ({
    language, direction: language === "ar" ? "rtl" as const : "ltr" as const,
    setLanguage, tx, formatDate, formatNumber,
  }), [language, tx, formatDate, formatNumber]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useI18n() {
  const value = useContext(LanguageContext);
  if (!value) throw new Error("useI18n outside LanguageProvider");
  return value;
}
