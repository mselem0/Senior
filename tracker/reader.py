"""Stdlib-only web article extractor, sanitizer, offline disk cache, and local PDF scanner.

Powers GET /api/reader and GET /api/books for Senior's self-contained study workspace.
"""
from __future__ import annotations

import gzip
import hashlib
import html
import ipaddress
import json
import re
import socket
import time
import urllib.error
import urllib.parse
import urllib.request
import zlib
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA_DIR = ROOT / "tracker-data"
CACHE_DIR = DATA_DIR / "reader-cache"

MAX_BYTES = 2 * 1024 * 1024  # 2 MB raw HTML limit
FETCH_TIMEOUT = 12
USER_AGENT = (
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) "
    "AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.6 Safari/605.1.15"
)

BOOK_DIRS = (
    "1-C++",
    "2-Data Structure",
    "3-Algorithms",
    "4-Design Pattern",
    "Extra",
    "Study-Volumes",
)

SKIP_TAGS = frozenset({
    "script", "style", "noscript", "iframe", "object", "embed", "applet",
    "nav", "footer", "aside", "form", "button", "select", "option", "textarea",
    "svg", "canvas", "template", "head",
})

ALLOWED_TAGS = frozenset({
    "h1", "h2", "h3", "h4", "h5", "h6",
    "p", "br", "hr",
    "ul", "ol", "li", "dl", "dt", "dd",
    "pre", "code", "kbd", "samp", "var",
    "blockquote", "q", "cite",
    "strong", "b", "em", "i", "u", "s", "del", "ins", "mark", "small", "sub", "sup",
    "a", "img",
    "table", "thead", "tbody", "tfoot", "tr", "th", "td", "caption",
    "figure", "figcaption",
    "details", "summary",
    "div", "span", "section", "article", "main",
})

VOID_TAGS = frozenset({"br", "hr", "img"})
BLOCK_NOISE_RE = re.compile(
    r"\b(cookie|consent|newsletter|sidebar|breadcrumb|toc-sidebar|navbar|topbar|modal|popup|banner|share-buttons|social-links|advertisement|ad-slot)\b",
    re.I,
)


class ReaderError(Exception):
    """Raised with a clear user-facing error message."""

    def __init__(self, message: str, status: int = 502):
        super().__init__(message)
        self.status = status


def _is_forbidden_ip(ip_str: str) -> bool:
    try:
        ip = ipaddress.ip_address(ip_str)
    except ValueError:
        return True
    return (
        ip.is_private
        or ip.is_loopback
        or ip.is_link_local
        or ip.is_multicast
        or ip.is_reserved
        or ip.is_unspecified
    )


def validate_url(raw_url: str, resolve_dns: bool = True) -> str:
    """Validate URL scheme, host, and optionally reject any private/local IP targets."""
    url = (raw_url or "").strip()
    if not url or len(url) > 2048:
        raise ReaderError("Invalid or empty URL.", status=400)
    parsed = urllib.parse.urlparse(url)
    scheme = (parsed.scheme or "").lower()
    if scheme not in ("http", "https"):
        raise ReaderError(f"Unsupported URL scheme: {scheme or 'none'}.", status=400)
    host = (parsed.hostname or "").strip().lower()
    if not host:
        raise ReaderError("URL is missing a hostname.", status=400)
    if host in ("localhost", "localhost.localdomain") or host.endswith(".local"):
        raise ReaderError("Local addresses are blocked.", status=400)

    # Literal IP check
    try:
        ipaddress.ip_address(host)
        if _is_forbidden_ip(host):
            raise ReaderError("Private or loopback IP addresses are blocked.", status=400)
    except ValueError:
        pass

    if resolve_dns:
        try:
            infos = socket.getaddrinfo(host, None, type=socket.SOCK_STREAM)
        except socket.gaierror as exc:
            raise ReaderError(f"Could not resolve host: {host} ({exc}).", status=502) from exc
        if not infos:
            raise ReaderError(f"No DNS records found for host: {host}.", status=502)
        for info in infos:
            addr = info[4][0]
            if _is_forbidden_ip(addr):
                raise ReaderError("Resolved address is private or loopback and blocked.", status=400)
    return url


def _safe_href(raw: str, base_url: str) -> str | None:
    val = (raw or "").strip()
    if not val:
        return None
    if val.startswith("#"):
        return val
    joined = urllib.parse.urljoin(base_url, val)
    parsed = urllib.parse.urlparse(joined)
    if (parsed.scheme or "").lower() not in ("http", "https"):
        return None
    return joined


class _SafeRedirectHandler(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        abs_url = urllib.parse.urljoin(req.full_url, newurl)
        validate_url(abs_url, resolve_dns=True)
        return super().redirect_request(req, fp, code, msg, headers, abs_url)


class _ArticleExtractor(HTMLParser):
    """Extract clean, allowlist-sanitized HTML and document title."""

    def __init__(self, base_url: str):
        super().__init__(convert_charrefs=True)
        self.base_url = base_url
        self.in_title = False
        self.title_parts: list[str] = []
        self.h1_parts: list[str] = []
        self.in_h1 = False
        self.skip_stack: list[str] = []
        self.in_body = False
        self.main_buf: list[str] = []
        self.main_text_len = 0
        self.main_depth = 0
        self.body_buf: list[str] = []
        self.open_tags: list[tuple[str, bool]] = []  # (tag, inside_main)

    def _skipping(self) -> bool:
        return bool(self.skip_stack)

    def _append(self, chunk: str, to_main: bool | None = None):
        if self.in_body:
            self.body_buf.append(chunk)
        if to_main is None:
            to_main = self.main_depth > 0
        if to_main:
            self.main_buf.append(chunk)

    def _is_noise_block(self, tag: str, attr_map: dict[str, str]) -> bool:
        if tag in ("div", "section", "ul", "ol", "header"):
            if attr_map.get("role", "").lower() in ("navigation", "banner", "complementary", "contentinfo", "search"):
                return True
            if tag == "header" and self.main_depth == 0:
                return True
            cls = f"{attr_map.get('class', '')} {attr_map.get('id', '')}"
            if cls.strip() and BLOCK_NOISE_RE.search(cls):
                return True
        return False

    def handle_starttag(self, tag: str, attrs):
        t = tag.lower()
        attr_map = {k.lower(): (v or "") for k, v in attrs}

        if t == "title":
            self.in_title = True
            return
        if t == "body":
            self.in_body = True
            return

        if self._skipping():
            if t not in VOID_TAGS:
                self.skip_stack.append(t)
            return

        if t in SKIP_TAGS or self._is_noise_block(t, attr_map):
            if t not in VOID_TAGS:
                self.skip_stack.append(t)
            return

        if t in ("article", "main") or attr_map.get("role", "").lower() == "main":
            self.main_depth += 1

        if t == "h1" and not self.h1_parts:
            self.in_h1 = True

        if t not in ALLOWED_TAGS:
            return

        safe_attrs = ""
        if t == "a":
            href = _safe_href(attr_map.get("href", ""), self.base_url)
            if href:
                safe_attrs += f' href="{html.escape(href, quote=True)}"'
        elif t == "img":
            src = _safe_href(attr_map.get("src", ""), self.base_url)
            if not src or src.startswith("#"):
                return
            alt = html.escape(attr_map.get("alt", ""), quote=True)
            safe_attrs += f' src="{html.escape(src, quote=True)}" alt="{alt}" loading="lazy"'

        if t in VOID_TAGS:
            self._append(f"<{t}{safe_attrs}>")
        else:
            self._append(f"<{t}{safe_attrs}>")
            self.open_tags.append((t, self.main_depth > 0))

    def handle_endtag(self, tag: str):
        t = tag.lower()
        if t == "title":
            self.in_title = False
            return
        if t == "body":
            self.in_body = False
            return
        if self._skipping():
            # Pop matching tag if present; otherwise pop top to keep resilient on messy HTML
            if t in self.skip_stack:
                while self.skip_stack:
                    popped = self.skip_stack.pop()
                    if popped == t:
                        break
            return
        if t == "h1" and self.in_h1:
            self.in_h1 = False
        if t in ALLOWED_TAGS and t not in VOID_TAGS:
            if any(ot == t for ot, _ in self.open_tags):
                while self.open_tags:
                    ot, was_main = self.open_tags.pop()
                    self._append(f"</{ot}>", to_main=was_main)
                    if ot == t:
                        break
        if t in ("article", "main") and self.main_depth > 0:
            self.main_depth -= 1

    def handle_data(self, data: str):
        if self.in_title:
            self.title_parts.append(data)
            return
        if self._skipping():
            return
        if self.in_h1:
            self.h1_parts.append(data)
        escaped = html.escape(data, quote=False)
        self._append(escaped)
        if self.main_depth > 0:
            self.main_text_len += len(data.strip())

    def result(self) -> tuple[str, str]:
        while self.open_tags:
            ot, was_main = self.open_tags.pop()
            self._append(f"</{ot}>", to_main=was_main)
        raw_title = " ".join("".join(self.title_parts).split())
        raw_h1 = " ".join("".join(self.h1_parts).split())
        title = raw_h1 or raw_title or urllib.parse.urlparse(self.base_url).netloc
        chosen = "".join(self.main_buf) if self.main_text_len >= 200 else "".join(self.body_buf)
        chosen = chosen.strip()
        return title, chosen


def sanitize_and_extract(raw_html: str, base_url: str) -> tuple[str, str]:
    """Extract clean article HTML & title from raw HTML string."""
    parser = _ArticleExtractor(base_url)
    parser.feed(raw_html)
    parser.close()
    return parser.result()


def _cache_path(url: str) -> Path:
    key = hashlib.sha256(url.encode("utf-8")).hexdigest()
    return CACHE_DIR / f"{key}.json"


def _read_cache(url: str) -> dict | None:
    p = _cache_path(url)
    try:
        obj = json.loads(p.read_text(encoding="utf-8"))
        if isinstance(obj, dict) and obj.get("html"):
            return obj
    except (FileNotFoundError, ValueError, OSError):
        return None
    return None


def _write_cache(url: str, payload: dict) -> None:
    try:
        CACHE_DIR.mkdir(parents=True, exist_ok=True)
        tmp = _cache_path(url).with_suffix(".tmp")
        tmp.write_text(json.dumps(payload, ensure_ascii=False), encoding="utf-8")
        tmp.replace(_cache_path(url))
    except OSError:
        pass


def fetch_article(raw_url: str, refresh: bool = False, use_cache: bool = True) -> dict:
    """Fetch, sanitize, and cache a web page for in-app reading."""
    url = validate_url(raw_url, resolve_dns=True)

    if use_cache and not refresh:
        cached = _read_cache(url)
        if cached:
            return {
                "ok": True,
                "url": cached.get("url", url),
                "title": cached.get("title", ""),
                "html": cached.get("html", ""),
                "fetchedAt": cached.get("fetchedAt", 0),
                "cached": True,
            }

    opener = urllib.request.build_opener(_SafeRedirectHandler())
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": USER_AGENT,
            "Accept": "text/html,application/xhtml+xml;q=0.9,*/*;q=0.8",
            "Accept-Language": "en-US,en;q=0.9,ar;q=0.7",
            "Accept-Encoding": "gzip, deflate",
        },
    )
    try:
        with opener.open(req, timeout=FETCH_TIMEOUT) as resp:
            ctype = (resp.headers.get("Content-Type") or "").lower()
            if ctype and "html" not in ctype and "xml" not in ctype and "text/plain" not in ctype:
                raise ReaderError(f"Unsupported content type ({ctype.split(';')[0]}).", status=502)
            raw = resp.read(MAX_BYTES + 1)
            if len(raw) > MAX_BYTES:
                raw = raw[:MAX_BYTES]
            enc = (resp.headers.get("Content-Encoding") or "").lower()
            if "gzip" in enc:
                try:
                    raw = gzip.decompress(raw)
                except OSError:
                    pass
            elif "deflate" in enc:
                try:
                    raw = zlib.decompress(raw)
                except zlib.error:
                    try:
                        raw = zlib.decompress(raw, -zlib.MAX_WBITS)
                    except zlib.error:
                        pass
            charset = "utf-8"
            m = re.search(r"charset=([\w-]+)", ctype)
            if m:
                charset = m.group(1)
            final_url = resp.geturl() or url
            try:
                text = raw.decode(charset, errors="replace")
            except LookupError:
                text = raw.decode("utf-8", errors="replace")
    except ReaderError:
        raise
    except urllib.error.HTTPError as exc:
        raise ReaderError(f"Site returned HTTP {exc.code}.", status=502) from exc
    except (urllib.error.URLError, TimeoutError, OSError) as exc:
        raise ReaderError(f"Could not reach site ({exc}).", status=502) from exc

    title, clean_html = sanitize_and_extract(text, final_url)
    if not clean_html or len(re.sub(r"<[^>]+>", "", clean_html).strip()) < 20:
        raise ReaderError("Page has no readable article text (it may require JavaScript).", status=502)

    payload = {
        "url": final_url,
        "title": title,
        "html": clean_html,
        "fetchedAt": int(time.time()),
    }
    if use_cache:
        _write_cache(url, payload)
    return {"ok": True, **payload, "cached": False}


def list_local_books(repo_root: Path | None = None) -> list[str]:
    """Return sorted repo-relative POSIX paths for all local PDF books."""
    root = repo_root or ROOT
    found: list[str] = []
    for folder in BOOK_DIRS:
        base = root / folder
        if not base.is_dir():
            continue
        for p in base.rglob("*.pdf"):
            if p.is_file() and not any(part.startswith(".") for part in p.relative_to(root).parts):
                found.append(p.relative_to(root).as_posix())
    found.sort()
    return found
