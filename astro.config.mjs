import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import siteKit from '@ninjainfosys/site-kit/integration';

// Articles are listed in the Insights section of /resources, so only the kit's
// article page is routed: no separate blog listing, tag or page routes.
const articlePages = {
  name: 'eshasan-article-pages',
  hooks: {
    'astro:config:setup': ({ injectRoute }) =>
      injectRoute({ pattern: '/blog/[slug]', entrypoint: './node_modules/@ninjainfosys/site-kit/src/pages/blog/[slug].astro' }),
  },
};

export default defineConfig({
  // Keep in step with src/config/site.ts.
  site: 'https://eshasan.com',
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file', assets: 'assets' },
  devToolbar: { enabled: false },
  // The address this project has always used in development.
  server: { port: 5173 },
  integrations: [siteKit({ pages: { glossary: false, blog: false, rss: true } }), articlePages, react()],
  vite: { plugins: [tailwindcss()] },
});
