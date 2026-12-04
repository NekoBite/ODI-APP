import en from './en/common.json';
import th from './th/common.json';
import zh from './zh/common.json';

// Single source of truth for supported UI languages and the fallback.
// Business code must not declare a locale priority, region, or currency.
export const dictionaries = { en, th, zh };

export type Locale = keyof typeof dictionaries;
export type TranslationKey = keyof typeof en;

export const fallbackLocale: Locale = Object.keys(dictionaries)[0] as Locale;
