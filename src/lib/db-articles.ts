import { renderMarkdown } from './markdown';
import type { Article } from '../data/articles';

// Reads PUBLISHED articles from Supabase (public read-only access, protected by RLS).
// If Supabase is slow, paused or unreachable this returns an empty list, so the site still works
// with the Markdown articles that ship with the website.

const SELECT = [
  'id', 'slug', 'title', 'excerpt', 'body',
  'featured_image_url', 'featured_image_alt',
  'is_featured', 'is_recommended', 'is_sample',
  'seo_title', 'meta_description', 'source_url',
  'verification_status', 'announcement_date',
  'published_at', 'updated_at',
  'categories(slug)', 'authors(name)',
  'article_tags(tags(name))',
  'article_sources(title,organisation,url,source_date,sort_order)',
].join(',');

const TTL_MS = 30_000;
let cache: { at: number; data: Article[] } | null = null;

export function mapRow(r: any): Article | null {
  if (!r || !r.slug || !r.title || !r.published_at) return null;
  const sources = [...(r.article_sources ?? [])]
    .sort((a: any, b: any) => (a.sort_order ?? 0) - (b.sort_order ?? 0))
    .map((s: any) => ({
      title: s.title,
      url: s.url,
      organisation: s.organisation ?? undefined,
      date: s.source_date ? new Date(s.source_date).toISOString() : undefined,
    }));
  // The main source link is shown in the sources box too, unless it is already listed.
  if (r.source_url && !sources.some((s: any) => s.url === r.source_url)) {
    sources.unshift({ title: 'Official source', url: r.source_url, organisation: undefined, date: undefined });
  }
  return {
    slug: r.slug,
    source: 'db',
    title: r.title,
    excerpt: r.excerpt ?? '',
    category: r.categories?.slug ?? '',
    author: r.authors?.name ?? 'RUMA NEWS Desk',
    image: r.featured_image_url ?? undefined,
    imageAlt: r.featured_image_alt || undefined,
    publishedAt: new Date(r.published_at).toISOString(),
    updatedAt: r.updated_at ? new Date(r.updated_at).toISOString() : undefined,
    featured: !!r.is_featured,
    recommended: !!r.is_recommended,
    sample: !!r.is_sample,
    tags: (r.article_tags ?? []).map((t: any) => t?.tags?.name).filter(Boolean),
    seoTitle: r.seo_title ?? undefined,
    seoDescription: r.meta_description ?? undefined,
    sources,
    verificationStatus: r.verification_status ?? undefined,
    announcementDate: r.announcement_date ? new Date(r.announcement_date).toISOString() : undefined,
    body: r.body ?? '',
    html: renderMarkdown(r.body ?? ''),
  };
}

export async function fetchDbArticles(
  url: string,
  key: string,
  fetchImpl: typeof fetch = fetch,
): Promise<Article[]> {
  if (cache && Date.now() - cache.at < TTL_MS) return cache.data;
  try {
    const endpoint =
      `${url}/rest/v1/articles?select=${encodeURIComponent(SELECT)}` +
      `&status=eq.published&order=published_at.desc&limit=500`;
    const res = await fetchImpl(endpoint, {
      headers: { apikey: key, Accept: 'application/json' },
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) throw new Error(`Supabase answered ${res.status}`);
    const rows = (await res.json()) as any[];
    const data = rows.map(mapRow).filter((a): a is Article => a !== null);
    cache = { at: Date.now(), data };
    return data;
  } catch (e) {
    console.warn('Could not read articles from Supabase:', (e as Error).message);
    // Keep showing the last good copy if we have one.
    return cache?.data ?? [];
  }
}
