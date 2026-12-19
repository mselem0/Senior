import { useEffect, useRef, useState } from 'preact/hooks';
import { AR } from '../lib/ui.jsx';
import { dir, isAr, tr } from '../lib/i18n.js';

export function TerminalConsole({
  engineLabel,
  isNative = false,
  running = false,
  compiling = false,
  entries = [],
  meta = null,
  compileErr = null,
  runtimeErr = null,
  stdin = '',
  onStdin,
  hideStdin = false,
  showBatch = false,
  onToggleBatch,
  stdinHint = '',
  onSendInput,
  onSendEof,
  onStop,
  onClear,
  onJumpLine,
}) {
  const [draft, setDraft] = useState('');
  const bodyRef = useRef(null);
  const inputRef = useRef(null);
  const batchRef = useRef(null);

  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [entries.length, running, compileErr, runtimeErr, meta]);

  useEffect(() => {
    if (running && isNative && !compiling && inputRef.current) {
      inputRef.current.focus();
    }
  }, [running, isNative, compiling]);

  useEffect(() => {
    if (stdinHint && batchRef.current) {
      batchRef.current.focus();
    }
  }, [stdinHint]);

  const submitInput = e => {
    e.preventDefault();
    if (!running || !onSendInput) return;
    onSendInput(draft);
    setDraft('');
  };

  const hasOutput = entries.length > 0 || compileErr || runtimeErr || meta;

  const statusPill = () => {
    if (compiling) return <span class="cs-term-stat warn">{tr('Compiling…', 'جاري الترجمة…')}</span>;
    if (running) return <span class="cs-term-stat run">{tr('Running…', 'شغّال…')}</span>;
    if (compileErr) return <span class="cs-term-stat err">{tr('Compile error', 'خطأ ترجمة')}</span>;
    if (runtimeErr) return <span class="cs-term-stat err">{tr('Error', 'خطأ')}</span>;
    if (!meta) return null;
    if (meta.timedOut) return <span class="cs-term-stat err">{tr('Timed out', 'انتهت المهلة')}</span>;
    const cls = meta.code && meta.code !== 0 ? 'err' : 'ok';
    const parts = [];
    if (typeof meta.code === 'number') parts.push(tr(`Exit ${meta.code}`, `خروج ${AR(meta.code)}`));
    if (meta.compiledMs > 0) parts.push(tr(`compile ${meta.compiledMs}ms`, `ترجمة ${AR(meta.compiledMs)}ms`));
    if (typeof meta.elapsedMs === 'number') parts.push(`${meta.elapsedMs}ms`);
    if (typeof meta.stepCount === 'number' && !isNative) {
      parts.push(tr(`${meta.stepCount} ${meta.stepCount === 1 ? 'step' : 'steps'}`, `${AR(meta.stepCount)} خطوة`));
    }
    return <span class={`cs-term-stat ${cls}`}>{parts.join(' · ')}</span>;
  };

  return (
    <div class="cs-term" dir={dir()}>
      <div class="cs-term-head">
        <div class="cs-term-head-l">
          <span class="cs-term-title">{tr('Console', 'الكونسول')}</span>
          <span class={`cs-term-badge ${isNative ? 'native' : ''}`}>{engineLabel}</span>
          {statusPill()}
        </div>
        <div class="cs-term-head-r">
          {!hideStdin && onStdin && (
            <button
              type="button"
              class={`cs-term-act ${showBatch || stdin ? 'on' : ''}`}
              onClick={onToggleBatch}
            >
              {tr('Preset stdin', 'مدخلات مسبقة')}
              {stdin ? ' •' : ''}
            </button>
          )}
          {hasOutput && onClear && (
            <button type="button" class="cs-term-act" onClick={onClear}>
              {tr('Clear', 'مسح')}
            </button>
          )}
          {running && isNative && onStop && (
            <button type="button" class="cs-term-act stop" onClick={onStop}>
              ■ {tr('Stop', 'إيقاف')}
            </button>
          )}
        </div>
      </div>

      {!hideStdin && onStdin && (showBatch || stdinHint) && (
        <div class="cs-term-batch">
          {stdinHint && (
            <div class="cs-term-hint-banner" role="alert">
              {stdinHint}
            </div>
          )}
          <div class="cs-term-batch-lbl">
            <span>{tr('Batch input (optional — leave empty for live interactive typing)', 'مدخلات مسبقة (اختياري — اتركها فارغة للكتابة التفاعلية المباشرة)')}</span>
          </div>
          <textarea
            ref={batchRef}
            dir="ltr"
            rows="2"
            value={stdin}
            onInput={e => onStdin(e.currentTarget.value)}
            placeholder={tr('Paste full stdin here (e.g. multiple lines)…', 'الصق المدخلات هنا لو عايز تشغيل دفعة واحدة…')}
          />
        </div>
      )}

      {(hasOutput || running || compiling) && (
        <div class="cs-term-body" ref={bodyRef} dir="ltr" role="status">
          {compileErr && (
            <div class="cs-term-err" role="alert">
              <div class="cs-term-err-top">
                <strong>{compileErr.message}</strong>
                {compileErr.line && onJumpLine && (
                  <button
                    type="button"
                    class="cs-term-line-btn"
                    onClick={() => onJumpLine(compileErr.line)}
                  >
                    {tr(`Line ${compileErr.line}`, `سطر ${AR(compileErr.line)}`)}
                  </button>
                )}
              </div>
              {compileErr.stderr && compileErr.stderr !== compileErr.message && (
                <pre class="cs-term-stderr">{compileErr.stderr}</pre>
              )}
            </div>
          )}

          {runtimeErr && (
            <div class="cs-term-err" role="alert">
              <strong>{isAr() ? (runtimeErr.message_ar || runtimeErr.message_en) : (runtimeErr.message_en || runtimeErr.message_ar)}</strong>
              {runtimeErr.line && onJumpLine && (
                <button
                  type="button"
                  class="cs-term-line-btn"
                  onClick={() => onJumpLine(runtimeErr.line)}
                >
                  {tr(`Line ${runtimeErr.line}`, `سطر ${AR(runtimeErr.line)}`)}
                </button>
              )}
            </div>
          )}

          {meta?.hasEntry && !runtimeErr && !compileErr && (
            <div class="cs-term-res">
              <span class="cs-term-res-lbl">{tr('Result:', 'النتيجة:')}</span>
              <code>{JSON.stringify(meta.result)}</code>
            </div>
          )}

          {(entries.length > 0 || (running && isNative)) && (
            <pre class="cs-term-log">
              {entries.map((entry, idx) => (
                <span key={idx} class={entry.kind === 'in' ? 'cs-term-in' : entry.kind === 'sys' ? 'cs-term-sys' : undefined}>
                  {entry.text}
                </span>
              ))}
            </pre>
          )}

          {!compileErr && !runtimeErr && !meta?.hasEntry && !running && entries.length === 0 && meta && (
            <span class="cs-term-empty">{tr('(no output)', '(مفيش output)')}</span>
          )}
          {meta?.truncated && (
            <div class="cs-term-sys">{tr('Output truncated at 256 KB limit.', 'تم قطع المخرجات عند حد 256 KB.')}</div>
          )}
        </div>
      )}

      {running && isNative && !compiling && (
        <form class="cs-term-input-row" dir="ltr" onSubmit={submitInput}>
          <span class="cs-term-prompt" aria-hidden="true">❯</span>
          <input
            ref={inputRef}
            type="text"
            dir="ltr"
            value={draft}
            onInput={e => setDraft(e.currentTarget.value)}
            placeholder={tr('Type input and press Enter…', 'اكتب المدخل واضغط Enter…')}
            autocomplete="off"
            autocapitalize="off"
            autocorrect="off"
            spellcheck={false}
          />
          <button type="submit" class="cs-term-send">
            {tr('Send', 'إرسال')}
          </button>
          <button
            type="button"
            class="cs-term-eof"
            title={tr('Send End-of-File (Ctrl+D) for while(cin >> x)', 'إرسال نهاية الإدخال (Ctrl+D)')}
            onClick={onSendEof}
          >
            EOF
          </button>
        </form>
      )}
    </div>
  );
}
