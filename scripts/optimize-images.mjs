// Publishes ONLY the images the site uses (the `file:` entries in src/data/page-images.ts):
// copies the original into public/images/original/ (<img> fallback + og:image) and builds WebP + AVIF
// (plus a 480w variant for srcset) in public/images/. Sources come from archive/images-original/
// (fetch them first with scripts/download-archive-images.py). Originals are never modified; resumable.
// Run: node scripts/optimize-images.mjs
import sharp from 'sharp';
import { readdir, readFile, mkdir, access, copyFile } from 'node:fs/promises';
import path from 'node:path';

const src = 'archive/images-original';
const out = 'public/images';
const exists = (p) => access(p).then(() => true, () => false);
const used = new Set([...(await readFile('src/data/page-images.ts', 'utf8')).matchAll(/file:\s*'([^']+)'/g)].map((m) => m[1]));
let made = 0, failed = 0, found = 0;
await mkdir(path.join(out, 'original'), { recursive: true });
for (const f of (await readdir(src)).sort()) {
  const ext = path.extname(f).toLowerCase();
  const base = f.slice(0, -ext.length);
  if (!used.has(base) || !['.jpg', '.jpeg', '.png'].includes(ext)) continue;
  found++;
  try {
    await copyFile(path.join(src, f), path.join(out, 'original', f));
    const meta = await sharp(path.join(src, f)).metadata();
    for (const w of [meta.width && meta.width > 480 ? 480 : null, null]) { // null = full size
      const suffix = w ? `-${w}w` : '';
      for (const [fmt, opts] of [['webp', { quality: 82 }], ['avif', { quality: 55 }]]) {
        const dest = path.join(out, `${base}${suffix}.${fmt}`);
        if (await exists(dest)) continue;
        let img = sharp(path.join(src, f)).rotate();
        if (w) img = img.resize({ width: w });
        await img[fmt](opts).toFile(dest);
        made++;
      }
    }
  } catch (e) { failed++; console.error('FAIL', f, e.message); }
}
console.log(`used=${used.size} found=${found} made=${made} failed=${failed}`);
