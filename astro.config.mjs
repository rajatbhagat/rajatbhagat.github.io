// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://rajatbhagat.github.io',
  integrations: [sitemap()],
  redirects: {
    '/experience/': '/about/',
    '/chat/': '/ask-my-resume/',
  },
});
