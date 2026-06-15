import React from 'react';
import { useLanguage } from '../../hooks/useLanguage.js';
// Switches the UI between English and Bengali (বাংলা)
export default function LanguageToggle() {
  const { lang, setLang } = useLanguage();
  return (
    <button
      className="lang-toggle"
      onClick={() => setLang(lang === 'en' ? 'bn' : 'en')}
      aria-label="Toggle language"
    >
      {lang === 'en' ? 'বাং' : 'EN'}
    </button>
  );
}
