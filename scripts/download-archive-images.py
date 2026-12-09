#!/usr/bin/env python3
"""Download original images listed in archive/cdx-index.txt from the Wayback Machine.
Saves to archive/images-original/ (git-ignored reservoir, never deployed; never overwrites). Resumable. Usage: [--limit N]"""
import sys, time, urllib.request, urllib.parse, pathlib, collections, unicodedata

root = pathlib.Path(__file__).resolve().parent.parent
out = root / "archive/images-original"
out.mkdir(parents=True, exist_ok=True)
limit = int(sys.argv[sys.argv.index("--limit")+1]) if "--limit" in sys.argv else None

rows = []
for line in (root / "archive/cdx-index.txt").read_text().splitlines():
    p = line.split()
    if len(p) >= 4 and p[3].startswith("image/") and p[2] == "200":  # cdx cols: timestamp original statuscode mimetype
        rows.append((p[0], p[1]))

seen = collections.Counter()
ok = skipped = failed = 0
log = []
for ts, url in rows[:limit]:
    name = urllib.parse.unquote(urllib.parse.urlparse(url).path.rsplit("/", 1)[-1]) or "index"
    key = unicodedata.normalize('NFC', name).lower()  # macOS filesystems are case/normalization-insensitive
    seen[key] += 1
    if seen[key] > 1:  # same filename in different dir: prefix with full path
        name = urllib.parse.unquote(urllib.parse.urlparse(url).path.strip("/").replace("/", "_"))
    dest = out / name
    if dest.exists() and dest.stat().st_size > 0:
        skipped += 1; continue
    wb = f"https://web.archive.org/web/{ts}id_/{url}"
    for attempt in range(3):
        try:
            req = urllib.request.Request(wb, headers={"User-Agent": "site-archive-restore/1.0"})
            data = urllib.request.urlopen(req, timeout=60).read()
            dest.write_bytes(data); ok += 1; break
        except Exception as e:
            if attempt == 2:
                failed += 1; log.append(f"{wb}\t{e}")
            time.sleep(3 * (attempt + 1))
    time.sleep(1)
print(f"downloaded={ok} skipped={skipped} failed={failed} of {len(rows[:limit])}")
if log: (root / "archive/download-failures.txt").write_text("\n".join(log) + "\n")
