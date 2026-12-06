import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const site = process.env.SITE_URL || 'https://olgamanuilova-coder.github.io';
const base = process.env.BASE_PATH ?? '/olga-manuilova';
const preview = process.env.PREVIEW === '1';
const prefix = base.replace(/\/$/, '');

// Internal links written in Markdown content ("/career/") get the base path, like links made with u().
function rehypeBaseLinks() {
  const walk = (node) => {
    if (node.type === 'element' && node.tagName === 'a' && typeof node.properties?.href === 'string'
      && node.properties.href.startsWith('/') && !node.properties.href.startsWith('//')
      && !(prefix && node.properties.href.startsWith(prefix + '/'))) {
      node.properties.href = prefix + node.properties.href;
    }
    (node.children || []).forEach(walk);
  };
  return (tree) => walk(tree);
}

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  build: { format: 'directory' },
  markdown: { rehypePlugins: [rehypeBaseLinks] },
  integrations: preview ? [] : [sitemap()],
  vite: { define: { __PREVIEW__: JSON.stringify(preview) } },
});
