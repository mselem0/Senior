// Client API for the local macOS native runner (/api/code/*) with automatic browser fallback.

let capsPromise = null;
const FALLBACK_CAPS = { native: false, cpp: null, python: null };

export function resetCapabilitiesCache() {
  capsPromise = null;
}

/** Probe whether tracker/server.py exposes native C++20 / Python 3 execution. */
export function getCodeCapabilities({ force = false, timeoutMs = 2000 } = {}) {
  if (!force && capsPromise) return capsPromise;
  const run = async () => {
    if (typeof fetch !== 'function') return FALLBACK_CAPS;
    const ctrl = typeof AbortController === 'function' ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), timeoutMs) : null;
    try {
      const r = await fetch('/api/code/capabilities', ctrl ? { signal: ctrl.signal } : undefined);
      if (!r.ok) return FALLBACK_CAPS;
      const d = await r.json();
      if (!d || typeof d !== 'object') return FALLBACK_CAPS;
      return { native: !!d.native, cpp: d.cpp || null, python: d.python || null };
    } catch {
      return FALLBACK_CAPS;
    } finally {
      if (timer) clearTimeout(timer);
    }
  };
  capsPromise = run();
  return capsPromise;
}

const stripComments = (lang, source) => {
  const s = String(source || '');
  if (lang === 'python') return s.replace(/#.*$/gm, '');
  return s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
};

/** Heuristic check for whether source expects stdin input (used to warn before batch/Visualize runs). */
export function needsStdin(lang, source) {
  const code = stripComments(lang, source);
  if (lang === 'cpp') {
    return /\b(?:std::)?cin\s*>>|\bgetline\s*\(\s*(?:std::)?cin|\b(?:scanf|getchar|fgets)\s*\(/.test(code);
  }
  if (lang === 'python') {
    return /\binput\s*\(|\bsys\.stdin\b/.test(code);
  }
  return false;
}

/**
 * Compile (for C++) and stream a native interactive or batch run over SSE.
 * Returns a session controller `{ id, compiledMs, sendInput, sendEof, stop }` or `null` on compile/start failure.
 */
export async function startNativeRun({
  lang,
  source,
  stdin = '',
  batch = false,
  onChunk,
  onExit,
  onCompileError,
  onError,
}) {
  let data;
  try {
    const r = await fetch('/api/code/run', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ lang, source, stdin, batch }),
    });
    data = await r.json();
  } catch (e) {
    onError?.(e?.message || 'Could not reach local runner');
    return null;
  }

  if (!data?.ok) {
    if (data?.stage === 'compile') {
      onCompileError?.({
        message: data.message || 'Compilation failed',
        stderr: data.stderr || '',
        line: Number.isFinite(data.line) ? data.line : null,
        col: Number.isFinite(data.col) ? data.col : null,
        compiledMs: data.compiledMs || 0,
      });
    } else {
      onError?.(data?.error || 'Execution failed');
    }
    return null;
  }

  const id = data.id;
  const compiledMs = data.compiledMs || 0;
  let closed = false;
  const es = new EventSource('/api/code/stream/' + encodeURIComponent(id));

  const finish = () => {
    if (closed) return;
    closed = true;
    es.close();
  };

  es.onmessage = ev => {
    if (closed) return;
    let msg;
    try { msg = JSON.parse(ev.data); } catch { return; }
    if (msg.type === 'stdout') {
      onChunk?.(msg.data || '');
    } else if (msg.type === 'exit') {
      finish();
      onExit?.({
        code: Number.isFinite(msg.code) ? msg.code : 0,
        elapsedMs: msg.elapsedMs || 0,
        compiledMs,
        timedOut: !!msg.timedOut,
        truncated: !!msg.truncated,
      });
    } else if (msg.type === 'error') {
      finish();
      onError?.(msg.message || 'Runner error');
    }
  };

  es.onerror = () => {
    if (closed) return;
    finish();
    onError?.('Connection to local runner closed unexpectedly');
  };

  return {
    id,
    compiledMs,
    async sendInput(text) {
      if (closed) return false;
      try {
        const r = await fetch('/api/code/input', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id, data: text, eof: false }),
        });
        return r.ok;
      } catch {
        return false;
      }
    },
    async sendEof() {
      if (closed) return false;
      try {
        const r = await fetch('/api/code/input', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id, data: '', eof: true }),
        });
        return r.ok;
      } catch {
        return false;
      }
    },
    async stop() {
      finish();
      try {
        await fetch('/api/code/stop', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id }),
        });
      } catch {}
    },
  };
}
