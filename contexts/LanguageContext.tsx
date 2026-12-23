import { readItem, writeItem } from '../lib/storage';
import React, { createContext, useContext, useState, useEffect } from 'react';
import { translations } from '../translations';

export type Language = 'fa' | 'en' | 'ar' | 'tr' | 'de' | 'fr' | 'es' | 'ru' | 'zh' | 'it';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (path: string) => string;
  dir: 'rtl' | 'ltr';
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const RTL_LANGUAGES = ['fa', 'ar'];

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      const requested = new URLSearchParams(window.location.search).get('lang');
      if (requested && translations[requested]) return requested as Language;
      const saved = readItem('mahdiyar_lang');
      if (saved && translations[saved]) return saved as Language;
    }
    return 'fa';
  });

  const dir = RTL_LANGUAGES.includes(language) ? 'rtl' : 'ltr';

  useEffect(() => {
    writeItem('mahdiyar_lang', language);
    document.documentElement.lang = language;
    document.documentElement.dir = dir;
  }, [language, dir]);

  const t = (path: string): string => {
    const keys = path.split('.');
    let current: unknown = translations[language];
    
    // Fallback chain: Current Language -> FA -> EN -> Key
    const fallbacks = [language, 'fa', 'en'];
    
    for (const lang of fallbacks) {
      current = translations[lang];
      let found = true;
      for (const key of keys) {
        if (current && typeof current === 'object' && key in current) {
          current = (current as Record<string, unknown>)[key];
        } else {
          found = false;
          break;
        }
      }
      if (found && typeof current === 'string') return current;
    }

    return path; // Return key if not found anywhere
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, dir }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
