import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { enCommon } from '@/locales/en/common';
import { kmCommon } from '@/locales/km/common';

void i18n.use(initReactI18next).init({
  resources: {
    en: { common: enCommon },
    km: { common: kmCommon },
  },
  lng: 'en',
  fallbackLng: 'en',
  defaultNS: 'common',
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
