export const locales = ['en', 'sq', 'de', 'it', 'pl', 'ru'] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'en';

export const localeNames: Record<Locale, string> = {
  en: 'English',
  sq: 'Shqip',      // Albanian
  de: 'Deutsch',    // German
  it: 'Italiano',   // Italian
  pl: 'Polski',     // Polish
  ru: 'Русский',    // Russian
};

export const localeFlags: Record<Locale, string> = {
  en: '🇬🇧',
  sq: '🇦🇱',
  de: '🇩🇪',
  it: '🇮🇹',
  pl: '🇵🇱',
  ru: '🇷🇺',
};
