import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './en.json';
import vi from './vi.json';

export const languages = [
  { code: 'vi', name: 'Tiếng Việt' },
  { code: 'en', name: 'English' },
] as const;

const KEY = 'lang';
const saved = localStorage.getItem(KEY);

void i18n.use(initReactI18next).init({
  resources: { en: { translation: en }, vi: { translation: vi } },
  lng: languages.some((language) => language.code === saved) ? saved! : 'vi',
  fallbackLng: 'vi',
  interpolation: { escapeValue: false },
});

const applyLanguage = (language: string) => {
  localStorage.setItem(KEY, language);
  document.documentElement.lang = language;
};
applyLanguage(i18n.language);
i18n.on('languageChanged', applyLanguage);

export default i18n;
