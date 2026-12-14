// Editor + run/visualize panel shared by the studio, problem mode and the notes sheet.
// The panel row is LTR inside the RTL page: editor left, visualizer right on wide screens, stacked on phones.
import { useEffect, useRef, useState } from 'preact/hooks';
import { CodeEditor, SymbolBar } from './CodeEditor.jsx';
import { Visualizer } from './viz/Visualizer.jsx';
import { runCode } from './runner.js';
import { withPrelude, preludeLines } from './problems/harness.js';
import { shiftError, shiftSteps, firstBreakStep } from './examples.js';
import { Button, Bx } from '../ui/index.js';
import { AR } from '../lib/ui.jsx';
import { dir, isAr, tr } from '../lib/i18n.js';
import './code.css';

const statusText = s => (s === 'loading-python'
  ? tr('Loading Python for the first time (~13MB)…', 'بنحمّل Python أول مرة (حوالي 13MB)…')
  : tr('Running…', 'بيشتغل…'));

/**
 * props: lang, value, onChange, stdin, problem (for the prelude), apiRef (gets {visualize(entry), run(entry)}), toolbar (extra nodes), hideStdin
 */
export function Playground({ lang, value, onChange, stdin = '', onStdin, problem = null, apiRef, toolbar, hideStdin = false, children }) {
  const [busy, setBusy] = useState(false), [status, setStatus] = useState('');
  const [out, setOut] = useState(null); // {stdout, error, stepCount, truncated, traced}
  const [trace, setTrace] = useState(null), [result, setResult] = useState(null);
  const [line, setLine] = useState(null), [prev, setPrev] = useState(null), [bps, setBps] = useState([]), [goto, setGoto] = useState(null);
  const view = useRef(null), alive = useRef(true), seq = useRef(0);
  useEffect(() => () => { alive.current = false; }, []);
  useEffect(() => { setTrace(null); setResult(null); setLine(null); setPrev(null); setOut(null); }, [lang]);

  const exec = async (traceOn, entry = null) => {
    if (busy) return null;
    const id = ++seq.current;
    setBusy(true); setStatus('');
    const src = problem ? withPrelude(value, lang, problem) : value;
    const off = problem ? preludeLines(value, lang, problem) : 0;
    const r = await runCode({ lang, source: src, stdin, trace: traceOn, entry, onStatus: s => { if (alive.current && id === seq.current) setStatus(s); } });
    if (!alive.current) return r;
    setBusy(false); setStatus('');
    const error = shiftError(r.error, off);
    setOut({ stdout: r.stdout, error, stepCount: r.stepCount, truncated: r.truncated, traced: traceOn, result: r.result, hasEntry: !!entry });
    if (traceOn) { setTrace(shiftSteps(r.steps, off)); setResult({ ...r, error }); setLine(null); setPrev(null); }
    return { ...r, error };
  };
  useEffect(() => { if (apiRef) apiRef.current = { visualize: entry => exec(true, entry), run: entry => exec(false, entry) }; });

  const toggleBp = n => setBps(b => (b.includes(n) ? b.filter(x => x !== n) : [...b, n].sort((a, c) => a - c)));
  const onStep = (step, p) => { setLine(step.line); setPrev(p ? p.line : null); };
  const runToBp = () => { const i = firstBreakStep(trace, bps, 0); if (i >= 0) setGoto({ i, k: Date.now() }); };
  const hasViz = trace && trace.length > 0;
  const err = out?.error;

  return <div class="cs-wrap"><div class="cs-panel">
    <div class="cs-left">
      <div class="cs-bar" dir={dir()}>
        <Button icon="play" size="sm" disabled={busy} onClick={() => exec(false, null)}>{tr('▶ Run', '▶ تشغيل')}</Button>
        <Button icon="spark" size="sm" variant="tinted" disabled={busy} onClick={() => exec(true, null)}>{tr('👁 Visualize', '👁 تخيّل')}</Button>
        {bps.length > 0 && hasViz && <Button size="sm" variant="tinted" onClick={runToBp}>{tr('Run to breakpoint', 'شغّل لحد النقطة')}</Button>}
        {toolbar}
      </div>
      {busy && <p class="cs-status" dir={dir()} role="status">{statusText(status)}</p>}
      <CodeEditor value={value} lang={lang} onChange={onChange} activeLine={line} prevLine={prev} breakpoints={bps} onToggleBreakpoint={toggleBp} viewRef={view} />
      <SymbolBar getView={() => view.current} />
      {!hideStdin && onStdin && <label class="cs-stdin" dir={dir()}><span>stdin</span><textarea dir="ltr" rows="2" value={stdin} onInput={e => onStdin(e.currentTarget.value)} placeholder={tr('Program input (optional)', 'مدخلات البرنامج (اختياري)')} /></label>}
      {out && !out.traced && <div class="cs-out" dir={dir()} role="status">
        {err && <p class="cs-err" role="alert">{isAr() ? (err.message_ar || err.message_en) : (err.message_en || err.message_ar)}{err.line ? <> ({tr('line', 'سطر')} <bdi dir="ltr">{AR(err.line)}</bdi>)</> : null}</p>}
        {!err && !out.hasEntry && <><b>stdout</b><pre dir="ltr">{out.stdout || tr('(no output)', '(مفيش output)')}</pre></>}
        {!err && out.hasEntry && <><b>{tr('Result', 'النتيجة')}</b><pre dir="ltr">{JSON.stringify(out.result)}</pre></>}
        {out.stdout && (err || out.hasEntry) && <><b>stdout</b><pre dir="ltr">{out.stdout}</pre></>}
        <small class="faint">{tr(`${out.stepCount || 0} ${out.stepCount === 1 ? 'step' : 'steps'}`, `${AR(out.stepCount || 0)} خطوة`)}{out.truncated ? tr(' (stopped at limit)', ' (اتقطع عند الحد)') : ''}</small>
      </div>}
      {children}
    </div>
    <div class="cs-right">
      {out?.traced || trace ? <Visualizer trace={trace} result={result} onLine={() => {}} onStep={onStep} goto={goto} />
        : <div class="cs-hint" dir={dir()}><Bx t={tr('Press 👁 Visualize to watch your code execute step by step (variables, pointers, heap).', 'اضغط 👁 تخيّل عشان تشوف الكود وهو بيتنفّذ خطوة بخطوة (المتغيّرات، المؤشرات، الـ heap).')} /></div>}
    </div>
  </div></div>;
}
