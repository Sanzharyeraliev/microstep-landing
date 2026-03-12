'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../../utils/useLanguage';
import { translations, type Language } from '../../utils/translations';

export default function LanguageSwitcher() {
  const { language, setLanguage, isDropdownOpen, toggleDropdown } = useLanguage();

  const languages: { code: Language; flag: string }[] = [
    { code: 'ru', flag: '🇷🇺' },
    { code: 'en', flag: '🇺🇸' },
    { code: 'kz', flag: '🇰🇿' },
  ];

  const currentLang = languages.find(l => l.code === language);

  const handleLanguageChange = (code: Language) => {
    setLanguage(code);
    toggleDropdown();
    // Принудительно обновляем страницу для применения переводов
    window.location.reload();
  };

  return (
    <div className="relative">
      <button
        onClick={toggleDropdown}
        className="btn btn-ghost btn-sm normal-case"
      >
        <span className="text-lg">{currentLang?.flag}</span>
        <span className="hidden sm:inline">{language.toUpperCase()}</span>
        <svg
          className={`w-4 h-4 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      <AnimatePresence>
        {isDropdownOpen && (
          <>
            <div
              className="fixed inset-0 z-10"
              onClick={() => isDropdownOpen && toggleDropdown()}
            />
            <motion.ul
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute right-0 mt-2 w-40 bg-base-100 rounded-lg shadow-xl z-20 overflow-hidden border border-base-300"
            >
              {languages.map(({ code, flag }) => (
                <li key={code}>
                  <button
                    onClick={() => handleLanguageChange(code)}
                    className={`w-full px-4 py-3 text-left hover:bg-base-200 transition-colors flex items-center gap-3 ${
                      language === code ? 'bg-base-200' : ''
                    }`}
                  >
                    <span className="text-xl">{flag}</span>
                    <span className="font-medium">{translations[code].lang[code]}</span>
                  </button>
                </li>
              ))}
            </motion.ul>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
