// Usage: node scripts/rebase-for-subpath.mjs /repo-name   (after `npm run build`)
//
// Rewrites root-absolute URLs in dist/ so the site works when served from a sub-path,
// e.g. GitHub Pages project sites (https://<user>.github.io/<repo>/). The production
// build for 4-20.in.th does NOT run this; source and content keep plain "/ru/..." links.
//
// Also marks every page noindex: the sub-path copy is a preview mirror, and canonical
// URLs keep pointing at the production domain.
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const DIST = 'dist';
const base = (process.argv[2] ?? '').replace(/\/+$/, '');
if (!base) { console.log('No base path given: nothing to rebase.'); process.exit(0); }
if (!/^\/[\w.-]+(\/[\w.-]+)*$/.test(base)) { console.error(`Bad base path: ${base}`); process.exit(1); }

const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
// "/x" but not "//cdn" and not already rebased
const root = `/(?!/|${base.slice(1).replace(/[.]/g, '\\.')}/)`;
const attr = new RegExp(`\\b(href|src|action|poster)="${root}`, 'g');
// srcset holds a comma list of "URL descriptor" candidates. This was the
// bug: <source srcset="/images/..."> stayed unprefixed on GitHub Pages and
// 404'd while <img src> was fixed by the rule above. Parse the attribute
// value candidate-by-candidate (split on commas — safe here: none of this
// site's URLs contain commas or data: URIs) and prefix root-absolute URLs
// that do not already carry the base.
const rebaseSrcset = (value) => value.split(',').map((cand) => {
  const m = cand.match(/^(\s*)(\S+)([\s\S]*)$/);
  if (!m) return cand;
  const [, ws, url, rest] = m;
  const needs = url.startsWith('/') && !url.startsWith('//') && !url.startsWith(`${base}/`) && url !== base;
  return needs ? `${ws}${base}${url}${rest}` : cand;
}).join(',');
const srcsetAttr = /(\b(?:srcset|imagesrcset)=")([^"]*)(")/g;
const cssUrl = new RegExp(`url\\((['"]?)${root}`, 'g');
const refresh = new RegExp(`(http-equiv="refresh" content="\\d+;\\s*url=)${root}`, 'gi');

let files = 0;
for (const f of walk(DIST)) {
  const isHtml = f.endsWith('.html'), isCss = f.endsWith('.css');
  if (!isHtml && !isCss) continue;
  let s = readFileSync(f, 'utf8');
  const before = s;
  s = s.replace(cssUrl, `url($1${base}/`);
  if (isHtml) {
    s = s.replace(attr, `$1="${base}/`).replace(srcsetAttr, (_m, pre, val, post) => `${pre}${rebaseSrcset(val)}${post}`).replace(refresh, `$1${base}/`);
    if (!/<meta name="robots"/.test(s)) s = s.replace('<head>', '<head><meta name="robots" content="noindex,follow">');
  }
  if (s !== before) { writeFileSync(f, s); files++; }
}
console.log(`Rebased ${files} file(s) under ${base}/`);
