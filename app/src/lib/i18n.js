// Bilingual UI & data helper. English ('en', LTR) is the default; Arabic ('ar', RTL) is the secondary language.
export const DEFAULT_LANG = 'en';
export const LANGS = ['en', 'ar'];

let currentLang = DEFAULT_LANG;

export const normalizeLang = lang => (lang === 'ar' ? 'ar' : 'en');
export const getLang = () => currentLang;
export const isAr = () => currentLang === 'ar';
export const dir = () => (currentLang === 'ar' ? 'rtl' : 'ltr');
export const tr = (en, ar) => (currentLang === 'ar' ? ar : en);

export function setLangCache(lang) {
  currentLang = normalizeLang(lang);
  return currentLang;
}

export function applyLang(lang) {
  const next = setLangCache(lang);
  if (typeof document !== 'undefined') {
    document.documentElement.lang = next;
    document.documentElement.dir = next === 'ar' ? 'rtl' : 'ltr';
    document.title = next === 'ar' ? 'سنيور — مذاكرة يوم بيوم' : 'Senior — Day-by-Day Study';
  }
  return next;
}
