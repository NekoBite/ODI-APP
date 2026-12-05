import { useMemo } from 'react';
import { getLocales } from 'expo-localization';
import {
  dictionaries,
  fallbackLocale,
  type Locale,
  type TranslationKey,
} from '../locales';

/**
 * Match device language codes against the supported set declared in locales/.
 * Device order comes from the OS; this function does not invent a priority.
 */
export function resolveLocale(
  languageCodes: readonly (string | null | undefined)[],
): Locale {
  const supported = Object.keys(dictionaries) as Locale[];

  for (const code of languageCodes) {
    if (!code) continue;
    const base = code.toLowerCase().split('-')[0];
    const matched = supported.find((locale) => locale === base);
    if (matched) return matched;
  }

  return fallbackLocale;
}

export function getDeviceLocale(): Locale {
  return resolveLocale(getLocales().map((entry) => entry.languageCode));
}

export function createTranslator(locale: Locale) {
  const table = dictionaries[locale] as Record<string, string>;
  const fallback = dictionaries[fallbackLocale] as Record<string, string>;

  return (key: TranslationKey): string => table[key] ?? fallback[key] ?? key;
}

export function useI18n() {
  const locale = useMemo(() => getDeviceLocale(), []);
  const t = useMemo(() => createTranslator(locale), [locale]);

  return { locale, t };
}
