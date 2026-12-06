import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const site = process.env.SITE_URL || 'https://olgamanuilova-coder.github.io';
const base = process.env.BASE_PATH ?? '/olga-manuilova';
// PREVIEW=review (or 1): private editorial review build, with status labels and open questions.
// PREVIEW=clean: private visual preview of the intended visitor experience; same unapproved content, no review notes.
// Neither is ever deployed; the public build (no PREVIEW) shows only approved content.
const mode = process.env.PREVIEW === 'clean' ? 'clean' : process.env.PREVIEW ? 'review' : 'public';
const preview = mode !== 'public';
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
  // HERO_CONCEPT (a|b|c): hero composition under review; only the home hero changes.
  vite: { define: { __PREVIEW__: JSON.stringify(preview), __PREVIEW_MODE__: JSON.stringify(mode), __HERO__: JSON.stringify(process.env.HERO_CONCEPT || 'a') } },
});
