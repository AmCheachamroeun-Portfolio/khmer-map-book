import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { enCommon } from '@/locales/en/common';
import { kmCommon } from '@/locales/km/common';
import { loadPrefsSafe } from '@/services/storage';

const initialLng = typeof window !== 'undefined' ? loadPrefsSafe().language : 'en';

void i18n.use(initReactI18next).init({
  resources: {
    en: { common: enCommon },
    km: { common: kmCommon },
  },
  lng: initialLng,
  fallbackLng: 'en',
  defaultNS: 'common',
  interpolation: {
    escapeValue: false,
  },
  react: {
    useSuspense: false,
  },
});

export default i18n;
