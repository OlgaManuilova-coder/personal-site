// Release checks on a built site: no leaked private data or unfinished markers, no broken internal links,
// no unapproved media. Usage: node scripts/check-dist.mjs <dir> [--preview]
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join, extname } from 'node:path';
import { loadContent, publishable } from './content-index.mjs';
const dir = process.argv[2] || 'dist';
const preview = process.argv.includes('--preview');
const clean = process.argv.includes('--clean'); // private visual preview: unapproved content, but no review notes
const base = (process.env.BASE_PATH ?? '/olga-manuilova').replace(/\/$/, '');
const files = [];
(function walk(d) { for (const f of readdirSync(d)) { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : files.push(p); } })(dir);
const problems = [];
const banned = [
  [/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i, 'e-mail address'],
  [/\+?\d[\d\s().-]{9,}\d/, 'phone-like number'],
  [/\blorem ipsum\b|\bTODO\b|\bFIXME\b/i, 'unfinished marker'],
];
// Private names (clients, private repositories, names not approved for the site) are NOT kept in git (D-013):
// one per line in the git-ignored file .denylist.local, or comma-separated in the PRIVATE_DENYLIST secret in CI.
const esc = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const privateTerms = [
  ...(existsSync('.denylist.local') ? readFileSync('.denylist.local', 'utf8').split('\n') : []),
  ...(process.env.PRIVATE_DENYLIST || '').split(','),
].map((t) => t.trim()).filter((t) => t && !t.startsWith('#'));
for (const t of privateTerms) banned.push([new RegExp(`\\b${esc(t)}\\b`, 'i'), 'private term from the deny-list']);
if (!privateTerms.length) console.warn('check-dist: no private deny-list found (.denylist.local or PRIVATE_DENYLIST); only generic checks ran');
if (!preview || clean) banned.push([/draft-flag|Editorial draft|Source verified|Owner reviewed|Owner input needed|Owner text to come|Editorial review|Private preview/, 'review label or note outside the review build']);
const html = files.filter((f) => extname(f) === '.html');
for (const f of [...html, ...files.filter((f) => ['.xml', '.txt', '.json', '.js', '.mjs', '.css', '.map', '.svg', '.webmanifest'].includes(extname(f)))]) {
  const text = readFileSync(f, 'utf8').replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, (m) => m.replace(/"datePublished":"[^"]*"/g, ''));
  const visibleText = text.replace(/<(style|script)[\s\S]*?<\/\1>/g, '').replace(/\b(width|height|viewBox|d|x|y)="[^"]*"/g, '');
  const isCode = ['.js', '.mjs', '.css', '.map'].includes(extname(f));
  for (const [re, what] of banned) {
    // In style and script bundles, digit runs (unicode ranges) and the draft-flag class name are not content.
    if (isCode && (what === 'phone-like number' || what === 'review label or note outside the review build')) continue;
    const m = visibleText.match(re); if (m) problems.push(`${f}: ${what}: "${m[0].slice(0, 60)}"`); }
}
// Content integrity (public build): no text from an unapproved entry, and no personal identity unless it is approved.
if (!preview) {
  const pages = html.map((f) => readFileSync(f, 'utf8').replace(/&#39;/g, "'").replace(/&amp;/g, '&').replace(/&quot;/g, '"')).join('\n');
  // Every string of an unapproved entry (front matter at any depth, and each sentence of its body) is searched for
  // in the visible text of the public pages. Provenance fields are skipped.
  const visibleText = html.map((f) => readFileSync(f, 'utf8').replace(/<(style|script)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ')
    .replace(/&#39;/g, "'").replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;/g, "'")).join(' ').replace(/\s+/g, ' ');
  const skip = new Set(['status', 'source', 'gaps', 'id', 'career', 'page', 'layout', 'kind', 'theme', 'stage', 'start', 'end', 'href', 'url', 'externalUrl', 'video', 'cover', 'related', 'frameworks', 'relatedFrameworks']);
  const strings = (v, out = []) => { if (typeof v === 'string') out.push(v); else if (Array.isArray(v)) v.forEach((x) => strings(x, out)); else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) if (!skip.has(k)) strings(x, out); return out; };
  const plain = (md) => md.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[*_`#>]/g, '').replace(/\s+/g, ' ');
  // Text that the approved identity itself carries (positioning, supporting line, location, author line) is allowed.
  const siteSrc = readFileSync('src/data/site.ts', 'utf8');
  const idApproved = publishable(siteSrc.match(/identityStatus: '([A-Z]+)'/)?.[1]);
  const idStrings = idApproved ? [...siteSrc.matchAll(/(?:positioning|supporting|authorLine|location): '([^']+)'/g)].map((m) => m[1]) : [];
  // Short generic phrases ("Automation-first strategy") can occur in several entries; only distinctive text counts.
  const distinctive = (v) => v.length >= 24 && v.split(' ').length >= 5 && !idStrings.some((i) => i.includes(v));
  for (const e of loadContent()) {
    if (publishable(e.data.status)) continue;
    const fromData = strings(Object.fromEntries(Object.entries(e.data).filter(([k]) => !skip.has(k)))).map((s) => s.replace(/\s+/g, ' ').trim());
    const fromBody = plain(e.body).split(/(?<=[.!?])\s+/).map((s) => s.trim());
    for (const v of [...fromData, ...fromBody]) {
      if (distinctive(v) && visibleText.includes(v)) { problems.push(`unapproved ${e.collection}/${e.id} (${e.data.status}) appears in the public build: "${v.slice(0, 50)}"`); break; }
    }
  }
  const siteTs = readFileSync('src/data/site.ts', 'utf8');
  const idStatus = siteTs.match(/identityStatus: '([A-Z]+)'/)?.[1];
  const name = siteTs.match(/name: '([^']+)'/)?.[1];
  if (!publishable(idStatus) && name && pages.includes(name)) problems.push(`identity is ${idStatus}, but "${name}" appears in the public build`);
}
// internal links
const exists = (urlPath) => {
  if (!urlPath.startsWith(base + '/') && urlPath !== base) return false;
  const rel = urlPath.slice(base.length).split('#')[0].split('?')[0];
  const p = join(dir, rel);
  return existsSync(p) && (statSync(p).isFile() || existsSync(join(p, 'index.html')));
};
for (const f of html) {
  const text = readFileSync(f, 'utf8');
  for (const [, url] of text.matchAll(/(?:href|src|poster)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|#|data:)/.test(url)) continue;
    if (!exists(url)) problems.push(`${f}: broken internal link ${url}`);
  }
}
// media: public build must not contain non-approved media
if (!preview && existsSync(join(dir, 'media'))) {
  const src = readFileSync('src/data/media.ts', 'utf8');
  for (const [, file, status] of src.matchAll(/file:\s*'([^']+)'[^}]*status:\s*'([A-Z]+)'/g))
    if (!['APPROVED', 'PUBLISHED'].includes(status) && existsSync(join(dir, 'media', file))) problems.push(`unapproved media in public build: ${file}`);
}
if (problems.length) { console.error(problems.join('\n')); console.error(`\ncheck-dist: ${problems.length} problem(s) in ${dir}`); process.exit(1); }
console.log(`check-dist: ${privateTerms.length} private term(s) checked, ${html.length} pages, ${files.length} files, no problems (${preview ? 'preview' : 'public'})`);
