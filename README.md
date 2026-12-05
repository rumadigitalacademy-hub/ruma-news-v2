# RUMA NEWS — Stage 1 (Foundation and Design)

Tagline: Northern News. Education. Opportunities.
A publication of RUMAPRENEUR DIGITAL SOLUTIONS.

## Architecture decisions

- **Astro 5, default `static` output** for all public pages: fast, cheap, free-tier friendly.
- **`@astrojs/netlify` adapter installed now.** Astro's docs say that with an adapter you can add `export const prerender = false` to individual pages or endpoints and render only those on demand, while the rest stays static. Stage 3 uses this for `/admin` and API routes. A static-only deploy could NOT run authenticated publishing, which is why the adapter is in place from the start.
- **Tailwind CSS v4** through the `@tailwindcss/vite` plugin. Brand colours are defined in `src/styles/global.css`.
- **No articles in Stage 1.** `src/data/articles.ts` is empty so nothing is invented. Pages show honest empty states. Stage 2 adds clearly labelled sample articles; Stage 3 moves content to Supabase.
- **Contact form** uses Netlify Forms with a honeypot field. It works only after deploying to Netlify.
- **Ads are off.** `ADS.enabled` is `false` and no publisher ID exists.

## Run it

Needs Node.js 18.20.8 or newer (Node 20 recommended).

```bash
npm install
npm run dev      # local preview
npm run build    # production build into dist/
```

## Configure

1. Copy `.env.example` to `.env` and set `SITE_URL` to your real address.
2. Edit `src/config/site.ts` to add your real email, phone and WhatsApp link.

## Deploy to Netlify (GitHub route)

1. Create a GitHub repository and upload the project files.
2. In Netlify: Add new site, Import an existing project, choose the repo.
3. Build command `npm run build`, publish directory `dist` (also set in `netlify.toml`).
4. Add the environment variable `SITE_URL`.
5. Deploy.

## Not built yet

Article pages, pagination, sample articles, allowance tracker, archive, author pages (Stage 2). Supabase, admin, login, uploads (Stage 3). Sitemap, structured data, AdSense code, ads.txt (Stage 4). Testing and live deployment (Stage 5).
