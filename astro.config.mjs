// Site URL and base path come from the environment so the same code serves
// GitHub Pages (project subpath) today and a custom domain later (see docs/DEPLOYMENT.md).
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const site = process.env.SITE_URL || 'https://olgamanuilova-coder.github.io';
const base = process.env.BASE_PATH ?? '/olga-manuilova';
const preview = process.env.PREVIEW === '1';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: preview ? [] : [sitemap()],
  vite: { define: { __PREVIEW__: JSON.stringify(preview) } },
});
