import React, { createContext, useContext, useEffect, useState } from 'react';
import { LANG_PATH, SEO } from '../seo';
import { Language, TranslationSchema, translations } from './translations';

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: TranslationSchema;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = 'raad_website_lang';

export function LanguageProvider({
  children,
  initialLang,
}: {
  children: React.ReactNode;
  initialLang: Language;
}) {
  // The address decides the first language: / is English, /so/ is Somali.
  const [lang, setLangState] = useState<Language>(initialLang);

  const setLang = (next: Language) => {
    setLangState(next);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, next);
      window.history.replaceState(null, '', LANG_PATH[next] + window.location.hash);
    }
  };

  const toggleLang = () => setLang(lang === 'en' ? 'so' : 'en');

  // A returning visitor who chose Somali gets Somali on the home address too.
  useEffect(() => {
    if (initialLang === 'en' && window.localStorage.getItem(STORAGE_KEY) === 'so') setLang('so');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = SEO[lang].title;
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t: translations[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
