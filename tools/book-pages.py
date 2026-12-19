#!/usr/bin/env python3
"""Regenerate app/src/data/__fixtures__/book-pages.json (bookId -> page count) using pdfinfo.
Run: python3 tools/book-pages.py"""
import re, json, subprocess, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
src = (ROOT / 'app/src/data/books.js').read_text()
block = src[src.index('export const LOCAL_BOOKS'):src.index('export const CHAPTER_PAGES')]
books = dict(re.findall(r"'?([\w-]+)'?\s*:\s*\{[^}]*?path:\s*'([^']+)'", block))
out = {}
for bid, path in books.items():
    p = ROOT / path
    if not p.exists():
        out[bid] = {'path': path, 'pages': None}; continue
    info = subprocess.run(['pdfinfo', str(p)], capture_output=True, text=True).stdout
    m = re.search(r'Pages:\s+(\d+)', info)
    out[bid] = {'path': path, 'pages': int(m.group(1)) if m else None}
(ROOT / 'app/src/data/__fixtures__/book-pages.json').write_text(json.dumps(out, indent=2) + '\n')
print(json.dumps(out, indent=1))
