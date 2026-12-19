// Editor + run/visualize panel shared by the studio, problem mode and the notes sheet.
// The panel row is LTR inside the RTL page: editor left, visualizer right on wide screens, stacked on phones.
import { useEffect, useRef, useState } from 'preact/hooks';
import { CodeEditor, SymbolBar } from './CodeEditor.jsx';
import { TerminalConsole } from './TerminalConsole.jsx';
import { Visualizer } from './viz/Visualizer.jsx';
import { runCode } from './runner.js';
import { getCodeCapabilities, needsStdin, startNativeRun } from './nativeRunner.js';
import { withPrelude, preludeLines } from './problems/harness.js';
import { shiftError, shiftSteps, firstBreakStep } from './examples.js';
import { Button, Bx } from '../ui/index.js';
import { dir, tr } from '../lib/i18n.js';
import './code.css';

const statusText = s => (s === 'loading-python'
  ? tr('Loading Python for the first time (~13MB)…', 'بنحمّل Python أول مرة (حوالي 13MB)…')
  : tr('Running…', 'بيشتغل…'));

/**
 * props: lang, value, onChange, stdin, problem (for the prelude), apiRef (gets {visualize(entry), run(entry)}), toolbar, hideStdin
 */
export function Playground({ lang, value, onChange, stdin = '', onStdin, problem = null, apiRef, toolbar, hideStdin = false, children }) {
  const [caps, setCaps] = useState({ native: false, cpp: null, python: null });
  const [busy, setBusy] = useState(false);
  const [compiling, setCompiling] = useState(false);
  const [status, setStatus] = useState('');
  const [nativeRunning, setNativeRunning] = useState(false);

  // Console state shared by native runner & browser fallback
  const [entries, setEntries] = useState([]);
  const [meta, setMeta] = useState(null);
  const [compileErr, setCompileErr] = useState(null);
  const [runtimeErr, setRuntimeErr] = useState(null);
  const [showBatch, setShowBatch] = useState(() => Boolean(stdin));
  const [stdinHint, setStdinHint] = useState('');

  // Visualizer state
  const [trace, setTrace] = useState(null);
  const [result, setResult] = useState(null);
  const [tracedOut, setTracedOut] = useState(false);
  const [line, setLine] = useState(null);
  const [prev, setPrev] = useState(null);
  const [bps, setBps] = useState([]);
  const [goto, setGoto] = useState(null);

  const view = useRef(null), alive = useRef(true), seq = useRef(0);
  const sessionRef = useRef(null), lastInputRef = useRef([]);

  const canNative = Boolean(caps.native && caps[lang]);
  const engineLabel = canNative
    ? (lang === 'cpp' ? tr('Native C++20', 'C++20 محلي') : tr('Native Python 3', 'Python 3 محلي'))
    : tr('Browser Engine', 'محرك المتصفح');

  useEffect(() => {
    let active = true;
    getCodeCapabilities().then(c => { if (active && alive.current) setCaps(c); });
    return () => { active = false; };
  }, []);

  useEffect(() => () => {
    alive.current = false;
    sessionRef.current?.stop();
    sessionRef.current = null;
  }, []);

  useEffect(() => {
    sessionRef.current?.stop();
    sessionRef.current = null;
    lastInputRef.current = [];
    setBusy(false); setCompiling(false); setNativeRunning(false); setStatus('');
    setEntries([]); setMeta(null); setCompileErr(null); setRuntimeErr(null); setStdinHint('');
    setTrace(null); setResult(null); setTracedOut(false); setLine(null); setPrev(null);
  }, [lang]);

  const jumpToLine = lineNo => {
    const v = view.current;
    if (!v || !lineNo || lineNo < 1 || lineNo > v.state.doc.lines) return;
    const ln = v.state.doc.line(lineNo);
    v.dispatch({ selection: { anchor: ln.from }, scrollIntoView: true });
    v.focus();
    setLine(lineNo);
    setPrev(null);
  };

  const clearConsole = () => {
    setEntries([]); setMeta(null); setCompileErr(null); setRuntimeErr(null); setStdinHint('');
  };

  const stopRun = async () => {
    const sess = sessionRef.current;
    sessionRef.current = null;
    setNativeRunning(false);
    setBusy(false);
    setCompiling(false);
    setStatus('');
    if (sess) await sess.stop();
    setEntries(e => [...e, { kind: 'sys', text: '\n[Stopped]\n' }]);
  };

  const sendInteractiveInput = text => {
    const sess = sessionRef.current;
    if (!sess) return;
    lastInputRef.current.push(text);
    const lineText = text + '\n';
    setEntries(e => [...e, { kind: 'in', text: lineText }]);
    sess.sendInput(lineText);
  };

  const sendEof = () => {
    const sess = sessionRef.current;
    if (!sess) return;
    setEntries(e => [...e, { kind: 'sys', text: '^D\n' }]);
    sess.sendEof();
  };

  const exec = async (traceOn, entry = null) => {
    if (busy) return null;
    const id = ++seq.current;

    // 1. Native local execution path (live interactive PTY or batch stdin)
    if (!traceOn && !entry && canNative) {
      sessionRef.current?.stop();
      sessionRef.current = null;
      lastInputRef.current = [];
      clearConsole();
      setBusy(true);
      setCompiling(lang === 'cpp');
      setNativeRunning(true);
      setTracedOut(false);
      setLine(null); setPrev(null);

      const useBatch = Boolean(stdin && stdin.length > 0);
      const sess = await startNativeRun({
        lang,
        source: value,
        stdin: useBatch ? stdin : '',
        batch: useBatch,
        onChunk: chunk => {
          if (!alive.current || id !== seq.current) return;
          setEntries(e => [...e, { kind: 'out', text: chunk }]);
        },
        onCompileError: err => {
          if (!alive.current || id !== seq.current) return;
          sessionRef.current = null;
          setCompiling(false); setNativeRunning(false); setBusy(false);
          setCompileErr(err);
          if (err.line) setLine(err.line);
        },
        onExit: m => {
          if (!alive.current || id !== seq.current) return;
          sessionRef.current = null;
          setCompiling(false); setNativeRunning(false); setBusy(false);
          setMeta(m);
        },
        onError: msg => {
          if (!alive.current || id !== seq.current) return;
          sessionRef.current = null;
          setCompiling(false); setNativeRunning(false); setBusy(false);
          setRuntimeErr({ message_en: msg, message_ar: msg, line: null });
        },
      });

      if (!alive.current || id !== seq.current) {
        sess?.stop();
        return null;
      }
      setCompiling(false);
      if (sess) sessionRef.current = sess;
      return null;
    }

    // 2. Visualize, Problem-mode entry tests, or Browser fallback
    const effectiveStdin = stdin || (lastInputRef.current.length ? lastInputRef.current.join('\n') + '\n' : '');
    if (!entry && !hideStdin && onStdin && !effectiveStdin && needsStdin(lang, value)) {
      setShowBatch(true);
      setStdinHint(
        traceOn
          ? tr('This program reads input (cin / input). Enter sample input below first (or run once interactively), then press Visualize.', 'الكود ده بيطلب إدخال (cin / input). اكتب قيم تجريبية تحت الأول (أو شغّله مرة عادي) وبعدين اضغط تخيّل.')
          : tr('Browser engine needs sample input ahead of time for cin / input(). Enter values below and press Run.', 'محرك المتصفح بيحتاج المدخلات مسبقًا مع cin / input(). اكتب القيم تحت واضغط تشغيل.')
      );
      return null;
    }

    clearConsole();
    setBusy(true);
    setStatus('');
    setNativeRunning(false);
    setCompiling(false);

    const src = problem ? withPrelude(value, lang, problem) : value;
    const off = problem ? preludeLines(value, lang, problem) : 0;
    const r = await runCode({
      lang,
      source: src,
      stdin: effectiveStdin,
      trace: traceOn,
      entry,
      onStatus: s => { if (alive.current && id === seq.current) setStatus(s); },
    });
    if (!alive.current || id !== seq.current) return r;

    setBusy(false);
    setStatus('');
    const error = shiftError(r.error, off);
    setTracedOut(traceOn);

    if (!traceOn) {
      if (r.stdout) setEntries([{ kind: 'out', text: r.stdout }]);
      if (error) setRuntimeErr(error);
      setMeta({ stepCount: r.stepCount, truncated: r.truncated, result: r.result, hasEntry: !!entry });
    } else {
      setTrace(shiftSteps(r.steps, off));
      setResult({ ...r, error });
      setLine(null);
      setPrev(null);
    }
    return { ...r, error };
  };

  useEffect(() => {
    if (apiRef) apiRef.current = { visualize: entry => exec(true, entry), run: entry => exec(false, entry) };
  });

  const toggleBp = n => setBps(b => (b.includes(n) ? b.filter(x => x !== n) : [...b, n].sort((a, c) => a - c)));
  const onStep = (step, p) => { setLine(step.line); setPrev(p ? p.line : null); };
  const runToBp = () => { const i = firstBreakStep(trace, bps, 0); if (i >= 0) setGoto({ i, k: Date.now() }); };
  const hasViz = trace && trace.length > 0;

  const onKeyDown = e => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter' && !busy) {
      e.preventDefault();
      exec(false, null);
    }
  };

  return (
    <div class="cs-wrap" onKeyDown={onKeyDown}>
      <div class="cs-panel">
        <div class="cs-left">
          <div class="cs-bar" dir={dir()}>
            <Button icon="play" size="sm" disabled={busy} onClick={() => exec(false, null)}>
              {tr('Run', 'تشغيل')}
            </Button>
            {nativeRunning && (
              <Button size="sm" variant="tinted" class="cs-stop-btn" onClick={stopRun}>
                ■ {tr('Stop', 'إيقاف')}
              </Button>
            )}
            <Button icon="spark" size="sm" variant="tinted" disabled={busy} onClick={() => exec(true, null)}>
              {tr('Visualize', 'تخيّل')}
            </Button>
            {bps.length > 0 && hasViz && (
              <Button size="sm" variant="tinted" onClick={runToBp}>
                {tr('Run to breakpoint', 'شغّل لحد النقطة')}
              </Button>
            )}
            {toolbar}
          </div>
          {busy && status && <p class="cs-status" dir={dir()} role="status">{statusText(status)}</p>}
          <CodeEditor
            value={value}
            lang={lang}
            onChange={onChange}
            activeLine={line}
            prevLine={prev}
            breakpoints={bps}
            onToggleBreakpoint={toggleBp}
            viewRef={view}
          />
          <SymbolBar getView={() => view.current} />
          <TerminalConsole
            engineLabel={engineLabel}
            isNative={canNative}
            running={nativeRunning || (busy && !compiling && !tracedOut)}
            compiling={compiling}
            entries={entries}
            meta={meta}
            compileErr={compileErr}
            runtimeErr={runtimeErr}
            stdin={stdin}
            onStdin={v => { setStdinHint(''); onStdin?.(v); }}
            hideStdin={hideStdin}
            showBatch={showBatch}
            onToggleBatch={() => setShowBatch(s => !s)}
            stdinHint={stdinHint}
            onSendInput={sendInteractiveInput}
            onSendEof={sendEof}
            onStop={stopRun}
            onClear={clearConsole}
            onJumpLine={jumpToLine}
          />
          {children}
        </div>
        <div class="cs-right">
          {tracedOut || trace
            ? <Visualizer trace={trace} result={result} onLine={() => {}} onStep={onStep} goto={goto} />
            : <div class="cs-hint" dir={dir()}><Bx t={tr('Press Visualize to watch your code execute step by step (variables, pointers, heap).', 'اضغط تخيّل عشان تشوف الكود وهو بيتنفّذ خطوة بخطوة (المتغيّرات، المؤشرات، الـ heap).')} /></div>}
        </div>
      </div>
    </div>
  );
}
