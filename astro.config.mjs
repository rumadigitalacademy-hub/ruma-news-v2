// @ts-check
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import tailwindcss from '@tailwindcss/vite';

// RUMA NEWS website configuration
// Pages are built on request (so new articles from the admin dashboard appear straight away).
export default defineConfig({
  site: 'https://ruma-news-v2.rumadigitalacademy.workers.dev',
  output: 'server',
  adapter: cloudflare(),
  trailingSlash: 'never',
  vite: {
    plugins: [tailwindcss()],
  },
});
