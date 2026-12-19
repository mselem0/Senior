#!/usr/bin/env python3
"""Extract section headings -> PDF page for each local book, then check CHAPTER_PAGES in app/src/data/books.js.

Usage:
  python3 tools/book-sections.py            # extract (tools/out/book-sections/<bookId>.json) + check
  python3 tools/book-sections.py --check    # reuse extracted JSON, only check
  python3 tools/book-sections.py --books ds-weiss cph
Heuristic: headings are lines like '3.5 Implementation of list' or 'Chapter 3'. Exercise numbers and
index entries can collide, so the checker takes the candidate nearest the declared page and reports the delta.
"""
import re, sys, json, subprocess, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / 'tools/out/book-sections'
SRC = (ROOT / 'app/src/data/books.js').read_text()

def local_books():
    block = SRC[SRC.index('export const LOCAL_BOOKS'):SRC.index('export const CHAPTER_PAGES')]
    return dict(re.findall(r"'?([\w-]+)'?\s*:\s*\{[^}]*?path:\s*'([^']+)'", block))

def chapter_pages():
    block = SRC[SRC.index('export const CHAPTER_PAGES'):SRC.index('export const expandRanges')]
    out, cur = {}, None
    for line in block.splitlines():
        m = re.match(r"^  '?([\w-]+)'?: \{\s*$", line)
        if m: cur = m.group(1); out[cur] = {}; continue
        m = re.match(r"^\s+(?:'([^']+)'|(default)):\s*(\[\[.*\]\]),?\s*$", line)
        if m and cur:
            key = m.group(1) or m.group(2)
            out[cur][key] = json.loads(m.group(3))
    return out

SEC = re.compile(r'^(\d{1,2}(?:\.\d{1,2}){1,3})\s+([A-Za-z][^\n]{2,90})$')
TOC = re.compile(r'^(\d{1,2}(?:\.\d{1,2}){0,3})\s+([A-Za-z].*?)[\s.\u00b7]*\s(\d{1,4})$')
CHAP = re.compile(r'^(?:CHAPTER|Chapter)\s+(\d{1,2})\b[:.\s]*(.*)$')
CHAP_NUM_ONLY = re.compile(r'^(\d{1,2})\s+([A-Z][A-Za-z ,:&\-]{3,60})$')

def chapter_on_top(lines):
    """Detect a chapter-opening page from its first non-blank lines. Returns (num, title) or None."""
    top = [l.strip() for l in lines if l.strip()][:8]
    for i, l in enumerate(top):
        m = re.match(r'^chapter\s+0*(\d{1,2})\b[:.\s]*(.*)$', l, re.I)
        if m: return m.group(1), m.group(2).strip() or (top[i + 1] if i + 1 < len(top) else '')
        m = re.search(r'\bCHAPTER\s*$', l)  # Lafore: 'Title   CHAPTER' then number on next line
        if m and i + 1 < len(top) and re.fullmatch(r'\d{1,2}', top[i + 1]): return top[i + 1], l[:m.start()].strip()
    if top:
        m = re.match(r'^(\d{1,2})\s+([A-Za-z][^\n]{3,60})$', top[0])  # Head First: '2 the Observer Pattern'
        if m: return m.group(1), m.group(2)
        if re.fullmatch(r'\d{1,2}', top[0]) and len(top) > 1: return top[0], top[1]  # Clean Code: number then title
    return None

def extract(book_id, rel):
    pdf = ROOT / rel
    txt = subprocess.run(['pdftotext', '-layout', str(pdf), '-'], capture_output=True, text=True, errors='replace').stdout
    pages = txt.split('\f')
    heads, prev_chap = [], None
    for i, page in enumerate(pages, 1):
        lines = page.splitlines()
        ch = chapter_on_top(lines)
        if ch and ch[0] != prev_chap:
            heads.append({'num': ch[0], 'title': ch[1][:90], 'page': i, 'kind': 'chapter'})
        prev_chap = ch[0] if ch else prev_chap if False else (ch[0] if ch else None)
        for line in lines:
            s = line.strip()
            if not s or re.search(r'\.{4,}|\s\d{1,4}$', s):  # skip TOC / index style lines
                continue
            m = SEC.match(s)
            if m: heads.append({'num': m.group(1), 'title': m.group(2).strip(), 'page': i, 'kind': 'section'})
    # Fill headings that the body text does not number (e.g. CPH) from the table of contents.
    have = {(h['kind'], h['num']) for h in heads}
    toc = []
    for page in pages[:40]:
        for line in page.splitlines():
            m = TOC.match(line.strip())
            if m: toc.append((m.group(1), m.group(2).strip(), int(m.group(3))))
    deltas = [h['page'] - pr for n, _, pr in toc if '.' not in n for h in heads if h['kind'] == 'chapter' and h['num'] == n and h['page'] > 40]
    if deltas:
        off = max(set(deltas), key=deltas.count)
        for n, title, pr in toc:
            if '.' in n and ('section', n) not in have and pr + off > 40:
                heads.append({'num': n, 'title': title[:90], 'page': pr + off, 'kind': 'section', 'src': 'toc'}); have.add(('section', n))
        heads.sort(key=lambda h: h['page'])
    return {'bookId': book_id, 'path': rel, 'pages': len(pages) - 1 if pages and not pages[-1].strip() else len(pages), 'headings': heads}

def tok(x):
    return ('section' if '.' in x else 'chapter', x)

def parse_key(key):
    """'4.1-4.2 & 4.6' -> [((kind,start),(kind,end)), ...]"""
    segs = []
    for part in key.split('&'):
        part = part.strip()
        if '-' in part:
            a, b = part.split('-', 1)
        else:
            a = b = part
        segs.append((tok(a.strip()), tok(b.strip())))
    return segs

def check(book_id, data, table):
    rows = []
    heads = data['headings']
    def cands(t):
        kind, num = t
        return [h for h in heads if h['num'] == num and h['kind'] == kind]
    def next_after(t, page):
        kind, num = t
        if kind == 'chapter':
            later = [h for h in heads if h['kind'] == 'chapter' and h['page'] > page and h['num'] == str(int(num) + 1)]
        else:
            later = [h for h in heads if h['kind'] == 'section' and h['page'] >= page and h['num'] != num and not h['num'].startswith(num + '.')]
        return min(later, key=lambda h: h['page']) if later else None
    for key, ranges in table.items():
        if key == 'default': continue
        segs = parse_key(key)
        if len(segs) != len(ranges):
            rows.append((book_id, key, 'KEY/RANGE COUNT', f'{len(segs)} segments vs {len(ranges)} ranges', '')); continue
        for (st, en), (a, b) in zip(segs, ranges):
            sc = cands(st)
            if not sc: rows.append((book_id, key, f'start {st[1]}', 'heading NOT FOUND in PDF text', f'declared {a}')); continue
            best = min(sc, key=lambda h: abs(h['page'] - a))
            if best['page'] != a:
                rows.append((book_id, key, f'start {st[1]}', f'heading "{best["title"][:40]}" on p.{best["page"]}', f'declared {a} (delta {a - best["page"]:+d})'))
            ec = cands(en)
            if not ec: rows.append((book_id, key, f'end {en[1]}', 'heading NOT FOUND in PDF text', f'declared end {b}')); continue
            eh = min(ec, key=lambda h: abs(h['page'] - b))
            nx = next_after(en, eh['page'])
            if not nx:
                rows.append((book_id, key, f'end {en[1]}', 'no following section found', f'declared end {b}')); continue
            if b not in (nx['page'] - 1, nx['page']):
                rows.append((book_id, key, f'end {en[1]}', f'next section {nx["num"]} "{nx["title"][:35]}" starts p.{nx["page"]}', f'declared end {b} (expected {nx["page"]-1}..{nx["page"]})'))
    return rows

def main():
    args = sys.argv[1:]
    only = args[args.index('--books') + 1:] if '--books' in args else None
    books = local_books()
    table = chapter_pages()
    OUT.mkdir(parents=True, exist_ok=True)
    allrows = []
    for bid, rel in books.items():
        if only and bid not in only: continue
        f = OUT / f'{bid}.json'
        if '--check' in args and f.exists():
            data = json.loads(f.read_text())
        else:
            if not (ROOT / rel).exists(): print(f'missing {rel}'); continue
            data = extract(bid, rel)
            f.write_text(json.dumps(data, ensure_ascii=False, indent=1))
            print(f'{bid}: {len(data["headings"])} headings, {data["pages"]} pages')
        if bid in table:
            allrows += check(bid, data, table[bid])
    print('\n## CHAPTER_PAGES mismatches\n')
    print('| book | key | what | found | declared |\n|---|---|---|---|---|')
    for r in allrows: print('| ' + ' | '.join(r) + ' |')
    print(f'\n{len(allrows)} mismatch rows')

main()
