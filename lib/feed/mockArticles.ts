import type { Locale } from '../../locales';
import type { Article, ArticleSource } from './types';

// [ASSUMPTION] Placeholder cards for the POC. Not real news; sources point at example.com.
// Thai and Chinese text is a draft and needs native-speaker review (see docs/i18n.md).
const articles: Article[] = [
  {
    id: 'mock-en-1',
    locale: 'en',
    headline: 'Local cat becomes mayor, council unbothered',
    summary: 'A town voted a cat into a ceremonial role. Officials say the budget impact is zero.',
    plainSummary:
      'A town held a symbolic vote naming a cat as honorary mayor. The role has no legal powers.',
    imageUrl: null,
    sourceUrl: 'https://example.com/mock/cat-mayor',
    topic: 'culture',
    isSponsored: false,
    publishedAt: '2026-12-05T06:00:00Z',
  },
  {
    id: 'mock-en-2',
    locale: 'en',
    headline: 'New phone drops, battery still the main character',
    summary: 'Reviewers say the headline feature is a battery that lasts two days.',
    plainSummary: 'A new phone model was released. Early reviews report about two days of battery.',
    imageUrl: null,
    sourceUrl: 'https://example.com/mock/phone',
    topic: 'tech',
    isSponsored: false,
    publishedAt: '2026-12-05T05:00:00Z',
  },
  {
    id: 'mock-en-3',
    locale: 'en',
    headline: 'Sponsored: a snack brand wants you to try a new flavor',
    summary: 'Paid placement from a snack company introducing a limited flavor.',
    plainSummary: 'This is a paid advertisement for a limited-edition snack flavor.',
    imageUrl: null,
    sourceUrl: 'https://example.com/mock/snack',
    topic: 'money',
    isSponsored: true,
    publishedAt: '2026-12-05T04:00:00Z',
  },
  {
    id: 'mock-th-1',
    locale: 'th',
    headline: 'แมวได้เป็นนายกเทศมนตรี สภาไม่ติดใจ',
    summary: 'เมืองหนึ่งโหวตให้แมวรับตำแหน่งกิตติมศักดิ์ เจ้าหน้าที่ระบุว่าไม่กระทบงบประมาณ',
    plainSummary: 'เมืองหนึ่งจัดการลงคะแนนเชิงสัญลักษณ์ให้แมวเป็นนายกเทศมนตรีกิตติมศักดิ์ ตำแหน่งนี้ไม่มีอำนาจตามกฎหมาย',
    imageUrl: null,
    sourceUrl: 'https://example.com/mock/cat-mayor',
    topic: 'culture',
    isSponsored: false,
    publishedAt: '2026-12-05T06:00:00Z',
  },
  {
    id: 'mock-zh-1',
    locale: 'zh',
    headline: '一只猫当上市长，议会表示没意见',
    summary: '某小镇投票让一只猫担任荣誉职务，官方称不会产生任何预算。',
    plainSummary: '某小镇举行象征性投票，推选一只猫为荣誉市长。该职位没有法定权力。',
    imageUrl: null,
    sourceUrl: 'https://example.com/mock/cat-mayor',
    topic: 'culture',
    isSponsored: false,
    publishedAt: '2026-12-05T06:00:00Z',
  },
];

export function createMockSource(delayMs = 400): ArticleSource {
  return {
    async fetchArticles(locale: Locale) {
      await new Promise((resolve) => setTimeout(resolve, delayMs));
      return articles
        .filter((a) => a.locale === locale)
        .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
    },
  };
}
