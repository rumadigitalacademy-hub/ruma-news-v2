import type { APIRoute } from 'astro';
import { sortedArticles, stripMarkdown, formatDate } from '../data/articles';
import { getCategory } from '../config/categories';

// Static file built at deploy time: /search-index.json
// The search page downloads it and searches titles, excerpts, tags and article text in the browser.
export const GET: APIRoute = async () => {
  const articles = await sortedArticles();
  const items = articles.map((a) => ({
    slug: a.slug,
    title: a.title,
    excerpt: a.excerpt,
    category: getCategory(a.category)?.name ?? '',
    tags: a.tags,
    date: formatDate(a.publishedAt),
    sample: a.sample,
    text: stripMarkdown(a.body).slice(0, 10000),
  }));
  return new Response(JSON.stringify(items), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
