#!/usr/bin/env python3
"""Download free official OSTEP concurrency chapter PDFs into Extra/OSTEP/.

Stdlib-only. Safe to re-run: skips already downloaded valid PDFs.
Source: https://pages.cs.wisc.edu/~remzi/OSTEP/
"""
from __future__ import annotations

import sys
import urllib.error
import urllib.request
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = REPO_ROOT / "Extra" / "OSTEP"
BASE_URL = "https://pages.cs.wisc.edu/~remzi/OSTEP/"

CHAPTERS = {
    26: "threads-intro.pdf",
    27: "threads-api.pdf",
    28: "threads-locks.pdf",
    29: "threads-locks-usage.pdf",
    30: "threads-cv.pdf",
    31: "threads-sema.pdf",
    32: "threads-bugs.pdf",
    33: "threads-events.pdf",
}

HEADERS = {
    "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X) RehltiStudyApp/1.0",
}


def is_valid_pdf(path: Path) -> bool:
    if not path.is_file() or path.stat().st_size < 1024:
        return False
    with path.open("rb") as f:
        return f.read(5) == b"%PDF-"


def main() -> int:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    ok = 0
    failed = []
    for ch, fname in CHAPTERS.items():
        dest = OUT_DIR / fname
        if is_valid_pdf(dest):
            print(f"[skip] ch {ch}: {fname} ({dest.stat().st_size // 1024} KB)")
            ok += 1
            continue
        url = BASE_URL + fname
        try:
            req = urllib.request.Request(url, headers=HEADERS)
            with urllib.request.urlopen(req, timeout=20) as resp:
                data = resp.read()
            if data[:5] != b"%PDF-" or len(data) < 1024:
                raise ValueError(f"invalid PDF response ({len(data)} bytes)")
            dest.write_bytes(data)
            print(f"[ok]   ch {ch}: {fname} ({len(data) // 1024} KB)")
            ok += 1
        except (urllib.error.URLError, TimeoutError, ValueError, OSError) as exc:
            print(f"[fail] ch {ch}: {fname} -> {exc}")
            failed.append((ch, fname, str(exc)))
    print(f"\nSummary: {ok}/{len(CHAPTERS)} ready in {OUT_DIR}")
    return 0 if not failed else 1


if __name__ == "__main__":
    sys.exit(main())
