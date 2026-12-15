import type { APIRoute } from 'astro';
import { sortedArticles } from '../data/articles';
import { CATEGORIES } from '../config/categories';

// XML sitemap built at deploy time: /sitemap.xml
// Includes only public pages and published articles. Drafts and sample articles are left out.
const STATIC_PAGES = [
  '/', '/news', '/about', '/contact', '/editorial-policy', '/privacy-policy',
  '/terms', '/disclaimer', '/advertise', '/civil-servants-welfare', '/allowance-tracker',
];

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const GET: APIRoute = async ({ site }) => {
  const base = site ?? new URL('http://localhost:4321');
  const abs = (path: string) => new URL(path, base).toString();
  const articles = (await sortedArticles()).filter((a) => !a.sample);

  const urls: { loc: string; lastmod?: string }[] = [
    ...STATIC_PAGES.map((p) => ({ loc: abs(p) })),
    ...CATEGORIES.map((c) => ({ loc: abs(`/category/${c.slug}`) })),
    ...articles.map((a) => ({
      loc: abs(`/news/${a.slug}`),
      lastmod: (a.updatedAt ?? a.publishedAt).slice(0, 10),
    })),
  ];

  const body =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls
      .map((u) => `  <url><loc>${esc(u.loc)}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`)
      .join('\n') +
    `\n</urlset>\n`;

  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
