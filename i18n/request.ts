import { getRequestConfig } from 'next-intl/server';
import { locales, type Locale, defaultLocale } from './config';

export default getRequestConfig(async ({ locale }) => {
  console.log('[i18n/request] 🟡 getRequestConfig called with locale:', locale);
  console.log('[i18n/request] 🟡 Available locales:', locales);

  // Use the provided locale or fall back to default
  const finalLocale = locale || defaultLocale;
  console.log('[i18n/request] 🟡 Using locale:', finalLocale);

  // Validate that the locale is valid
  if (!locales.includes(finalLocale as Locale)) {
    console.log('[i18n/request] ⚠️ Invalid locale, using default:', defaultLocale);
    const messages = (await import(`@/messages/${defaultLocale}.json`)).default;
    return { locale: defaultLocale, messages };
  }

  console.log('[i18n/request] ✅ Valid locale, loading messages for:', finalLocale);

  const messages = (await import(`@/messages/${finalLocale}.json`)).default;
  console.log('[i18n/request] ✅ Messages loaded, keys:', Object.keys(messages));

  return {
    locale: finalLocale,
    messages,
  };
});
