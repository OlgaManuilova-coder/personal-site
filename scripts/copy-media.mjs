// Copies into the build only the media whose status is visible for that build.
// Usage: node scripts/copy-media.mjs <outDir> [--preview]
import { cpSync, mkdirSync, readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
const out = process.argv[2] || 'dist';
const preview = process.argv.includes('--preview');
const src = readFileSync('src/data/media.ts', 'utf8');
const items = [...src.matchAll(/\{\s*id:\s*'([^']+)',\s*file:\s*'([^']+)'(?:,\s*poster:\s*'([^']+)')?[^}]*status:\s*'([A-Z]+)'/g)]
  .map(([, id, file, poster, status]) => ({ id, file, poster, status }));
const visible = (s) => s === 'APPROVED' || s === 'PUBLISHED' || (preview && (s === 'DRAFT' || s === 'REVIEW'));
let n = 0;
for (const m of items) {
  if (!visible(m.status)) continue;
  for (const f of [m.file, m.poster].filter(Boolean)) {
    const from = join('media', f), to = join(out, 'media', f);
    if (!existsSync(from)) {
      // Unapproved media are not committed (D-012): skip them in preview; a visible public item must exist.
      if (preview && !['APPROVED', 'PUBLISHED'].includes(m.status)) { console.warn(`copy-media: ${from} not present, skipped`); continue; }
      console.error(`missing media file: ${from}`); process.exit(1);
    }
    mkdirSync(dirname(to), { recursive: true }); cpSync(from, to); n++;
  }
}
console.log(`copy-media: ${n} file(s) copied to ${out}/media (${preview ? 'preview' : 'public'} build)`);
