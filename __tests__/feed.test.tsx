import { act, renderHook, waitFor } from '@testing-library/react-native';
import { filterByTopic, toggleInSet } from '../lib/feed/filter';
import { createMockSource } from '../lib/feed/mockArticles';
import type { ArticleSource } from '../lib/feed/types';
import { useFeed } from '../lib/feed/useFeed';
import { dictionaries } from '../locales';

describe('mock article source', () => {
  it('returns only cards in the requested language, newest first', async () => {
    const articles = await createMockSource(0).fetchArticles('en');
    expect(articles.length).toBeGreaterThan(1);
    expect(articles.every((a) => a.locale === 'en')).toBe(true);
    const times = articles.map((a) => a.publishedAt);
    expect(times).toEqual([...times].sort().reverse());
  });

  it('has a sponsored card flagged so the UI can label it', async () => {
    const articles = await createMockSource(0).fetchArticles('en');
    expect(articles.some((a) => a.isSponsored)).toBe(true);
  });

  it('has cards for every supported language and a label for every topic', async () => {
    const source = createMockSource(0);
    for (const locale of Object.keys(dictionaries) as (keyof typeof dictionaries)[]) {
      const articles = await source.fetchArticles(locale);
      expect(articles.length).toBeGreaterThan(0);
      for (const a of articles) {
        expect(`topic.${a.topic}` in dictionaries[locale]).toBe(true);
      }
    }
  });
});

describe('useFeed', () => {
  it('goes loading -> ready', async () => {
    const source = createMockSource(20);
    const { result } = await renderHook(() => useFeed(source, 'en'));
    expect(result.current.status).toBe('loading');
    await waitFor(() => expect(result.current.status).toBe('ready'));
    expect(result.current.articles.length).toBeGreaterThan(0);
  });

  it('shows an error, then recovers on retry', async () => {
    let fail = true;
    const source: ArticleSource = {
      fetchArticles: async () => {
        if (fail) throw new Error('offline');
        return [];
      },
    };
    const { result } = await renderHook(() => useFeed(source, 'en'));
    await waitFor(() => expect(result.current.status).toBe('error'));
    fail = false;
    await act(async () => result.current.retry());
    await waitFor(() => expect(result.current.status).toBe('ready'));
  });

  it('keeps existing cards when a pull-to-refresh fails', async () => {
    let fail = false;
    const base = createMockSource(0);
    const source: ArticleSource = {
      fetchArticles: async (l) => {
        if (fail) throw new Error('offline');
        return base.fetchArticles(l);
      },
    };
    const { result } = await renderHook(() => useFeed(source, 'en'));
    await waitFor(() => expect(result.current.status).toBe('ready'));
    const count = result.current.articles.length;
    fail = true;
    await act(async () => {
      await result.current.refresh();
    });
    expect(result.current.status).toBe('ready');
    expect(result.current.articles).toHaveLength(count);
    expect(result.current.refreshing).toBe(false);
  });
});

describe('feed helpers', () => {
  it('filters by topic and returns everything for null', async () => {
    const articles = await createMockSource(0).fetchArticles('en');
    expect(filterByTopic(articles, null)).toHaveLength(articles.length);
    const tech = filterByTopic(articles, 'tech');
    expect(tech.length).toBeGreaterThan(0);
    expect(tech.every((a) => a.topic === 'tech')).toBe(true);
    expect(filterByTopic(articles, 'sports')).toEqual([]);
  });

  it('toggles set membership without mutating the original', () => {
    const base: ReadonlySet<string> = new Set(['a']);
    const added = toggleInSet(base, 'b');
    expect([...added].sort()).toEqual(['a', 'b']);
    expect([...base]).toEqual(['a']);
    expect(toggleInSet(added, 'a').has('a')).toBe(false);
  });
});
