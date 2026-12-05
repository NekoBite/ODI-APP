import type { Article, ArticleTopic } from './types';

export const topics: readonly ArticleTopic[] = ['world', 'tech', 'culture', 'sports', 'money'];

/** `null` means "all topics". */
export function filterByTopic(articles: Article[], topic: ArticleTopic | null): Article[] {
  return topic ? articles.filter((a) => a.topic === topic) : articles;
}

export function toggleInSet<T>(set: ReadonlySet<T>, value: T): Set<T> {
  const next = new Set(set);
  if (next.has(value)) next.delete(value);
  else next.add(value);
  return next;
}
