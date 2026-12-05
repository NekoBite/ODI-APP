import { useCallback, useEffect, useState } from 'react';
import type { Locale } from '../../locales';
import type { Article, ArticleSource } from './types';

export type FeedStatus = 'loading' | 'ready' | 'error';

export function useFeed(source: ArticleSource, locale: Locale) {
  const [articles, setArticles] = useState<Article[]>([]);
  const [status, setStatus] = useState<FeedStatus>('loading');
  const [refreshing, setRefreshing] = useState(false);
  // Bumping this re-runs the initial load (used by retry).
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;
    source.fetchArticles(locale).then(
      (result) => {
        if (cancelled) return;
        setArticles(result);
        setStatus('ready');
      },
      () => {
        if (!cancelled) setStatus('error');
      },
    );
    return () => {
      cancelled = true;
    };
  }, [source, locale, attempt]);

  const refresh = useCallback(async () => {
    setRefreshing(true);
    try {
      setArticles(await source.fetchArticles(locale));
      setStatus('ready');
    } catch {
      // Keep the cards already on screen; a failed refresh must not wipe the feed.
      setStatus((prev) => (prev === 'ready' ? 'ready' : 'error'));
    } finally {
      setRefreshing(false);
    }
  }, [source, locale]);

  const retry = useCallback(() => {
    setStatus('loading');
    setAttempt((n) => n + 1);
  }, []);

  return { articles, status, refreshing, refresh, retry };
}
