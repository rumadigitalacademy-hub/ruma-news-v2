
// @ts-check
import { defineConfig } from 'astro/config';
import netlify from '@astrojs/netlify';
import tailwindcss from '@tailwindcss/vite';

// RUMA NEWS website configuration
export default defineConfig({
  site: 'https://stellular-hotteok-197359.netlify.app',
  adapter: netlify(),
  trailingSlash: 'never',
  vite: {
    plugins: [tailwindcss()],
  },
});
