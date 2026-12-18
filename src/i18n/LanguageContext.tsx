import React, { createContext, useContext, useEffect, useState } from 'react';

export type AppLanguage = 'fa' | 'en';

export const LANGUAGE_STORAGE_KEY = 'artsy_lang_v1';

interface LanguageContextValue {
  lang: AppLanguage;
  isRtl: boolean;
  setLang: (next: AppLanguage) => void;
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'fa',
  isRtl: true,
  setLang: () => {},
  toggleLang: () => {}
});

function readStoredLanguage(): AppLanguage {
  if (typeof window === 'undefined' || !window.localStorage) {
    return 'fa';
  }
  try {
    const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return stored === 'en' ? 'en' : 'fa';
  } catch {
    return 'fa';
  }
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<AppLanguage>(() => readStoredLanguage());

  const setLang = (next: AppLanguage) => {
    setLangState(next);
    if (typeof window !== 'undefined' && window.localStorage) {
      try {
        window.localStorage.setItem(LANGUAGE_STORAGE_KEY, next);
      } catch {
        // ignore storage quota/privacy errors
      }
    }
  };

  const toggleLang = () => {
    setLang(lang === 'fa' ? 'en' : 'fa');
  };

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'fa' ? 'rtl' : 'ltr';
    document.title =
      lang === 'fa'
        ? 'آرت‌زی | هنر، فرهنگ، تاریخچه'
        : 'ARTSY | Art, Culture & History';
  }, [lang]);

  return (
    <LanguageContext.Provider
      value={{
        lang,
        isRtl: lang === 'fa',
        setLang,
        toggleLang
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}
