export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  category: string; // category slug
  author: string;
  image?: string;
  imageAlt?: string;
  publishedAt: string; // ISO date
  updatedAt?: string;
}

// Stage 1 intentionally contains NO articles: no invented news.
// Stage 2 adds clearly-labelled sample articles; Stage 3 replaces this file with the Supabase database.
export const ARTICLES: Article[] = [];

export const sortedArticles = () =>
  [...ARTICLES].sort((a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt));

export const articlesIn = (categorySlug: string) =>
  sortedArticles().filter((a) => a.category === categorySlug);

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-NG', { year: 'numeric', month: 'long', day: 'numeric' });
