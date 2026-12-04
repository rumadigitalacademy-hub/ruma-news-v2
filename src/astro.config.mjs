// @ts-check
import { defineConfig } from 'astro/config';
import netlify from '@astrojs/netlify';
import tailwindcss from '@tailwindcss/vite';

// Default output mode is "static": public pages are pre-built HTML (fast, free-tier friendly).
// The Netlify adapter is installed now so that, in Stage 3, the /admin pages and API routes
// can opt in to server rendering with `export const prerender = false;`.
export default defineConfig({
  site: process.env.SITE_URL || 'https://example.netlify.app',
  adapter: netlify(),
  trailingSlash: 'never',
  vite: {
    plugins: [tailwindcss()],
  },
});
