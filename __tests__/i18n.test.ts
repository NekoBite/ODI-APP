import { createTranslator, resolveLocale } from '../lib/i18n';
import { dictionaries, fallbackLocale } from '../locales';

describe('locale resolution', () => {
  it('uses the device order and matches language subcodes', () => {
    expect(resolveLocale(['zh-Hans-CN', 'en-US'])).toBe('zh');
    expect(resolveLocale(['th-TH', 'en'])).toBe('th');
    expect(resolveLocale(['en-GB', 'th'])).toBe('en');
  });

  it('falls back to the configured default when no language is supported', () => {
    expect(resolveLocale(['fr-FR', 'ja-JP'])).toBe(fallbackLocale);
    expect(resolveLocale([])).toBe(fallbackLocale);
  });
});

describe('dictionaries', () => {
  it('keeps the same key set in all three languages', () => {
    const englishKeys = Object.keys(dictionaries.en).sort();

    for (const table of Object.values(dictionaries)) {
      expect(Object.keys(table).sort()).toEqual(englishKeys);
    }
  });

  it('has no empty user-visible strings', () => {
    for (const table of Object.values(dictionaries)) {
      for (const value of Object.values(table)) {
        expect(value.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it('translates a known key', () => {
    expect(createTranslator('en')('tabs.home')).toBe('Home');
  });
});
