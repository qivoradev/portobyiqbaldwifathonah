"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type Language = "id" | "en";

interface LanguageContextValue {
  lang: Language;
  mounted: boolean;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
}

const STORAGE_KEY = "iqbaldf-lang";

const LanguageContext = createContext<LanguageContextValue>({
  lang: "id",
  mounted: false,
  setLang: () => {},
  toggleLang: () => {},
});

export function useLanguage() {
  return useContext(LanguageContext);
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>("id");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored === "en" || stored === "id") {
        setLangState(stored);
        document.documentElement.lang = stored;
      }
    } catch {
      // Ignore storage access errors
    }
    setMounted(true);
  }, []);

  const setLang = useCallback((next: Language) => {
    setLangState(next);
    document.documentElement.lang = next;
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const toggleLang = useCallback(() => {
    setLang(lang === "id" ? "en" : "id");
  }, [lang, setLang]);

  return (
    <LanguageContext.Provider value={{ lang, mounted, setLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
}
