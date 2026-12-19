"""Stdlib-only native C++20 and Python 3 interactive/batch code runner."""

import atexit
import os
import pty
import queue
import re
import select
import shutil
import signal
import subprocess
import sys
import tempfile
import termios
import threading
import time
import uuid

MAX_SOURCE_BYTES = 200_000
MAX_OUTPUT_BYTES = 256_000
MAX_SESSIONS = 4
COMPILE_TIMEOUT_S = 15.0
WALL_TIMEOUT_S = 60.0
IDLE_TIMEOUT_S = 30.0

_ERR_RE_COL = re.compile(r"main\.cpp:(\d+):(\d+):\s*(?:fatal\s+)?error:\s*(.+)")
_ERR_RE_LINE = re.compile(r"main\.cpp:(\d+):\s*(?:fatal\s+)?error:\s*(.+)")

_CAP_CACHE = None
_CAP_LOCK = threading.Lock()
_SESSIONS = {}
_SESS_LOCK = threading.Lock()


def capabilities():
    """Detect available local C++20 compiler and Python 3 runtime."""
    global _CAP_CACHE
    with _CAP_LOCK:
        if _CAP_CACHE is not None:
            return _CAP_CACHE
        cpp_bin = shutil.which("clang++") or shutil.which("g++")
        py_bin = sys.executable or shutil.which("python3")
        _CAP_CACHE = {
            "native": bool(cpp_bin or py_bin),
            "cpp": {
                "compiler": os.path.basename(cpp_bin),
                "path": cpp_bin,
                "std": "c++20",
            } if cpp_bin else None,
            "python": {
                "runtime": os.path.basename(py_bin),
                "path": py_bin,
            } if py_bin else None,
        }
        return _CAP_CACHE


def parse_cpp_error(stderr):
    """Extract first compiler error line, column, and concise message."""
    text = (stderr or "").strip()
    m = _ERR_RE_COL.search(text)
    if m:
        return {
            "line": int(m.group(1)),
            "col": int(m.group(2)),
            "message": m.group(3).strip(),
            "stderr": text,
        }
    m = _ERR_RE_LINE.search(text)
    if m:
        return {
            "line": int(m.group(1)),
            "col": None,
            "message": m.group(2).strip(),
            "stderr": text,
        }
    first = text.splitlines()[0].strip() if text else "Compilation failed"
    return {
        "line": None,
        "col": None,
        "message": first,
        "stderr": text,
    }


def _kill_proc_group(proc):
    """Terminate and force-kill a subprocess process group cleanly."""
    if not proc or proc.poll() is not None:
        return
    try:
        os.killpg(proc.pid, signal.SIGTERM)
    except (ProcessLookupError, PermissionError, OSError):
        pass
    try:
        proc.wait(timeout=0.4)
        return
    except subprocess.TimeoutExpired:
        pass
    try:
        os.killpg(proc.pid, signal.SIGKILL)
    except (ProcessLookupError, PermissionError, OSError):
        pass
    try:
        proc.wait(timeout=0.5)
    except subprocess.TimeoutExpired:
        pass


class Session:
    """Managed local process executing compiled C++ or Python over PTY or pipes."""

    def __init__(self, sid, lang, tmpdir, cmd, stdin_text="", batch=False):
        self.id = sid
        self.lang = lang
        self.tmpdir = tmpdir
        self.batch = batch
        self.q = queue.Queue()
        self.lock = threading.Lock()
        self.closed = False
        self.finished = False
        self.started_at = time.monotonic()
        self.last_activity = self.started_at
        self.out_bytes = 0
        self.truncated = False
        self.timed_out = False
        self.exit_code = None
        self.eof_sent = False
        self.last_in_nl = True
        self.master_fd = None
        self.pipe_fd = None

        env = os.environ.copy()
        env["TERM"] = "dumb"
        env["PYTHONUNBUFFERED"] = "1"

        if not batch:
            master_fd, slave_fd = pty.openpty()
            try:
                attrs = termios.tcgetattr(slave_fd)
                # Disable hardware echo so the UI controls echoing without duplicates,
                # and clear ONLCR so output keeps clean \n line endings.
                attrs[3] = attrs[3] & ~termios.ECHO
                attrs[1] = attrs[1] & ~termios.ONLCR
                termios.tcsetattr(slave_fd, termios.TCSANOW, attrs)
                self.proc = subprocess.Popen(
                    cmd,
                    stdin=slave_fd,
                    stdout=slave_fd,
                    stderr=slave_fd,
                    cwd=tmpdir.name,
                    env=env,
                    start_new_session=True,
                    close_fds=True,
                )
            except Exception:
                os.close(master_fd)
                raise
            finally:
                try:
                    os.close(slave_fd)
                except OSError:
                    pass
            self.master_fd = master_fd
            read_fd = master_fd
            if stdin_text:
                self.write_input(stdin_text, eof=False)
        else:
            self.proc = subprocess.Popen(
                cmd,
                stdin=subprocess.PIPE,
                stdout=subprocess.PIPE,
                stderr=subprocess.STDOUT,
                cwd=tmpdir.name,
                env=env,
                start_new_session=True,
                close_fds=True,
            )
            self.pipe_fd = self.proc.stdout.fileno()
            read_fd = self.pipe_fd
            threading.Thread(
                target=self._feed_batch_stdin,
                args=(stdin_text,),
                daemon=True,
            ).start()

        threading.Thread(
            target=self._read_loop,
            args=(read_fd,),
            daemon=True,
        ).start()

    def _feed_batch_stdin(self, stdin_text):
        try:
            if stdin_text:
                self.proc.stdin.write(stdin_text.encode("utf-8"))
                self.proc.stdin.flush()
        except (BrokenPipeError, OSError, ValueError):
            pass
        finally:
            try:
                self.proc.stdin.close()
            except (BrokenPipeError, OSError, ValueError):
                pass

    def _read_loop(self, fd):
        try:
            while True:
                now = time.monotonic()
                if (now - self.started_at) > WALL_TIMEOUT_S or (now - self.last_activity) > IDLE_TIMEOUT_S:
                    self.timed_out = True
                    _kill_proc_group(self.proc)
                    break
                try:
                    rlist, _, _ = select.select([fd], [], [], 0.2)
                except (OSError, ValueError):
                    break
                if not rlist:
                    if self.proc.poll() is not None:
                        # Drain any remaining buffered bytes once after exit.
                        try:
                            chunk = os.read(fd, 4096)
                        except OSError:
                            chunk = b""
                        if chunk:
                            self._emit_chunk(chunk)
                        break
                    continue
                try:
                    chunk = os.read(fd, 4096)
                except OSError:
                    # macOS PTY master raises EIO once the slave side closes.
                    break
                if not chunk:
                    break
                self.last_activity = time.monotonic()
                if not self._emit_chunk(chunk):
                    self.truncated = True
                    _kill_proc_group(self.proc)
                    break
        finally:
            try:
                self.proc.wait(timeout=1.0)
            except subprocess.TimeoutExpired:
                _kill_proc_group(self.proc)
            rc = self.proc.returncode
            if rc is None:
                rc = -1
            self.exit_code = rc
            elapsed_ms = int((time.monotonic() - self.started_at) * 1000)
            self.q.put({
                "type": "exit",
                "code": rc,
                "elapsedMs": elapsed_ms,
                "timedOut": self.timed_out,
                "truncated": self.truncated,
            })
            self.q.put(None)
            self.cleanup()

    def _emit_chunk(self, raw):
        remain = MAX_OUTPUT_BYTES - self.out_bytes
        if remain <= 0:
            return False
        capped = len(raw) > remain
        if capped:
            raw = raw[:remain]
        self.out_bytes += len(raw)
        text = raw.decode("utf-8", errors="replace").replace("\r\n", "\n")
        if text:
            self.q.put({"type": "stdout", "data": text})
        return not capped

    def write_input(self, data="", eof=False):
        with self.lock:
            if self.closed or self.finished or self.master_fd is None:
                return False
            self.last_activity = time.monotonic()
            if data:
                payload = data.encode("utf-8")
                os.write(self.master_fd, payload)
                self.last_in_nl = data.endswith("\n") or data.endswith("\r")
            if eof and not self.eof_sent:
                self.eof_sent = True
                # In canonical PTY mode, \x04 triggers EOF at start of line.
                os.write(self.master_fd, b"\x04" if self.last_in_nl else b"\n\x04")
                self.last_in_nl = True
            return True

    def stop(self):
        with self.lock:
            if self.finished:
                return
            _kill_proc_group(self.proc)
            self.cleanup_locked()

    def cleanup(self):
        with self.lock:
            self.cleanup_locked()

    def cleanup_locked(self):
        self.finished = True
        if self.closed:
            return
        self.closed = True
        if self.master_fd is not None:
            try:
                os.close(self.master_fd)
            except OSError:
                pass
            self.master_fd = None
        if self.batch and self.proc and self.proc.stdout:
            try:
                self.proc.stdout.close()
            except OSError:
                pass
        try:
            self.tmpdir.cleanup()
        except OSError:
            pass


def _prune_sessions_locked():
    dead = [sid for sid, sess in _SESSIONS.items() if sess.finished and sess.q.empty()]
    for sid in dead:
        _SESSIONS.pop(sid, None)


def start_session(lang, source, stdin="", batch=False):
    """Validate, compile (if C++), and launch a native runner session."""
    if lang not in ("cpp", "python"):
        return {"ok": False, "error": f"Unsupported language: {lang}"}
    if not isinstance(source, str):
        return {"ok": False, "error": "Source must be a string"}
    if len(source.encode("utf-8")) > MAX_SOURCE_BYTES:
        return {"ok": False, "error": "Source file exceeds size limit"}
    if not isinstance(stdin, str):
        stdin = ""

    caps = capabilities()
    if lang == "cpp" and not caps["cpp"]:
        return {"ok": False, "error": "C++ compiler not found"}
    if lang == "python" and not caps["python"]:
        return {"ok": False, "error": "Python runtime not found"}

    with _SESS_LOCK:
        _prune_sessions_locked()
        active = sum(1 for s in _SESSIONS.values() if not s.finished)
        if active >= MAX_SESSIONS:
            return {"ok": False, "error": "Too many active runs. Stop a running program first."}

    tmpdir = tempfile.TemporaryDirectory(prefix="rehlti-code-")
    compiled_ms = 0
    try:
        if lang == "cpp":
            src_path = os.path.join(tmpdir.name, "main.cpp")
            bin_path = os.path.join(tmpdir.name, "main")
            with open(src_path, "w", encoding="utf-8") as f:
                f.write(source)
            t0 = time.monotonic()
            try:
                comp = subprocess.run(
                    [
                        caps["cpp"]["path"],
                        "-std=c++20",
                        "-O0",
                        "-Wall",
                        "-fdiagnostics-color=never",
                        src_path,
                        "-o",
                        bin_path,
                    ],
                    cwd=tmpdir.name,
                    capture_output=True,
                    text=True,
                    timeout=COMPILE_TIMEOUT_S,
                )
            except subprocess.TimeoutExpired:
                tmpdir.cleanup()
                return {
                    "ok": False,
                    "stage": "compile",
                    "line": None,
                    "col": None,
                    "message": "Compilation timed out",
                    "stderr": "Compilation timed out",
                }
            compiled_ms = int((time.monotonic() - t0) * 1000)
            if comp.returncode != 0:
                parsed = parse_cpp_error(comp.stderr)
                tmpdir.cleanup()
                return {"ok": False, "stage": "compile", "compiledMs": compiled_ms, **parsed}
            cmd = [bin_path]
        else:
            src_path = os.path.join(tmpdir.name, "main.py")
            with open(src_path, "w", encoding="utf-8") as f:
                f.write(source)
            cmd = [caps["python"]["path"], "-u", src_path]

        sid = uuid.uuid4().hex
        sess = Session(sid, lang, tmpdir, cmd, stdin_text=stdin, batch=batch)
        with _SESS_LOCK:
            _SESSIONS[sid] = sess
        return {
            "ok": True,
            "id": sid,
            "compiledMs": compiled_ms,
            "mode": "batch" if batch else "interactive",
        }
    except Exception as exc:
        try:
            tmpdir.cleanup()
        except OSError:
            pass
        return {"ok": False, "error": f"Failed to start program: {exc}"}


def has_session(sid):
    with _SESS_LOCK:
        return sid in _SESSIONS


def stream_events(sid):
    """Yield live SSE events for a session until completion."""
    with _SESS_LOCK:
        sess = _SESSIONS.get(sid)
    if not sess:
        yield {"type": "error", "message": "Session not found"}
        return
    try:
        while True:
            item = sess.q.get()
            if item is None:
                break
            yield item
    finally:
        with _SESS_LOCK:
            cur = _SESSIONS.get(sid)
            if cur is sess and cur.finished and cur.q.empty():
                _SESSIONS.pop(sid, None)


def send_input(sid, data="", eof=False):
    with _SESS_LOCK:
        sess = _SESSIONS.get(sid)
    if not sess:
        return {"ok": False, "error": "Session not found"}
    if not isinstance(data, str):
        data = str(data)
    ok = sess.write_input(data, eof=eof)
    if not ok:
        return {"ok": False, "error": "Program is no longer accepting input"}
    return {"ok": True}


def stop_session(sid):
    with _SESS_LOCK:
        sess = _SESSIONS.get(sid)
    if not sess:
        return {"ok": True}
    sess.stop()
    return {"ok": True}


def _shutdown_all():
    with _SESS_LOCK:
        items = list(_SESSIONS.values())
    for sess in items:
        try:
            sess.stop()
        except Exception:
            pass


atexit.register(_shutdown_all)
