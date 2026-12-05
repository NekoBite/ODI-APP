import type { Locale } from '../../locales';

export type ArticleTopic = 'world' | 'tech' | 'culture' | 'sports' | 'money';

/** Mirrors the `public.articles` table (backend migration 003). */
export interface Article {
  id: string;
  locale: Locale;
  headline: string;
  summary: string;
  plainSummary: string;
  imageUrl: string | null;
  sourceUrl: string;
  topic: ArticleTopic;
  isSponsored: boolean;
  publishedAt: string;
}

export interface ArticleSource {
  /** Newest first, only cards in the given language. */
  fetchArticles(locale: Locale): Promise<Article[]>;
}
