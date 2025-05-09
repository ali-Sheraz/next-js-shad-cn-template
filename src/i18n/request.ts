import { getRequestConfig } from 'next-intl/server';

export default getRequestConfig(async ({ locale }) => ({
  locale, // Add the locale property
  messages: {
    en: (await import('../locale/en/en.json')).default,
    ar: (await import('../locale/ar/ar.json')).default
  }
}));