'use client';

import { useState, useEffect, useCallback } from 'react';
import { translations, type Language } from './translations';

// Глобальный объект для хранения подписчиков
const listeners: Set<() => void> = new Set();

// Получаем язык из localStorage СРАЗУ при импорте модуля (до первого рендера)
function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'ru';
  const saved = localStorage.getItem('microstep-language') as Language;
  if (saved && ['ru', 'en', 'kz'].includes(saved)) {
    return saved;
  }
  return 'ru';
}

const INITIAL_LANG = getInitialLanguage();

export function useLanguage() {
  const [language, setLanguageState] = useState<Language>(INITIAL_LANG);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('microstep-language') as Language;
    if (saved && ['ru', 'en', 'kz'].includes(saved)) {
      setLanguageState(saved);
    }
  }, []);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('microstep-language', lang);
    document.documentElement.lang = lang;
    // Уведомляем всех подписчиков об изменении
    listeners.forEach(listener => listener());
  }, []);

  const toggleDropdown = () => setIsDropdownOpen(prev => !prev);
  const t = translations[language];

  return { language, setLanguage, isDropdownOpen, toggleDropdown, t };
}

// Функция для подписки на изменения языка
export function subscribeToLanguageChanges(callback: () => void) {
  listeners.add(callback);
  return () => listeners.delete(callback);
}
