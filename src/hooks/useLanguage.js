import { useState, useEffect } from 'react';

// Manages UI language state (English / Bengali) and loads translation strings
export function useLanguage() {
  const [lang, setLangState] = useState(() => localStorage.getItem('fs_lang') || 'bn');
  const [strings, setStrings] = useState({});

  function setLang(l) {
    setLangState(l);
    localStorage.setItem('fs_lang', l);
  }

  useEffect(() => {
    fetch(`/locales/${lang}.json`)
      .then((r) => r.json())
      .then(setStrings)
      .catch(() => {});
  }, [lang]);

  function t(key) { return strings[key] ?? key; }

  return { lang, setLang, t };
}
