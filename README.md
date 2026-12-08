# RUMA NEWS (Stage 2: Content and Articles)

Tagline: Northern News. Education. Opportunities.
A publication of RUMAPRENEUR DIGITAL SOLUTIONS.

## What this is
An Astro 5 static site (Tailwind CSS v4, Netlify adapter). Articles are Markdown files in
`src/content/articles`, managed with Astro Content Collections. No database is needed yet.

## Adding an article
See `docs/ADDING-ARTICLES.md` and copy `docs/article-template.md`.

## Pages generated automatically
- `/news/<article-file-name>`: every published article
- `/news` and `/news/page/2`, ...: paginated latest news
- `/category/<slug>`: articles per category
- `/search` with `/search-index.json`: browser-side search of titles, summaries, tags and text
- `/sitemap.xml`: public pages and published, non-sample articles only

## Settings
- `src/config/site.ts`: name, contact details, WhatsApp, advertising switch (off)
- `astro.config.mjs`: the live site address
- `public/robots.txt`: update the Sitemap line if the site address changes

## Commands
npm install
npm run dev
npm run build

## Not built yet
Allowance tracker, author profile pages, news archive by date, Supabase, admin dashboard (Stage 3 onward).
Advertising stays disabled; no AdSense publisher ID is set.
