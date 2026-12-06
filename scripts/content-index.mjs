// Reads every content file (Markdown front matter and YAML lists) without Astro, for the inventory and the leak check.
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join, basename } from 'node:path';
import yaml from 'js-yaml';
const ROOT = 'src/content';
export function loadContent() {
  const out = [];
  for (const name of readdirSync(ROOT)) {
    const p = join(ROOT, name);
    if (name.endsWith('.yaml')) {
      for (const e of yaml.load(readFileSync(p, 'utf8')) || []) out.push({ collection: basename(name, '.yaml'), id: e.id, data: e, body: '' });
    } else if (!name.includes('.')) {
      for (const f of readdirSync(p).filter((f) => f.endsWith('.md'))) {
        const text = readFileSync(join(p, f), 'utf8');
        const m = text.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
        out.push({ collection: name, id: basename(f, '.md'), data: m ? yaml.load(m[1]) : {}, body: m ? m[2] : text });
      }
    }
  }
  return out;
}
export const publishable = (s) => s === 'APPROVED' || s === 'PUBLISHED';
// Which page shows an entry, for the inventory.
export function pageOf(e) {
  const c = e.collection, d = e.data;
  if (c === 'profile') return { home: '/', profile: '/about/', work: '/work-with-me/', career: '/career/' }[d.page];
  if (c === 'career') return `/career/${e.id}/`;
  if (c === 'achievements') return `/career/${d.career}/ (and /, /about/ if featured)`;
  if (c === 'metrics' || c === 'hero') return c === 'hero' ? '/' : '/, /about/';
  if (c === 'frameworks') return `/frameworks/${e.id}/`;
  if (c === 'banking') return '/ai-native-banking/';
  if (c === 'journey') return '/my-journey/';
  if (c === 'insights') return `/insights/${e.id}/`;
  return `/${c}/`;
}
export const existsDir = existsSync;
