import { getCollection, type CollectionEntry } from 'astro:content';
import { SUPABASE_URL, SUPABASE_KEY } from '../config/supabase';
import { fetchDbArticles } from '../lib/db-articles';

// Number of articles per page on /news
export const PAGE_SIZE = 12;

// Categories that need a visible "Sources and verification" section
export const GOVERNMENT_CATEGORIES = [
  'civil-servants-welfare-and-allowances',
  'government-circulars-and-policies',
];

export interface ArticleSource {
  title: string;
  url: string;
  organisation?: string;
  date?: string;
}

export interface Article {
  slug: string;
  source: 'file' | 'db'; // 'file' = Markdown file in the website, 'db' = written in the admin dashboard
  html?: string; // ready-made safe HTML (only for 'db' articles)
  title: string;
  excerpt: string;
  category: string;
  author: string;
  image?: string;
  imageAlt?: string;
  publishedAt: string; // ISO date
  updatedAt?: string;
  featured: boolean;
  recommended: boolean;
  sample: boolean;
  tags: string[];
  seoTitle?: string;
  seoDescription?: string;
  sources: ArticleSource[];
  verificationStatus?: string;
  announcementDate?: string;
  body: string;
}

export const toArticle = (entry: CollectionEntry<'articles'>): Article => {
  const d = entry.data;
  return {
    slug: entry.id,
    source: 'file',
    title: d.title,
    excerpt: d.excerpt,
    category: d.category,
    author: d.author,
    image: d.image,
    imageAlt: d.imageAlt,
    publishedAt: d.publishedAt.toISOString(),
    updatedAt: d.updatedAt?.toISOString(),
    featured: d.featured,
    recommended: d.recommended,
    sample: d.sample,
    tags: d.tags,
    seoTitle: d.seoTitle,
    seoDescription: d.seoDescription,
    sources: d.sources.map((s) => ({
      title: s.title,
      url: s.url,
      organisation: s.organisation,
      date: s.date?.toISOString(),
    })),
    verificationStatus: d.verificationStatus,
    announcementDate: d.announcementDate?.toISOString(),
    body: entry.body ?? '',
  };
};

// All published articles (drafts are never included), newest first.
// Articles written in the admin dashboard (Supabase) and Markdown files are combined.
// If both use the same web address, the dashboard version wins.
export async function sortedArticles(): Promise<Article[]> {
  const [entries, dbArticles] = await Promise.all([
    getCollection('articles', ({ data }) => !data.draft),
    fetchDbArticles(SUPABASE_URL, SUPABASE_KEY),
  ]);
  const bySlug = new Map<string, Article>();
  for (const a of entries.map(toArticle)) bySlug.set(a.slug, a);
  for (const a of dbArticles) bySlug.set(a.slug, a);
  return [...bySlug.values()].sort((a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt));
}

export async function articlesIn(categorySlug: string): Promise<Article[]> {
  return (await sortedArticles()).filter((a) => a.category === categorySlug);
}

// Related = same category (strongest) plus shared tags.
export async function relatedArticles(article: Article, limit = 3): Promise<Article[]> {
  const all = (await sortedArticles()).filter((a) => a.slug !== article.slug);
  return all
    .map((a) => ({
      a,
      score: (a.category === article.category ? 2 : 0) + a.tags.filter((t) => article.tags.includes(t)).length,
    }))
    .filter((s) => s.score > 0)
    .sort((p, q) => q.score - p.score || +new Date(q.a.publishedAt) - +new Date(p.a.publishedAt))
    .slice(0, limit)
    .map((s) => s.a);
}

export const readingTime = (text: string): number => {
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
};

// Plain text version of Markdown, used by the search index.
export const stripMarkdown = (md: string): string =>
  md
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/-{2,}/g, ' ')
    .replace(/[#*_>`|~]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-NG', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
