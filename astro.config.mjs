
// @ts-check
import { defineConfig } from 'astro/config';
import netlify from '@astrojs/netlify';
import tailwindcss from '@tailwindcss/vite';

// RUMA NEWS website configuration
export default defineConfig({
  site: 'https://jazzy-jelly-49095b.netlify.app',
  adapter: netlify(),
  trailingSlash: 'never',
  vite: {
    plugins: [tailwindcss()],
  },
});
