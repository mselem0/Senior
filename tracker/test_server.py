"""Tests for the study tracker server. Run: python3 -m unittest tracker/test_server.py"""
import http.client
import json
import os
import shutil
import sys
import tempfile
import threading
import unittest
from functools import partial
from http.server import ThreadingHTTPServer
from pathlib import Path
from unittest import mock

sys.path.insert(0, str(Path(__file__).resolve().parent))
import ai  # noqa: E402
import notes  # noqa: E402
import server  # noqa: E402

PNG = notes.PNG_MAGIC + b"\x00\x00\x00\rIHDR" + b"\x00" * 20
FAKE_KEY = "AIzaFAKEKEY-1234567890abcdef"


class FakeResp:
    def __init__(self, lines=None, body=None):
        self.lines, self.body = lines or [], body

    def __iter__(self):
        return iter(self.lines)

    def read(self, *a):
        return self.body

    def __enter__(self):
        return self

    def __exit__(self, *a):
        return False


class ServerTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.tmp = Path(tempfile.mkdtemp())
        root = cls.tmp / "root"
        (root / "app" / "dist" / "assets").mkdir(parents=True)
        (root / "app" / "dist" / "index.html").write_text("<!doctype html>SPA", encoding="utf-8")
        (root / "app" / "dist" / "assets" / "main.js").write_text("console.log(1)", encoding="utf-8")
        (root / "tracker-data").mkdir()
        (root / "covers").mkdir()
        (root / "covers" / "c.txt").write_text("cover", encoding="utf-8")
        (root / "study-days-data.js").write_text(
            'window.STUDY_VOLUME = ' + json.dumps({"id": "vol1_cpp", "title": "Vol1", "days": [
                {"day": 3, "week": 1, "title": "Pointers day", "focus": ["pointer arithmetic"],
                 "problems": [["cf", "4A", "Watermelon", "if"]]}]}) + ';\n', encoding="utf-8")
        cls.root = root
        cls.patches = [
            mock.patch.object(server, "ROOT", root),
            mock.patch.object(server, "DATA_DIR", root / "tracker-data"),
            mock.patch.object(server, "DATA", root / "tracker-data" / "progress.json"),
            mock.patch.object(server, "APP_DIST", root / "app" / "dist"),
            mock.patch.object(notes, "NOTES_ROOT", root / "My-Study-Notes"),
            mock.patch.object(ai, "DATA_DIR", root / "tracker-data"),
            mock.patch.object(ai, "PLAN_FILE", root / "study-days-data.js"),
            mock.patch.dict(os.environ, {"GEMINI_API_KEY": "", "GOOGLE_API_KEY": ""}),
            mock.patch.object(ai, "_env_file_key", lambda: None),
            mock.patch.object(ai, "_resolve_bin", lambda name: None),
        ]
        for p in cls.patches:
            p.start()
        cls.srv = ThreadingHTTPServer(("127.0.0.1", 0), partial(server.Handler, directory=str(root)))
        cls.port = cls.srv.server_address[1]
        threading.Thread(target=cls.srv.serve_forever, daemon=True).start()

    @classmethod
    def tearDownClass(cls):
        cls.srv.shutdown()
        cls.srv.server_close()
        for p in cls.patches:
            p.stop()
        shutil.rmtree(cls.tmp, ignore_errors=True)

    def req(self, method, path, body=None, headers=None):
        c = http.client.HTTPConnection("127.0.0.1", self.port, timeout=10)
        if isinstance(body, (dict, list)):
            body = json.dumps(body).encode()
            headers = {"Content-Type": "application/json", **(headers or {})}
        c.request(method, path, body=body, headers=headers or {})
        r = c.getresponse()
        data = r.read()
        c.close()
        return r.status, dict(r.getheaders()), data

    def jreq(self, method, path, body=None, headers=None):
        st, h, data = self.req(method, path, body, headers)
        return st, json.loads(data) if data and h.get("Content-Type", "").startswith("application/json") else data

    # ---- state ----
    def test_state_versions(self):
        st, cur = self.jreq("GET", "/api/state")
        self.assertEqual(st, 200)
        rev = cur["rev"]
        st, r = self.jreq("PUT", "/api/state", {"rev": rev, "state": {"version": 6}})
        self.assertEqual((st, r["rev"]), (200, rev + 1))
        st, r = self.jreq("PUT", "/api/state", {"rev": rev, "state": {"version": 5}})
        self.assertEqual(st, 409)
        st, _ = self.jreq("PUT", "/api/state", {"rev": rev + 1, "state": {"version": 7}})
        self.assertEqual(st, 400)

    # ---- static / app ----
    def test_reset_keeps_exact_previous_state_even_after_daily_backup(self):
        _, cur = self.jreq("GET", "/api/state")
        before = {"version": 6, "progressReset": 10, "days": {"3": {"minutes": 42}}}
        st, written = self.jreq("PUT", "/api/state", {"rev": cur["rev"], "state": before})
        self.assertEqual(st, 200)
        exact = server.DATA.read_bytes()
        prior = set(server.DATA_DIR.glob("before-reset-*.json"))
        st, _ = self.jreq("PUT", "/api/state", {"rev": written["rev"], "state": {"version": 6, "progressReset": 11, "days": {}}})
        self.assertEqual(st, 200)
        backups = set(server.DATA_DIR.glob("before-reset-*.json")) - prior
        self.assertEqual(len(backups), 1)
        self.assertEqual(next(iter(backups)).read_bytes(), exact)

    def test_mentor_uses_v2_lesson_and_stage_sources(self):
        path = self.tmp / "v2.json"
        path.write_text(json.dumps({"version": 2, "days": [], "optionalDays": [{"day": 2000, "title": "Concurrency", "stageId": "systems", "lesson": {"goal": "Avoid deadlocks", "learn": "Processes", "apply": "Reproduce a race", "evidence": "Explain lock order", "resources": [{"title": "OSTEP"}]}}], "curriculum": {"goal": "Backend engineering", "stages": [{"id": "systems", "gate": ["Race test passes"], "sources": [{"title": "OSTEP", "scope": "Concurrency", "why": "Reason about shared state"}]}]}}))
        with mock.patch.object(ai, "PLAN_FILE", path), mock.patch.object(ai, "_PLAN", {"mtime": None, "data": None}):
            prompt = ai.system_instruction("chat", {"day": 2000})
        for text in ("Avoid deadlocks", "Explain lock order", "OSTEP", "Race test passes", "Reason about shared state", "Backend engineering"):
            self.assertIn(text, prompt)

    def test_app_serving(self):
        st, h, _ = self.req("GET", "/")
        self.assertEqual((st, h["Location"]), (302, "/app/"))
        st, _, data = self.req("GET", "/app/")
        self.assertIn(b"SPA", data)
        st, _, data = self.req("GET", "/app/assets/main.js")
        self.assertEqual(data, b"console.log(1)")
        st, _, data = self.req("GET", "/app/day/12")
        self.assertEqual((st, b"SPA" in data), (200, True))
        st, _, data = self.req("GET", "/app/../tracker-data/secrets.json")
        self.assertNotIn(b"apiKey", data)
        st, _, data = self.req("GET", "/covers/c.txt")
        self.assertEqual(data, b"cover")

    def test_tracker_data_never_served(self):
        (self.root / "tracker-data" / "secrets.json").write_text('{"apiKey": "x"}')
        for p in ("/tracker-data/secrets.json", "/Tracker-Data/secrets.json", "/./tracker-data/secrets.json",
                  "//tracker-data/secrets.json", "/%74racker-data/secrets.json", "/covers/../tracker-data/secrets.json"):
            for m in ("GET", "HEAD"):
                st, _, data = self.req(m, p)
                self.assertEqual(st, 404, (m, p))
                self.assertNotIn(b"apiKey", data)
        (self.root / "tracker-data" / "secrets.json").unlink()

    # ---- notes ----
    def test_notes_roundtrip(self):
        st, r = self.jreq("GET", "/api/notes/vol1_cpp/2")
        self.assertEqual(r, {"text": "", "exists": False})
        st, r = self.jreq("PUT", "/api/notes/vol1_cpp/2", {"text": "# أهلا\nhello world"})
        self.assertEqual(st, 200)
        self.assertTrue((self.root / "My-Study-Notes" / "Vol1" / "day-02.md").is_file())
        st, r = self.jreq("GET", "/api/notes/vol1_cpp/2")
        self.assertEqual(r, {"text": "# أهلا\nhello world", "exists": True})
        st, r = self.jreq("GET", "/api/notes/vol1_cpp")
        self.assertIn(2, [x["day"] for x in r])
        self.assertEqual(next(x for x in r if x["day"] == 2)["words"], 3)
        self.assertFalse(list((self.root / "My-Study-Notes" / "Vol1").glob("*.tmp")))

    def test_v2_lesson_notes_keep_stable_ids(self):
        n = 4294968295
        st, _ = self.jreq("PUT", f"/api/notes/vol1_cpp/{n}", {"text": "# v2 lesson\nkeep"})
        self.assertEqual(st, 200)
        st, r = self.jreq("GET", f"/api/notes/vol1_cpp/{n}")
        self.assertEqual(r["text"], "# v2 lesson\nkeep")
        _, listing = self.jreq("GET", "/api/notes/vol1_cpp")
        self.assertIn(n, [x["day"] for x in listing])
        st, asset = self.jreq("POST", f"/api/notes/vol1_cpp/assets?day={n}", PNG, {"Content-Type": "image/png"})
        self.assertEqual(st, 200)
        self.assertIn(f"day-{n}-", asset["path"])
        doc, _ = notes.build_export_html("vol1_cpp", "day", [n], "v2")
        self.assertIn("v2 lesson", doc)

    def test_traversal_rejected(self):
        bad = ["/api/notes/vol1_cpp/../x", "/api/notes/vol1_cpp/..%2F..%2Fx", "/api/notes/vol1_cpp/abc",
               "/api/notes/vol1_cpp/0", "/api/notes/vol1_cpp/4294968296", "/api/notes/vol1_cpp/-1",
               "/api/notes/..%2Fvol1_cpp/1", "/api/notes/Vol1/1", "/api/notes/vol1_cpp%2F../1",
               "/api/notes/vol1-cpp/1", "/api/notes/vol1_cpp/1.5"]
        for p in bad:
            st, _ = self.jreq("GET", p)
            self.assertIn(st, (400, 404), p)
            st, _ = self.jreq("PUT", p, {"text": "pwned"})
            self.assertIn(st, (400, 404), p)
        self.assertFalse(list(self.root.rglob("x")))
        with self.assertRaises(notes.NotesError):
            notes.note_path("../vol1_cpp", 1)
        with self.assertRaises(notes.NotesError):
            notes.note_path("vol1_cpp", "1/../2")
        with self.assertRaises(notes.NotesError):
            notes.parse_day(True)

    # ---- assets ----
    def test_png_upload(self):
        h = {"Content-Type": "image/png"}
        st, r = self.jreq("POST", "/api/notes/vol1_cpp/assets?day=4", PNG, h)
        self.assertEqual((st, r["path"]), (200, "assets/day-04-1.png"))
        st, r2 = self.jreq("POST", "/api/notes/vol1_cpp/assets?day=4", PNG, h)
        self.assertEqual(r2["path"], "assets/day-04-2.png")
        st, hh, data = self.req("GET", r["url"])
        self.assertEqual((st, data, hh["Content-Type"]), (200, PNG, "image/png"))
        st, _ = self.jreq("POST", "/api/notes/vol1_cpp/assets?day=4", b"GIF89a" + b"\x00" * 20, h)
        self.assertEqual(st, 400)
        st, _ = self.jreq("POST", "/api/notes/vol1_cpp/assets?day=4", PNG, {"Content-Type": "image/jpeg"})
        self.assertEqual(st, 415)
        st, _ = self.jreq("POST", "/api/notes/vol1_cpp/assets?day=x", PNG, h)
        self.assertEqual(st, 400)
        try:  # server refuses before reading the body, so the client may see a reset instead of 413
            st, _ = self.jreq("POST", "/api/notes/vol1_cpp/assets?day=4", PNG + b"\x00" * notes.MAX_PNG, h)
            self.assertEqual(st, 413)
        except (ConnectionResetError, BrokenPipeError):
            pass
        self.assertFalse((self.root / "My-Study-Notes" / "Vol1" / "assets" / "day-04-3.png").exists())
        st, _ = self.jreq("GET", "/api/notes/vol1_cpp/assets/..%2F..%2Fsecrets.json")
        self.assertEqual(st, 400)

    # ---- markdown / export ----
    def test_markdown(self):
        out = notes.md_to_html(
            "# Title\n\nنص **bold** و *it* و `x<y`\n\n```cpp\nint main(){ return a<b; }\n```\n\n"
            "- one\n- two\n  - nested\n\n1. a\n2. b\n\n> quote\n\n| a | b |\n|---|---|\n| 1 | 2 |\n\n"
            "[link](https://x.y) [bad](javascript:alert(1))\n<script>alert(1)</script>")
        self.assertIn('<h1 dir="auto">Title</h1>', out)
        self.assertIn("<strong>bold</strong>", out)
        self.assertIn("<em>it</em>", out)
        self.assertIn('<code dir="ltr">x&lt;y</code>', out)
        self.assertIn('<pre dir="ltr"><code class="language-cpp">int main(){ return a&lt;b; }</code></pre>', out)
        self.assertIn("<ul>", out)
        self.assertIn("nested", out)
        self.assertIn("<ol>", out)
        self.assertIn("<blockquote", out)
        self.assertIn("<table>", out)
        self.assertIn('<a href="https://x.y">link</a>', out)
        self.assertNotIn("javascript:", out)
        self.assertNotIn("<script>", out)

    def test_export_html_and_pdf(self):
        self.jreq("PUT", "/api/notes/vol1_cpp/5", {"text": "## Day five\n![shot](assets/day-05-1.png)\n![x](../../secret.png)"})
        self.jreq("PUT", "/api/notes/vol1_cpp/6", {"text": "six"})
        adir = self.root / "My-Study-Notes" / "Vol1" / "assets"
        adir.mkdir(parents=True, exist_ok=True)
        (adir / "day-05-1.png").write_bytes(PNG)
        captured = {}

        def fake_chrome(doc, out):
            captured["doc"] = doc
            Path(out).write_bytes(b"%PDF-1.4 fake")

        with mock.patch.object(notes, "chrome_pdf", fake_chrome):
            st, r = self.jreq("POST", "/api/notes/export",
                              {"vol": "vol1_cpp", "scope": "week", "days": [6, 5, 99], "title": "Week 1 ملاحظات"})
        self.assertEqual(st, 200, r)
        doc = captured["doc"]
        self.assertIn('dir="rtl"', doc)
        self.assertIn("size: A4", doc)
        self.assertIn('href="#day-6"', doc)
        self.assertLess(doc.index('id="day-6"'), doc.index('id="day-5"'))
        self.assertIn((adir / "day-05-1.png").resolve().as_uri(), doc)
        self.assertNotIn("secret.png", doc.split("<body>")[1].replace('class="missing">[x]', ""))
        self.assertTrue(r["url"].startswith("/My-Study-Notes/Exports/"))
        files = list((self.root / "My-Study-Notes" / "Exports").glob("*.pdf"))
        self.assertEqual(len(files), 1)
        st, _, data = self.req("GET", r["url"])
        self.assertEqual(data, b"%PDF-1.4 fake")
        with mock.patch.object(notes, "chrome_pdf", fake_chrome):
            st, _ = self.jreq("POST", "/api/notes/export", {"vol": "../x", "scope": "day", "days": [1]})
            self.assertEqual(st, 400)
            st, _ = self.jreq("POST", "/api/notes/export", {"vol": "vol1_cpp", "scope": "day", "days": [77]})
            self.assertEqual(st, 400)

    # ---- ai ----
    def test_ai_config_never_echoes_key(self):
        st, r = self.jreq("GET", "/api/ai/status")
        self.assertEqual((r["configured"], r["provider"]), (False, "agy"))
        self.assertIsInstance(r["requestsToday"], int)
        self.assertEqual(set(r), {"configured", "provider", "providerLabel", "model", "effort", "customCommand", "hasApiKey", "requestsToday", "available"})
        st, h, raw = self.req("PUT", "/api/ai/config", {"provider": "gemini-api", "apiKey": FAKE_KEY, "model": "gemini-x"})
        self.assertEqual(st, 200)
        self.assertNotIn(FAKE_KEY.encode(), raw)
        self.assertEqual(json.loads(raw)["configured"], True)
        st, h, raw = self.req("GET", "/api/ai/status")
        self.assertNotIn(FAKE_KEY.encode(), raw)
        self.assertEqual(json.loads(raw)["model"], "gemini-x")
        sp = self.root / "tracker-data" / "secrets.json"
        self.assertEqual(oct(sp.stat().st_mode & 0o777), "0o600")
        st, _ = self.jreq("PUT", "/api/ai/config", {"model": "bad model!"})
        self.assertEqual(st, 400)
        st, raw = self.jreq("PUT", "/api/ai/config", {"provider": "", "apiKey": "", "model": ""})
        self.assertEqual(raw["configured"], False)

    def test_ai_chat_sse(self):
        ai.save_config({"provider": "gemini-api", "apiKey": FAKE_KEY})
        seen = {}
        lines = [b'data: {"candidates":[{"content":{"parts":[{"text":"\xd8\xa3\xd9\x87\xd9\x84\xd8\xa7 "}]}}]}\r\n', b"\r\n",
                 b'data: {"candidates":[{"content":{"parts":[{"text":"pointer"}]}}]}\r\n', b"\r\n"]

        def fake_urlopen(req, timeout=None):
            seen["url"], seen["key"] = req.full_url, req.get_header("X-goog-api-key")
            seen["payload"] = json.loads(req.data)
            return FakeResp(lines)

        before = ai.requests_today()
        with mock.patch.object(ai.urllib.request, "urlopen", fake_urlopen):
            st, h, raw = self.req("POST", "/api/ai/chat", {
                "mode": "hint", "messages": [{"role": "user", "text": "ساعدني"}],
                "context": {"day": 3, "hintLevel": 2, "pageText": "P" * 20000, "selection": "sel",
                            "stats": {"streak": 4}}})
        self.assertEqual(st, 200)
        self.assertTrue(h["Content-Type"].startswith("text/event-stream"))
        events = [json.loads(l[6:]) for l in raw.decode().split("\n") if l.startswith("data: ")]
        self.assertEqual(events, [{"text": "أهلا pointer"}, {"done": True}])  # levels 1-3 are buffered for the code guard
        self.assertIn(":streamGenerateContent?alt=sse", seen["url"])
        self.assertIn("/models/gemini-3.5-flash-lite:", seen["url"])
        self.assertEqual(seen["key"], FAKE_KEY)
        sysi = seen["payload"]["systemInstruction"]["parts"][0]["text"]
        self.assertIn("Pointers day", sysi)
        self.assertIn("Watermelon", sysi)
        self.assertIn("ممنوع", sysi)
        self.assertIn("مستوى التلميح ٢", sysi)
        self.assertIn('"streak": 4', sysi)
        self.assertNotIn("P" * 12001, sysi)
        self.assertEqual(ai.requests_today(), before + 1)
        self.assertNotIn(FAKE_KEY.encode(), raw)

        def http_err(req, timeout=None):
            raise ai.urllib.error.HTTPError(req.full_url, 403, "Forbidden", {"x-goog-api-key": FAKE_KEY}, None)

        with mock.patch.object(ai.urllib.request, "urlopen", http_err):
            st, h, raw = self.req("POST", "/api/ai/chat", {"mode": "chat", "messages": [{"role": "user", "text": "x"}]})
        ev = [json.loads(l[6:]) for l in raw.decode().split("\n") if l.startswith("data: ")]
        self.assertEqual(len(ev), 1)
        self.assertIn("403", ev[0]["error"])
        self.assertNotIn(FAKE_KEY.encode(), raw)
        ai.save_config({"provider": "", "apiKey": ""})

    # ---------- mock interviews ----------
    IV_CTX = {"company": {"id": "amz", "name": "Amazon", "levelName": "SDE I"},
              "values": [{"id": "ownership", "en": "Ownership", "what": "Act like an owner"},
                         {"id": "dive-deep", "en": "Dive Deep", "what": "Know the details"}],
              "question": "Tell me about a time you missed a deadline.", "level": "L4", "kind": "behavioral",
              "transcript": [{"role": "model", "text": "Tell me about a time."}, {"role": "user", "text": "I led a migration."}]}

    def _json_with(self, mode, reply_obj=None, raw_text=None, ctx=None):
        ai.save_config({"provider": "gemini-api", "apiKey": FAKE_KEY})
        text = raw_text if raw_text is not None else json.dumps(reply_obj)
        seen = {}

        def fake_open(req, timeout=None):
            seen["payload"] = json.loads(req.data)
            return FakeResp(body=json.dumps({"candidates": [{"content": {"parts": [{"text": text}]}}]}).encode())

        with mock.patch.object(ai.urllib.request, "urlopen", fake_open):
            st, out = self.jreq("POST", "/api/ai/json", {"mode": mode, "context": ctx or self.IV_CTX})
        ai.save_config({"provider": "", "apiKey": ""})
        return st, out, seen.get("payload")

    def test_interviewer_prompt_has_company_values(self):
        sysi = ai.system_instruction("interviewer", self.IV_CTX)
        self.assertIn("Amazon", sysi)
        self.assertIn("ownership: Ownership - Act like an owner", sysi)
        self.assertIn("dive-deep", sysi)
        self.assertIn(ai.END_PHRASE, sysi)
        self.assertIn("English", sysi)
        self.assertNotIn("المِنتور", sysi)
        d = ai.system_instruction("interviewer", {**self.IV_CTX, "kind": "design"})
        self.assertIn("system design", d)
        c = ai.system_instruction("interviewer", {**self.IV_CTX, "kind": "coding"})
        self.assertIn("Never give the solution", c)

    def test_interviewer_chat_route(self):
        ai.save_config({"provider": "gemini-api", "apiKey": FAKE_KEY})
        seen = {}
        lines = [b'data: {"candidates":[{"content":{"parts":[{"text":"Walk me through it."}]}}]}\r\n', b"\r\n"]

        def fake_urlopen(req, timeout=None):
            seen["payload"] = json.loads(req.data)
            return FakeResp(lines)

        with mock.patch.object(ai.urllib.request, "urlopen", fake_urlopen):
            st, h, raw = self.req("POST", "/api/ai/chat", {"mode": "interviewer", "messages": [{"role": "user", "text": "Begin."}], "context": self.IV_CTX})
        ai.save_config({"provider": "", "apiKey": ""})
        events = [json.loads(l[6:]) for l in raw.decode().split("\n") if l.startswith("data: ")]
        self.assertEqual(events[0], {"text": "Walk me through it."})
        self.assertIn("Dive Deep", seen["payload"]["systemInstruction"]["parts"][0]["text"])

    def test_behavioral_grade_clamped_and_validated(self):
        st, out, payload = self._json_with("behavioral_grade", {
            "scores": {"star": 9, "ownership": 0, "impact": "3", "values": 2.6, "level": -5},
            "overall": 99, "valuesShown": ["ownership", "bogus", "ownership", 7, "dive-deep"],
            "strengths": ["كويس", "", 5], "gaps": ["محتاج أرقام"], "outline": ["Situation", "Action"],
            "redFlags": []})
        self.assertEqual(st, 200)
        self.assertEqual(out["scores"], {"star": 4, "ownership": 1, "impact": 3, "values": 3, "level": 1})
        self.assertEqual(out["overall"], 4)
        self.assertEqual(out["valuesShown"], ["ownership", "dive-deep"])  # unknown ids + dupes dropped
        self.assertEqual(out["strengths"], ["كويس"])
        self.assertEqual(out["outline"], ["Situation", "Action"])
        self.assertEqual(out["redFlags"], [])
        self.assertIn("Amazon", payload["systemInstruction"]["parts"][0]["text"])
        self.assertIn("I led a migration.", payload["contents"][0]["parts"][0]["text"])

    def test_design_grade_clamped(self):
        st, out, _ = self._json_with("design_grade", {
            "scores": {"requirements": 5, "api": 2, "data": 3, "scale": 0, "tradeoffs": 4}, "overall": 3.4,
            "strengths": ["a"], "gaps": ["b"]}, ctx={**self.IV_CTX, "kind": "design"})
        self.assertEqual(st, 200)
        self.assertEqual(out["scores"], {"requirements": 4, "api": 2, "data": 3, "scale": 1, "tradeoffs": 4})
        self.assertEqual(out["overall"], 3)
        self.assertNotIn("valuesShown", out)

    def test_grade_bad_model_json_is_graceful(self):
        for kw in ({"raw_text": "{not json"}, {"reply_obj": {"overall": 3}}, {"reply_obj": {"scores": {"star": 3}}},
                   {"reply_obj": ["x"]}):
            st, out, _ = self._json_with("behavioral_grade", **kw)
            self.assertIn("error", out)
            self.assertNotIn("Traceback", json.dumps(out))
        st, out, _ = self._json_with("behavioral_grade", {"scores": {}}, ctx={**self.IV_CTX, "transcript": []})
        self.assertIn("error", out)

    DG = {"nodes": [{"id": "lb", "type": "lb", "label": "LB"}, {"id": "app", "type": "app", "label": "App"}],
          "edges": [{"from": "lb", "to": "app"}]}

    def _dg(self, mode, reply, graph=None, **kw):
        ctx = {"question": "Design X", "transcript": [{"role": "user", "text": "I'd add a cache and a db."}],
               "graph": graph or self.DG}
        ctx.update(kw)
        return self._json_with(mode, reply, ctx=ctx)

    def test_diagram_drops_unknown_type_and_dangling_edge(self):
        st, out, _ = self._dg("design_diagram", {
            "add": [{"id": "Redis Cache!", "type": "cache", "label": "Redis"}, {"id": "x", "type": "blockchain", "label": "X"},
                    {"id": "db", "type": "db", "label": "PG", "params": {"role": "weird"}}],
            "connect": [["app", "Redis Cache!"], ["app", "x"], ["app", "ghost"], ["app", "db"], ["app", "app"]],
            "remove": ["lb", "nope"], "note": "Added cache."})
        self.assertEqual(st, 200)
        self.assertEqual([n["type"] for n in out["add"]], ["cache", "db"])
        self.assertEqual(out["add"][0]["id"], "redis-cache")
        self.assertEqual(out["add"][1]["params"], {"role": "primary"})
        self.assertEqual(out["connect"], [["app", "redis-cache"], ["app", "db"]])
        self.assertEqual(out["remove"], ["lb"])

    def test_diagram_ids_unique_and_edge_to_removed_dropped(self):
        st, out, _ = self._dg("design_diagram", {
            "add": [{"id": "app", "type": "app", "label": "App2"}, {"id": "a" * 40, "type": "worker", "label": "W"}],
            "connect": [["lb", "app"], ["app", "lb"]], "remove": ["lb"], "note": ""})
        self.assertEqual(out["add"][0]["id"], "app-2")
        self.assertLessEqual(len(out["add"][1]["id"]), 24)
        self.assertEqual(out["connect"], [])  # lb removed; ("lb","app") hits removed endpoint

    def test_diagram_node_cap(self):
        g = {"nodes": [{"id": f"n{i}", "type": "app", "label": "A"} for i in range(23)], "edges": []}
        st, out, _ = self._dg("design_diagram", {
            "add": [{"id": f"c{i}", "type": "cache", "label": "C"} for i in range(6)], "connect": [], "remove": [], "note": ""}, graph=g)
        self.assertEqual(len(out["add"]), 2)  # 23 + 2 = 25

    def test_diagram_needs_candidate_and_bad_json(self):
        st, out, _ = self._dg("design_diagram", {"add": []}, transcript=[])
        self.assertIn("error", out)
        for kw in ({"raw_text": "{oops"}, {"reply_obj": ["x"]}):
            st, out, _ = self._json_with("design_diagram", ctx={"question": "q", "graph": self.DG,
                                         "transcript": [{"role": "user", "text": "hi"}]}, **kw)
            self.assertIn("error", out)
            self.assertNotIn("Traceback", json.dumps(out))

    def test_critique_drops_unknown_node_and_kind(self):
        st, out, payload = self._dg("design_critique", {
            "issues": [{"nodeId": "app", "kind": "spof", "ar": "السيرفر ده نقطة فشل واحدة"},
                       {"nodeId": "ghost", "kind": "bottleneck", "ar": "عنق زجاجة"},
                       {"nodeId": None, "kind": "magic", "ar": "x"}, {"kind": "missing", "ar": ""}]
                      + [{"nodeId": "lb", "kind": "security", "ar": "a"}] * 20,
            "strengths": ["كويس"] * 20, "followups": ["How to shard?"] * 20}, targetQps=5000)
        self.assertEqual(st, 200)
        self.assertEqual(out["issues"][0]["nodeId"], "app")
        self.assertIsNone(out["issues"][1]["nodeId"])
        self.assertTrue(all(i["kind"] in ai.CRITIQUE_KINDS for i in out["issues"]))
        self.assertLessEqual(len(out["issues"]), 8)
        self.assertLessEqual(len(out["strengths"]), 5)
        self.assertLessEqual(len(out["followups"]), 4)
        self.assertIn("5000 QPS", payload["contents"][0]["parts"][0]["text"])

    def test_critique_bad_json_graceful(self):
        st, out, _ = self._json_with("design_critique", raw_text="nope", ctx={"question": "q", "graph": self.DG, "transcript": []})
        self.assertIn("error", out)

    def _hint_sse(self, replies, context, body_extra=None):
        """POST a hint chat with mocked Gemini returning each reply in turn; returns (events, payloads)."""
        ai.save_config({"provider": "gemini-api", "apiKey": FAKE_KEY})
        payloads, it = [], iter(replies)

        def fake_urlopen(req, timeout=None):
            payloads.append(json.loads(req.data))
            t = next(it)
            return FakeResp([b"data: " + json.dumps({"candidates": [{"content": {"parts": [{"text": t}]}}]}).encode() + b"\r\n", b"\r\n"])

        body = {"mode": "hint", "messages": [{"role": "user", "text": "ساعدني"}], "context": context}
        body.update(body_extra or {})
        try:
            with mock.patch.object(ai.urllib.request, "urlopen", fake_urlopen):
                st, h, raw = self.req("POST", "/api/ai/chat", body)
        finally:
            ai.save_config({"provider": "", "apiKey": ""})
        self.assertEqual(st, 200)
        self.assertNotIn(FAKE_KEY.encode(), raw)
        return [json.loads(l[6:]) for l in raw.decode().split("\n") if l.startswith("data: ")], payloads

    def test_hint_level_prompts(self):
        for lvl, needle in ((1, "بسؤال"), (2, "الفكرة"), (3, "خطوات"), (4, "مراجعة كودك"), (5, "الحل")):
            sysi = ai.system_instruction("hint", {"hintLevel": lvl, "code": "int main(){}"})
            self.assertIn("مستوى التلميح " + "١٢٣٤٥"[lvl - 1], sysi)
            self.assertIn(needle, sysi)
        self.assertIn("ممنوع تمامًا أي كود", ai.system_instruction("hint", {"level": 1}))
        self.assertIn("int main(){}", ai.system_instruction("hint", {"level": 4, "code": "int main(){}"}))
        self.assertNotIn("int main(){}", ai.system_instruction("hint", {"level": 2, "code": "int main(){}"}))
        self.assertEqual(ai.hint_level({"level": 99}), 5)
        self.assertEqual(ai.hint_level({"level": "x"}), 1)
        self.assertEqual(ai.hint_level({"hintLevel": 2}, level=4), 4)

    def test_hint_guard_regenerates_once(self):
        bad = "جرّب كده:\n```cpp\nint x;\n```"
        ev, pl = self._hint_sse([bad, "فكّر في الـ prefix sums."], {"level": 2})
        self.assertEqual(ev, [{"text": "فكّر في الـ prefix sums."}, {"done": True}])
        self.assertEqual(len(pl), 2)
        self.assertIn("ممنوع", pl[1]["systemInstruction"]["parts"][0]["text"])
        self.assertNotIn("code block وده ممنوع", pl[0]["systemInstruction"]["parts"][0]["text"])

    def test_hint_guard_strips_when_retry_still_codes(self):
        bad = "ابدأ:\n```cpp\nint x;\n```\nوبعدين فكّر."
        ev, pl = self._hint_sse([bad, bad + "\n```\nunclosed"], {"level": 3})
        text = ev[0]["text"]
        self.assertEqual(len(pl), 2)
        self.assertNotIn("```", text)
        self.assertNotIn("int x", text)
        self.assertIn("وبعدين فكّر", text)

    def test_hint_level_1_clean_single_call(self):
        ev, pl = self._hint_sse(["لاحظ الـ constraints. إيه أصغر input ممكن؟"], {"level": 1})
        self.assertEqual(len(pl), 1)
        self.assertEqual(ev[-1], {"done": True})

    def test_hint_level_4_and_5_not_guarded(self):
        code = "الغلط في السطر ٣:\n```cpp\nint i = 0;\n```"
        ev, pl = self._hint_sse([code], {"level": 4, "code": "for(int i=0;i<=n;i++)"})
        self.assertEqual(len(pl), 1)
        self.assertIn("```", ev[0]["text"])
        self.assertIn("for(int i=0;i<=n;i++)", pl[0]["systemInstruction"]["parts"][0]["text"])

    def test_hint_level_5_needs_confirm(self):
        ev, pl = self._hint_sse([], {"level": 5})
        self.assertEqual(pl, [])
        self.assertIn("تأكيد", ev[0]["error"])
        ev, pl = self._hint_sse(["```cpp\nint main(){}\n```"], {"level": 5, "confirmSolution": True})
        self.assertEqual(len(pl), 1)
        self.assertIn("```", ev[0]["text"])

    def test_ai_chat_without_key(self):
        st, h, raw = self.req("POST", "/api/ai/chat", {"mode": "chat", "messages": [{"role": "user", "text": "x"}]})
        ev = json.loads(raw.decode().split("data: ")[1])
        self.assertIn("error", ev)

    def test_ai_json_quiz(self):
        ai.save_config({"provider": "gemini-api", "apiKey": FAKE_KEY})
        quiz = {"questions": [{"q": "q?", "choices": ["a", "b", "c", "d"], "answer": 1, "why": "w"}] * 5}
        seen = {}

        def fake_urlopen(req, timeout=None):
            seen["payload"] = json.loads(req.data)
            seen["url"] = req.full_url
            body = {"candidates": [{"content": {"parts": [{"text": json.dumps(quiz)}]}}]}
            return FakeResp(body=json.dumps(body).encode())

        with mock.patch.object(ai.urllib.request, "urlopen", fake_urlopen), \
                mock.patch.object(ai.json, "load", lambda r: json.loads(r.read())):
            st, r = self.jreq("POST", "/api/ai/json", {"mode": "quiz", "context": {"pageText": "vectors"}})
        self.assertEqual((st, r), (200, quiz))
        self.assertTrue(seen["url"].endswith(":generateContent"))
        gc = seen["payload"]["generationConfig"]
        self.assertEqual(gc["responseMimeType"], "application/json")
        self.assertIn("questions", gc["responseSchema"]["properties"])
        st, r = self.jreq("POST", "/api/ai/json", {"mode": "quiz", "context": {}})
        self.assertEqual(st, 502)
        ai.save_config({"provider": "", "apiKey": ""})

    # ---------- local terminal CLI providers ----------
    def _make_fake_popen(self, stdout_text="", stderr_text="", returncode=0, out_file_text=None, seen=None):
        import io

        class FakeProc:
            def __init__(self, argv, **kw):
                if seen is not None:
                    seen.append({"argv": argv, "cwd": kw.get("cwd"), "env": kw.get("env"), "stdin": ""})
                self.stdin = io.StringIO()
                self._orig_close = self.stdin.close

                def _cap_close():
                    if seen is not None and not self.stdin.closed:
                        seen[-1]["stdin"] = self.stdin.getvalue()
                    self._orig_close()

                self.stdin.close = _cap_close
                self.stdout = io.StringIO(stdout_text)
                self.stderr = io.StringIO(stderr_text)
                self.returncode = returncode
                self._argv = argv
                if out_file_text is not None and "-o" in argv:
                    Path(argv[argv.index("-o") + 1]).write_text(out_file_text, encoding="utf-8")

            def poll(self):
                return self.returncode

            def wait(self, timeout=None):
                return self.returncode

            def communicate(self, timeout=None):
                return self.stdout.read(), self.stderr.read()

            def terminate(self):
                pass

            def kill(self):
                pass

        return FakeProc

    def test_local_cli_auto_detect_and_config(self):
        fake_bins = {"agy": "/usr/local/bin/agy", "codex": "/usr/local/bin/codex"}
        with mock.patch.object(ai, "_resolve_bin", lambda n: fake_bins.get(n)):
            st, r = self.jreq("GET", "/api/ai/status")
            self.assertEqual(st, 200)
            self.assertEqual(r["provider"], "agy")
            self.assertTrue(r["configured"])
            self.assertTrue(r["available"]["agy"]["installed"])
            self.assertTrue(r["available"]["codex"]["installed"])
            self.assertFalse(r["available"]["claude"]["installed"])

            st, r = self.jreq("PUT", "/api/ai/config", {"provider": "codex", "model": "o3"})
            self.assertEqual((st, r["provider"], r["model"], r["configured"]), (200, "codex", "o3", True))

            st, _ = self.jreq("PUT", "/api/ai/config", {"provider": "bogus"})
            self.assertEqual(st, 400)
            st, _ = self.jreq("PUT", "/api/ai/config", {"customCommand": "bad\nline"})
            self.assertEqual(st, 400)
            st, _ = self.jreq("PUT", "/api/ai/config", {"customCommand": 'unclosed "quote'})
            self.assertEqual(st, 400)
        ai.save_config({"provider": "", "model": "", "customCommand": ""})

    def test_cli_chat_sse_providers(self):
        bins = {"agy": "/bin/agy", "codex": "/bin/codex", "claude": "/bin/claude", "mycli": "/bin/mycli"}
        cases = [
            ("agy", "", "\n".join([
                json.dumps({"event": "step_update", "step_update": {"step_type": "agent_response", "text_delta": "أهلا "}}),
                json.dumps({"event": "step_update", "step_update": {"step_type": "agent_response", "text_delta": "من agy"}}),
                json.dumps({"event": "result", "result": {"status": "SUCCESS", "response": "أهلا من agy"}}),
            ]) + "\n", "أهلا من agy"),
            ("codex", "", "\n".join([
                json.dumps({"type": "item.updated", "item": {"id": "m1", "type": "agent_message", "text": "أهلا "}}),
                json.dumps({"type": "item.completed", "item": {"id": "m1", "type": "agent_message", "text": "أهلا من codex"}}),
                json.dumps({"type": "turn.completed"}),
            ]) + "\n", "أهلا من codex"),
            ("claude", "", "\n".join([
                json.dumps({"type": "stream_event", "event": {"type": "content_block_delta", "delta": {"type": "text_delta", "text": "أهلا "}}}),
                json.dumps({"type": "stream_event", "event": {"type": "content_block_delta", "delta": {"type": "text_delta", "text": "من claude"}}}),
                json.dumps({"type": "assistant", "message": {"content": [{"type": "text", "text": "أهلا من claude"}]}}),
                json.dumps({"type": "result", "is_error": False, "result": "أهلا من claude"}),
            ]) + "\n", "أهلا من claude"),
            ("custom", "mycli --fast", "خط أول\nخط تاني\n", "خط أول\nخط تاني\n"),
        ]
        try:
            for pid, custom_cmd, stdout_txt, expected in cases:
                seen = []
                ai.save_config({"provider": pid, "model": "", "customCommand": custom_cmd})
                with mock.patch.object(ai, "_resolve_bin", lambda n: bins.get(n)), \
                        mock.patch.object(ai.subprocess, "Popen", self._make_fake_popen(stdout_text=stdout_txt, seen=seen)):
                    st, h, raw = self.req("POST", "/api/ai/chat", {
                        "mode": "chat", "messages": [{"role": "user", "text": "اشرح pointers"}],
                        "context": {"day": 3}})
                self.assertEqual(st, 200)
                events = [json.loads(l[6:]) for l in raw.decode().split("\n") if l.startswith("data: ")]
                self.assertEqual(events[-1], {"done": True})
                joined = "".join(e["text"] for e in events if "text" in e)
                self.assertEqual(joined, expected)
                self.assertNotEqual(Path(seen[0]["cwd"]).resolve(), self.root.resolve())
                self.assertIn("Pointers day", (seen[0]["stdin"] or "") + " " + " ".join(seen[0]["argv"]))
        finally:
            ai.save_config({"provider": "", "model": "", "customCommand": ""})

    def test_cli_json_modes_and_hint_guard(self):
        quiz = {"questions": [{"q": "q?", "choices": ["a", "b", "c", "d"], "answer": 0, "why": "w"}] * 5}
        bins = {"agy": "/bin/agy", "codex": "/bin/codex", "claude": "/bin/claude"}
        try:
            ai.save_config({"provider": "agy"})
            seen = []
            fenced = json.dumps({"result": {"status": "SUCCESS", "response": f"```json\n{json.dumps(quiz)}\n```"}})
            with mock.patch.object(ai, "_resolve_bin", lambda n: bins.get(n)), \
                    mock.patch.object(ai.subprocess, "Popen", self._make_fake_popen(stdout_text=fenced, seen=seen)):
                st, r = self.jreq("POST", "/api/ai/json", {"mode": "quiz", "context": {"pageText": "linked lists"}})
            self.assertEqual((st, r), (200, quiz))
            schema_arg = seen[0]["argv"][seen[0]["argv"].index("--json-schema") + 1]
            self.assertEqual(json.loads(schema_arg)["type"], "object")

            ai.save_config({"provider": "codex"})
            seen = []
            with mock.patch.object(ai, "_resolve_bin", lambda n: bins.get(n)), \
                    mock.patch.object(ai.subprocess, "Popen", self._make_fake_popen(out_file_text=json.dumps(quiz), seen=seen)):
                st, r = self.jreq("POST", "/api/ai/json", {"mode": "quiz", "context": {"pageText": "arrays"}})
            self.assertEqual((st, r), (200, quiz))

            ai.save_config({"provider": "agy"})
            replies = iter([
                json.dumps({"event": "result", "result": {"status": "SUCCESS", "response": "```cpp\nint x;\n```"}}) + "\n",
                json.dumps({"event": "result", "result": {"status": "SUCCESS", "response": "فكّر في الحدود الأول."}}) + "\n",
            ])

            def fake_popen(argv, **kw):
                return self._make_fake_popen(stdout_text=next(replies))(argv, **kw)

            with mock.patch.object(ai, "_resolve_bin", lambda n: bins.get(n)), \
                    mock.patch.object(ai.subprocess, "Popen", fake_popen):
                st, _, raw = self.req("POST", "/api/ai/chat", {
                    "mode": "hint", "messages": [{"role": "user", "text": "help"}], "context": {"level": 1}})
            events = [json.loads(l[6:]) for l in raw.decode().split("\n") if l.startswith("data: ")]
            self.assertEqual(events, [{"text": "فكّر في الحدود الأول."}, {"done": True}])
        finally:
            ai.save_config({"provider": "", "model": "", "customCommand": ""})

    def test_ai_test_endpoint(self):
        bins = {"agy": "/bin/agy"}
        ok_out = json.dumps({"event": "result", "result": {"status": "SUCCESS", "response": "OK"}}) + "\n"
        with mock.patch.object(ai, "_resolve_bin", lambda n: bins.get(n)), \
                mock.patch.object(ai.subprocess, "Popen", self._make_fake_popen(stdout_text=ok_out)):
            st, r = self.jreq("POST", "/api/ai/test", {"provider": "agy"})
            self.assertEqual(st, 200)
            self.assertTrue(r["ok"])
            self.assertEqual(r["reply"], "OK")
        with mock.patch.object(ai, "_resolve_bin", lambda n: bins.get(n)), \
                mock.patch.object(ai.subprocess, "Popen", self._make_fake_popen(stdout_text="", stderr_text="auth required", returncode=1)):
            st, r = self.jreq("POST", "/api/ai/test", {"provider": "agy"})
            self.assertEqual(st, 502)
            self.assertIn("auth required", r["error"])

    def test_cli_effort_and_model_mapping(self):
        bins = {"agy": "/bin/agy", "codex": "/bin/codex", "claude": "/bin/claude"}
        with mock.patch.object(ai, "_resolve_bin", lambda n: bins.get(n)):
            st, r = self.jreq("PUT", "/api/ai/config", {"model": "gemini-4-neon"})
            self.assertEqual((st, r["provider"], r["model"]), (200, "agy", "gemini-4-neon"))

            st, r = self.jreq("PUT", "/api/ai/config", {"provider": "agy", "model": "gemini-4-neon", "effort": "high"})
            self.assertEqual((st, r["model"], r["effort"]), (200, "gemini-4-neon", "high"))
            argv_agy, _, _ = ai._cli_build_invocation(ai.config(), "sys", [{"role": "user", "parts": [{"text": "hi"}]}], self.root)
            self.assertIn("gemini-4-neon-high", argv_agy)

            st, r = self.jreq("PUT", "/api/ai/config", {"provider": "agy", "model": "", "effort": "low"})
            self.assertEqual((st, r["effort"]), (200, "low"))
            argv_def, _, _ = ai._cli_build_invocation(ai.config(), "sys", [{"role": "user", "parts": [{"text": "hi"}]}], self.root)
            self.assertEqual(argv_def[argv_def.index("--effort") + 1], "low")

            self.jreq("PUT", "/api/ai/config", {"provider": "codex", "model": "o3", "effort": "high"})
            argv_codex, _, _ = ai._cli_build_invocation(ai.config(), "sys", [{"role": "user", "parts": [{"text": "hi"}]}], self.root)
            self.assertIn('model_reasoning_effort="high"', argv_codex)

            self.jreq("PUT", "/api/ai/config", {"provider": "claude", "model": "sonnet", "effort": "high"})
            argv_claude, _, _ = ai._cli_build_invocation(ai.config(), "sys", [{"role": "user", "parts": [{"text": "hi"}]}], self.root)
            self.assertEqual(argv_claude[argv_claude.index("--effort") + 1], "high")

            st, _ = self.jreq("PUT", "/api/ai/config", {"effort": "ultra"})
            self.assertEqual(st, 400)
        ai.save_config({"provider": "", "model": "", "effort": ""})

    def test_cli_stateful_session_resume_and_diff(self):
        bins = {"agy": "/bin/agy"}
        skey = "rehlti-chat-day-3"
        try:
            ai.save_config({"provider": "agy", "model": "", "effort": ""})
            ai.reset_session(skey)
            seen = []
            turn1_out = json.dumps({"event": "result", "conversation_id": "conv-1", "result": {"status": "SUCCESS", "conversation_id": "conv-1", "response": "جواب ١"}}) + "\n"
            turn2_out = json.dumps({"event": "result", "conversation_id": "conv-1", "result": {"status": "SUCCESS", "conversation_id": "conv-1", "response": "جواب ٢"}}) + "\n"
            turn3_out = json.dumps({"event": "result", "conversation_id": "conv-1", "result": {"status": "SUCCESS", "conversation_id": "conv-1", "response": "جواب ٣"}}) + "\n"
            turn4_out = json.dumps({"event": "result", "conversation_id": "conv-2", "result": {"status": "SUCCESS", "conversation_id": "conv-2", "response": "جواب ٤"}}) + "\n"

            with mock.patch.object(ai, "_resolve_bin", lambda n: bins.get(n)):
                with mock.patch.object(ai.subprocess, "Popen", self._make_fake_popen(stdout_text=turn1_out, seen=seen)):
                    st, _, raw = self.req("POST", "/api/ai/chat", {
                        "mode": "page",
                        "messages": [{"role": "user", "text": "سؤال أول"}],
                        "context": {"sessionKey": skey, "day": 3, "pageText": "Page A text"}})
                self.assertEqual(st, 200)
                self.assertNotIn("--conversation", seen[0]["argv"])
                self.assertIn("Page A text", " ".join(seen[0]["argv"]))
                self.assertEqual(Path(seen[0]["cwd"]).resolve(), (self.root / "tracker-data" / "ai-workdir").resolve())

                with mock.patch.object(ai.subprocess, "Popen", self._make_fake_popen(stdout_text=turn2_out, seen=seen)):
                    st, _, raw = self.req("POST", "/api/ai/chat", {
                        "mode": "page",
                        "messages": [{"role": "user", "text": "سؤال أول"}, {"role": "model", "text": "جواب ١"}, {"role": "user", "text": "سؤال تاني"}],
                        "context": {"sessionKey": skey, "day": 3, "pageText": "Page A text"}})
                self.assertEqual(st, 200)
                self.assertEqual(seen[1]["argv"][seen[1]["argv"].index("--conversation") + 1], "conv-1")
                p2 = next(a for a in seen[1]["argv"] if a.startswith("--print="))
                self.assertEqual(p2, "--print=سؤال تاني")
                self.assertNotIn("Page A text", p2)
                self.assertNotIn("Pointers day", p2)

                with mock.patch.object(ai.subprocess, "Popen", self._make_fake_popen(stdout_text=turn3_out, seen=seen)):
                    st, _, raw = self.req("POST", "/api/ai/chat", {
                        "mode": "page",
                        "messages": [{"role": "user", "text": "سؤال تالت"}],
                        "context": {"sessionKey": skey, "day": 3, "pageText": "Page B text", "selection": "sel X"}})
                self.assertEqual(st, 200)
                p3 = next(a for a in seen[2]["argv"] if a.startswith("--print="))
                self.assertIn("Page B text", p3)
                self.assertIn("sel X", p3)
                self.assertNotIn("Page A text", p3)
                self.assertNotIn("Pointers day", p3)

                st, r = self.jreq("POST", "/api/ai/session/reset", {"sessionKey": skey})
                self.assertEqual((st, r["ok"]), (200, True))
                with mock.patch.object(ai.subprocess, "Popen", self._make_fake_popen(stdout_text=turn4_out, seen=seen)):
                    st, _, _ = self.req("POST", "/api/ai/chat", {
                        "mode": "page",
                        "messages": [{"role": "user", "text": "جلسة جديدة"}],
                        "context": {"sessionKey": skey, "day": 3, "pageText": "Page B text"}})
                self.assertEqual(st, 200)
                self.assertNotIn("--conversation", seen[3]["argv"])
        finally:
            ai.reset_session(skey)
            ai.save_config({"provider": "", "model": "", "effort": ""})

    def test_cli_resume_fallback_and_codex_claude_flags(self):
        bins = {"codex": "/bin/codex", "claude": "/bin/claude", "agy": "/bin/agy"}
        skey = "rehlti-chat-fallback"
        try:
            ai.save_config({"provider": "codex", "model": "", "effort": ""})
            ai.reset_session(skey)
            seen = []
            c1 = "\n".join([
                json.dumps({"type": "thread.started", "thread_id": "th-99"}),
                json.dumps({"type": "item.completed", "item": {"id": "m1", "type": "agent_message", "text": "c1"}}),
            ]) + "\n"
            c2 = json.dumps({"type": "item.completed", "item": {"id": "m2", "type": "agent_message", "text": "c2"}}) + "\n"
            with mock.patch.object(ai, "_resolve_bin", lambda n: bins.get(n)):
                with mock.patch.object(ai.subprocess, "Popen", self._make_fake_popen(stdout_text=c1, seen=seen)):
                    self.req("POST", "/api/ai/chat", {"mode": "chat", "messages": [{"role": "user", "text": "u1"}], "context": {"sessionKey": skey}})
                self.assertNotIn("--ephemeral", seen[0]["argv"])
                with mock.patch.object(ai.subprocess, "Popen", self._make_fake_popen(stdout_text=c2, seen=seen)):
                    self.req("POST", "/api/ai/chat", {"mode": "chat", "messages": [{"role": "user", "text": "u2"}], "context": {"sessionKey": skey}})
                self.assertEqual(seen[1]["argv"][:3], [bins["codex"], "exec", "resume"])
                self.assertIn("th-99", seen[1]["argv"])
                self.assertNotIn("--color", seen[1]["argv"])

            # Claude persistence & resume
            ai.save_config({"provider": "claude", "model": "", "effort": ""})
            ai.reset_session(skey)
            seen = []
            cl1 = json.dumps({"type": "result", "session_id": "cl-55", "is_error": False, "result": "ok1"}) + "\n"
            cl2 = json.dumps({"type": "result", "session_id": "cl-55", "is_error": False, "result": "ok2"}) + "\n"
            with mock.patch.object(ai, "_resolve_bin", lambda n: bins.get(n)):
                with mock.patch.object(ai.subprocess, "Popen", self._make_fake_popen(stdout_text=cl1, seen=seen)):
                    self.req("POST", "/api/ai/chat", {"mode": "chat", "messages": [{"role": "user", "text": "u1"}], "context": {"sessionKey": skey}})
                self.assertNotIn("--no-session-persistence", seen[0]["argv"])
                with mock.patch.object(ai.subprocess, "Popen", self._make_fake_popen(stdout_text=cl2, seen=seen)):
                    self.req("POST", "/api/ai/chat", {"mode": "chat", "messages": [{"role": "user", "text": "u2"}], "context": {"sessionKey": skey}})
                self.assertIn("--resume", seen[1]["argv"])
                self.assertIn("cl-55", seen[1]["argv"])

            # Fallback when stale resume fails before streaming
            ai.save_config({"provider": "agy"})
            ai._save_session(skey, {"provider": "agy", "cliSessionId": "dead-conv"})
            seen = []
            fresh_out = json.dumps({"event": "result", "conversation_id": "conv-fresh", "result": {"status": "SUCCESS", "conversation_id": "conv-fresh", "response": "recovered"}}) + "\n"
            seq = iter([
                self._make_fake_popen(stdout_text="", stderr_text="not found", returncode=1, seen=seen),
                self._make_fake_popen(stdout_text=fresh_out, seen=seen),
            ])
            with mock.patch.object(ai, "_resolve_bin", lambda n: bins.get(n)), \
                    mock.patch.object(ai.subprocess, "Popen", lambda *a, **k: next(seq)(*a, **k)):
                st, _, raw = self.req("POST", "/api/ai/chat", {"mode": "chat", "messages": [{"role": "user", "text": "hi"}], "context": {"sessionKey": skey}})
            self.assertEqual(st, 200)
            self.assertIn("recovered", raw.decode())
            self.assertIn("--conversation", seen[0]["argv"])
            self.assertNotIn("--conversation", seen[1]["argv"])
            self.assertEqual(ai._get_session(skey)["cliSessionId"], "conv-fresh")
        finally:
            ai.reset_session(skey)
            ai.save_config({"provider": "", "model": "", "effort": ""})

    def test_translate_endpoint(self):
        ai._TRANS_CACHE.clear()
        calls = []

        def fake_urlopen(req, timeout=None):
            calls.append(req.full_url)
            gtx_payload = [
                [["تعدد الأشكال", "polymorphism"]],
                [["noun", ["تعدد الأشكال", "تنوع البنية"]]],
            ]
            return FakeResp(body=json.dumps(gtx_payload, ensure_ascii=False).encode("utf-8"))

        with mock.patch.object(ai.urllib.request, "urlopen", fake_urlopen):
            st, r = self.jreq("GET", "/api/translate?q=polymorphism")
            self.assertEqual(st, 200)
            self.assertEqual(r["text"], "polymorphism")
            self.assertEqual(r["translation"], "تعدد الأشكال")
            self.assertEqual(r["dict"][0]["pos"], "noun")
            self.assertIn("تعدد الأشكال", r["dict"][0]["terms"])

            # Repeated lookup hits cache instead of hitting network again
            st2, r2 = self.jreq("POST", "/api/translate", {"text": "Polymorphism"})
            self.assertEqual((st2, r2["translation"]), (200, "تعدد الأشكال"))
            self.assertEqual(len(calls), 1)

        st_empty, _ = self.jreq("GET", "/api/translate?q=")
        self.assertEqual(st_empty, 400)

    def test_net_endpoint(self):
        st, r = self.jreq("GET", "/api/net")
        self.assertEqual(st, 200)
        self.assertEqual(r["port"], self.port)
        self.assertIn("ip", r)
        self.assertIn("url", r)

    def test_reader_ssrf_sanitize_and_cache(self):
        import urllib.parse
        import reader

        # SSRF protection rejects local/private/non-http schemes
        for bad in ("http://127.0.0.1/", "http://localhost/secret", "http://169.254.169.254/", "file:///etc/passwd", "javascript:alert(1)"):
            st, r = self.jreq("GET", f"/api/reader?url={urllib.parse.quote(bad, safe='')}")
            self.assertEqual(st, 400, f"Expected 400 for {bad}, got {st}: {r}")
            self.assertFalse(r.get("ok"))

        # HTML extraction & sanitization
        sample = """
        <html><head><title>Doc Title</title><script>alert(1)</script></head>
        <body>
          <nav><a href="/home">Nav</a></nav>
          <article>
            <h1>Real Heading</h1>
            <p onclick="evil()">Hello world! <a href="javascript:alert(2)">Bad</a> <a href="/guide">Good Link</a></p>
            <p>""" + ("Padding text for article detection. " * 10) + """</p>
            <pre><code>int x = 42;</code></pre>
            <script>steal()</script>
          </article>
          <footer>Copyright</footer>
        </body></html>
        """
        title, clean = reader.sanitize_and_extract(sample, "https://example.com/docs/page")
        self.assertEqual(title, "Real Heading")
        self.assertNotIn("<script", clean.lower())
        self.assertNotIn("onclick", clean.lower())
        self.assertNotIn("javascript:", clean.lower())
        self.assertNotIn("Nav", clean)
        self.assertNotIn("Copyright", clean)
        self.assertIn("<code>int x = 42;</code>", clean)
        self.assertIn('href="https://example.com/guide"', clean)

        # Disk cache roundtrip
        test_url = "https://example.com/test-reader-cache"
        tmp_cache = self.root / "tracker-data" / "reader-cache"
        with mock.patch.object(reader, "CACHE_DIR", tmp_cache), \
                mock.patch.object(reader, "validate_url", return_value=test_url):
            calls = []

            class _FakeOpener:
                def open(self, req, timeout=None):
                    calls.append(req.full_url)
                    r = FakeResp(body=sample.encode("utf-8"))
                    r.headers = {"Content-Type": "text/html; charset=utf-8"}
                    r.geturl = lambda: test_url
                    return r

            with mock.patch.object(reader.urllib.request, "build_opener", return_value=_FakeOpener()):
                first = reader.fetch_article(test_url)
                second = reader.fetch_article(test_url)
            self.assertTrue(first["ok"])
            self.assertFalse(first["cached"])
            self.assertTrue(second["ok"])
            self.assertTrue(second["cached"])
            self.assertEqual(len(calls), 1)

    def test_books_endpoint(self):
        import reader

        fake_book = self.root / "Extra" / "Sample.pdf"
        fake_book.parent.mkdir(parents=True, exist_ok=True)
        fake_book.write_bytes(b"%PDF-1.4\n")
        with mock.patch.object(server, "ROOT", self.root):
            st, r = self.jreq("GET", "/api/books")
        self.assertEqual(st, 200)
        self.assertIn("Extra/Sample.pdf", r["books"])
        self.assertIn("Extra/Sample.pdf", reader.list_local_books(self.root))


if __name__ == "__main__":
    unittest.main()
