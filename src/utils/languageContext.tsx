'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import type { Language } from './translations';
import { translations } from './translations';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  isDropdownOpen: boolean;
  toggleDropdown: () => void;
  t: typeof translations.ru;
}

export const LanguageContext = createContext<LanguageContextType | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>('ru');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('microstep-language') as Language;
    if (saved && ['ru', 'en', 'kz'].includes(saved)) {
      setLanguageState(saved);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('microstep-language', lang);
    document.documentElement.lang = lang;
  };

  const toggleDropdown = () => setIsDropdownOpen(prev => !prev);
  const t = translations[language];

  return (
    <LanguageContext.Provider value={{ language, setLanguage, isDropdownOpen, toggleDropdown, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    // Return default values for SSR
    return {
      language: 'ru' as Language,
      setLanguage: () => {},
      isDropdownOpen: false,
      toggleDropdown: () => {},
      t: translations.ru,
    };
  }
  return context;
}
