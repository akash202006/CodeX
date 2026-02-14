import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: { translation: { findWorker: 'Find worker near me', emergency: 'Emergency 24x7', bookNow: 'Book Now' } },
  hi: { translation: { findWorker: 'Paas ke worker dhoondho', emergency: 'Emergency 24x7', bookNow: 'Abhi Book Karein' } }
};

i18n.use(initReactI18next).init({
  compatibilityJSON: 'v3',
  resources,
  lng: 'en',
  fallbackLng: 'en',
  interpolation: { escapeValue: false }
});

export default i18n;
