// Problem cards: start → live timer → finish as 💪 solo / 💡 hint / 📖 solution, with spaced retries (FSRS),
// the mentor's 5-step hint ladder (opened in a sheet), a pattern badge and a quick "why did I fail?" mistake log.
import { useEffect, useState } from 'preact/hooks';
import { useStore, touch, setUi } from '../sync/store.js';
import { act, PLAN } from '../lib/game.js';
import { saveWriteup } from './writeup.js';
import { AR, Bx, mmss, mins, toast } from '../lib/ui.jsx';
import { tr } from '../lib/i18n.js';
import { addDays, today } from '../game/dates.js';
import { dayProblems } from '../game/plan.js';
import { RESULTS, applyReview, reviewQueue, deletePlanAttempt } from '../game/practice.js';
import { attemptLevelFromHint } from '../game/fsrs.js';
import { patternOf, patternMeta } from '../game/patterns.js';
import { CAUSES, causeLabel, logMistake, removeMistake, mistakeEntries } from '../game/mistakes.js';
import { baseContext } from '../ai/api.js';
import { Badge, Button, Card, Icon, Sheet, lazyView } from '../ui/index.js';
import { Field } from '../ui/extra.jsx';
import { startProblem, finishProblem, resetProblem } from '../game/views.js';
import { locStage } from '../data/i18n/localize.js';
import { AiPromptCard, copyToClipboard } from './AiPromptCard.jsx';
import { hintPrompt, reviewPrompt, redTeamPrompt } from './aiPrompts.js';
import { getProblem } from '../code/problems/harness.js';
import '../ui/mistakes.css';

const Chat = lazyView(() => import('../ai/Chat.jsx').then(m => m.Chat), 'panel');

export const LEVELS = {
  solo: { get t() { return tr('Solo', 'لوحدي'); }, i: '💪', c: 'solo' },
  hint: { get t() { return tr('With hint', 'بـ hint'); }, i: '💡', c: 'hint' },
  solution: { get t() { return tr('Saw solution', 'شفت الحل'); }, i: '📖', c: 'sol' },
  fail: { get t() { return tr('Could not solve', 'ما وصلتش'); }, i: '🔁', c: 'sol' },
};
const CAUSE_EN = {
  'edge-case': 'Edge case',
  'wrong-pattern': 'Wrong pattern',
  complexity: 'Complexity',
  'off-by-one': 'Off-by-one',
  misread: 'Misread prompt',
  implementation: 'Implementation bug',
  other: 'Other',
};
const showCause = id => tr(CAUSE_EN[id] || CAUSE_EN.other, causeLabel(id));
const RETRY_EN = { solo: 'Solo', hint: 'With hint', solution: 'Reviewed solution', fail: 'Could not solve' };
const retryLabel = (k, v) => tr(RETRY_EN[k] || v.t, k === 'hint' ? 'بـ hint' : v.t);

export const pUrl = (src, id) => src === 'lc' ? `https://leetcode.com/problems/${id}/` : `https://codeforces.com/problemset/problem/${id.slice(0, -1)}/${id.slice(-1)}`;
const pName = (src, id, name) => (src === 'cf' ? `CF ${id} — ` : '') + name;

function useTick(on) { const [, f] = useState(0); useEffect(() => { if (!on) return; const t = setInterval(() => f(x => x + 1), 1000); return () => clearInterval(t); }, [on]); }

/** Pattern chip of a plan problem tuple. */
export const PatternBadge = ({ id }) => {
  const m = patternMeta(id);
  return <Badge tone="tint"><Bx t={tr(m.en, m.ar)} /></Badge>;
};

/** Existing mistakes of a problem, each deletable (tombstoned). Renders nothing when there are none. */
export function MistakeList({ problemKey }) {
  const state = useStore(), list = mistakeEntries(state, problemKey);
  if (!list.length) return null;
  return <ul class="mk-list" aria-label={tr('Previous mistakes on this problem', 'أخطاء سابقة في المسألة')}>{list.map(m => <li class="mk-item" key={m.id}>
    <span class="mk-text"><b>{showCause(m.cause)}</b>{m.note && <span class="mk-note" dir="auto">{m.note}</span>}</span>
    <button type="button" class="icon-btn plain" aria-label={tr('Delete mistake cause: ', 'احذف سبب الخطأ: ') + showCause(m.cause)} onClick={() => act(st => { removeMistake(st, problemKey, m.id); })}><Icon name="trash" size={18} /></button>
  </li>)}</ul>;
}

/** "Why did I get stuck?": cause chips + optional note -> logMistake. `onDone` fires after logging or dismissing. */
export function MistakePicker({ problemKey, onDone }) {
  const [cause, setCause] = useState(null), [note, setNote] = useState('');
  const save = e => { if (!cause) return; act(st => { logMistake(st, problemKey, { cause, note }); }, e.currentTarget); setCause(null); setNote(''); onDone?.(); };
  return <div class="mk-box" role="group" aria-label={tr('Why did I get stuck?', 'ليه وقعت؟')}>
    <p class="mk-q">{tr('Why did I get stuck?', 'ليه وقعت؟')}</p>
    <div class="mk-chips">{CAUSES.map(c => <button type="button" key={c.id} class="mk-chip" aria-pressed={cause === c.id} onClick={() => setCause(cause === c.id ? null : c.id)}>{tr(CAUSE_EN[c.id] || CAUSE_EN.other, c.ar)}</button>)}</div>
    {cause && <Field label={tr('Note (optional)', 'ملاحظة (اختياري)')}><input dir="auto" maxLength={500} value={note} onInput={e => setNote(e.currentTarget.value)} placeholder={tr('What exactly did you miss?', 'إيه اللي فاتك بالظبط؟')} /></Field>}
    <div class="mk-actions"><Button size="sm" icon="check" disabled={!cause} onClick={save}>{tr('Log cause', 'سجّل السبب')}</Button>{onDone && <Button size="sm" variant="plain" onClick={onDone}>{tr('Not now', 'مش دلوقتي')}</Button>}</div>
  </div>;
}

/** Mistake block shown under a problem that was just failed / solved with the solution / not accepted. */
function MistakePanel({ problemKey, ask }) {
  const [open, setOpen] = useState(true);
  return <div class="mk-panel">{ask && open && <MistakePicker problemKey={problemKey} onDone={() => setOpen(false)} />}<MistakeList problemKey={problemKey} /></div>;
}

/** The mentor (Chat with the 5-step ladder) in a sheet. `onHintUsed(level)` reports the highest level used. */
function MentorSheet({ day, p, open, onClose, onHintUsed }) {
  const problem = { key: p.key, src: p.src, id: p.id, name: p.name, idea: p.idea, url: pUrl(p.src, p.id) };
  return <Sheet open={open} onClose={onClose} title={tr(`Mentor: ${p.name}`, `المرشد: ${p.name}`)} detents={['full']}>
    <div class="pc-mentor"><Chat mode="chat" persistKey={`rehlti-chat-problem-${p.key}`} problem={problem} onHintUsed={(_, level) => onHintUsed(level)}
      intro={tr("Ask for progressive hints. I won't reveal the full solution unless you confirm.", 'اطلب تلميح بالتدريج. مش هقولك الحل الكامل غير لو أكدت.')}
      getContext={() => baseContext({ dayNum: day.day })} /></div>
  </Sheet>;
}

export function ProblemCard({ day, p, active, onSelect, onOpenCode }) {
  const state = useStore();
  const s = state.days[day.day]?.problems?.[p.key] || {};
  const running = s.startedAt && !s.level;
  useTick(running);
  const [mentor, setMentor] = useState(false), [maxHint, setMaxHint] = useState(0), [pick, setPick] = useState(null);
  const [accepted, setAccepted] = useState(false), [aiHelp, setAiHelp] = useState(false);
  const [submission, setSubmission] = useState(''), [complexity, setComplexity] = useState('');
  const elapsed = running ? Date.now() - s.startedAt : 0;
  const pattern = patternOf([p.src, p.id, p.name, p.idea], day);
  const pm = patternMeta(pattern);
  const saved = p.src === 'lc' ? state.code?.solutions?.[p.id]?.text : null;
  const savedCode = saved ? (saved.cpp?.trim() ? saved.cpp : saved.python?.trim() ? saved.python : '') : '';
  const lcMeta = p.src === 'lc' ? getProblem(p.id) : null;
  const lcHint = lcMeta ? (lcMeta.hint_en || lcMeta.hint_ar) : null;
  const chosen = pick || attemptLevelFromHint(maxHint);
  const missed = !running && !s.level && s.result && (s.result === 'fail' || s.result === 'solution' || !s.accepted);
  const start = () => {
    onSelect?.(p);
    setAccepted(false); setAiHelp(false); setSubmission(''); setComplexity(''); setMaxHint(0); setPick(null);
    act(st => startProblem(st, day.day, p));
  };
  const finish = (level, el) => { act(st => { finishProblem(st, day.day, p, level, { accepted, aiHelp: aiHelp || maxHint >= 1, submission, complexity }); }, el); setMaxHint(0); setPick(null); };
  const writeup = async () => {
    const r = await saveWriteup(PLAN.id, day, { title: p.name, url: pUrl(p.src, p.id), pattern: tr(pm.en, pm.ar) });
    toast('✓', r.saved === 'exists' ? tr('Writeup already exists', 'الحل مكتوب قبل كده') : tr('Solution template added to notes', 'اتضاف قالب الحل للنوتس'), r.saved === 'local' ? tr('Saved on this device until the server is back.', 'محفوظ على الجهاز لحد ما السيرفر يرجع.') : tr('Finish writing it in Notes.', 'كمّل كتابته في النوتس.'));
    setUi({ screen: 'notes', noteDay: day.day });
  };
  const reset = () => { setMaxHint(0); setPick(null); act(st => resetProblem(st, day.day, p.key)); };
  const copyQuick = async kind => {
    onSelect?.(p);
    const txt = kind === 'hint'
      ? hintPrompt(day, { ...p, url: pUrl(p.src, p.id) }, savedCode)
      : reviewPrompt(day, { ...p, url: pUrl(p.src, p.id) }, savedCode);
    const ok = await copyToClipboard(txt);
    setUi({ panelOpen: true, panel: 'coach' });
    if (ok) toast('🤖', tr('Prompt copied', 'اتنسخ البرومبت'), tr('Opened AI Coach in inspector.', 'اتفتح مدرب الـ AI في البانل.'));
  };
  const openEditor = () => {
    onSelect?.(p);
    if (onOpenCode) onOpenCode(p);
    else setUi({ screen: 'practice', interview: false, lab: false, code: true, codeSlug: p.id });
  };
  return (
    <Card as="article" class={'pcard' + (s.level ? ' done' : '') + (running ? ' running' : '') + (active ? ' is-selected' : '') + (elapsed > 40 * 60000 ? ' hint-ok' : '')} onClick={() => onSelect?.(p)}>
      <div class="p-top">
        <a class="p-name" href={pUrl(p.src, p.id)} target="_blank" rel="noopener"><Bx t={pName(p.src, p.id, p.name)} /> <span aria-hidden="true">↗</span></a>
        <span class="p-meta-quiet num">{p.src === 'lc' ? 'LeetCode' : 'Codeforces'} · <Bx t={tr(pm.en, pm.ar)} /></span>
      </div>
      {p.idea && <p class="p-idea"><Bx t={p.idea} /></p>}
      {lcMeta?.cases?.length > 0 && (
        <div class="p-examples">
          {lcMeta.cases.slice(0, 2).map((c, idx) => (
            <div key={idx} class="p-example-box" dir="ltr">
              <small>Example {idx + 1}</small>
              <code>Input: {JSON.stringify(c.args)} → Output: {JSON.stringify(c.expected)}</code>
            </div>
          ))}
        </div>
      )}
      {lcHint && <p class="p-idea faint"><Bx t={lcHint} /></p>}
      <div class="p-act">
        {s.level ? <>
          <span class={'lvl ' + LEVELS[s.level].c}>{LEVELS[s.level].i} {LEVELS[s.level].t}{s.minutes ? ' · ' + mins(s.minutes) : ''}</span>
          <span class="spacer" />
          {p.src === 'lc' && <Button variant="tinted" size="sm" onClick={openEditor}>{tr('</> Code', '</> الكود')}</Button>}
          <Button variant="plain" size="sm" onClick={() => copyQuick('review')}>{tr('Copy Review', 'مراجعة AI')}</Button>
          <Button variant="plain" size="sm" icon="notes" onClick={writeup}>{tr('Notes', 'النوتس')}</Button>
          <Button variant="plain" size="sm" onClick={reset}>{tr('Edit', 'تعديل')}</Button>
        </> : running ? <>
          <span class="p-clock num">{mmss(elapsed)}</span>
          {elapsed > 40 * 60000 && <span class="p-hint-ok"><Bx t={tr('40 min passed — hint allowed', 'عدّى 40 دقيقة — مسموح hint')} /></span>}
          <div class="p-attempt-details">
            <label class="check"><input type="checkbox" checked={accepted} onChange={e => setAccepted(e.currentTarget.checked)} /><span>{tr('Accepted on platform (self-reported)', 'وصلت لقبول المنصة (تسجيل ذاتي)')}</span></label>
            <label class="check"><input type="checkbox" checked={aiHelp} onChange={e => setAiHelp(e.currentTarget.checked)} /><span><Bx t={tr('Used AI help', 'استخدمت مساعدة AI')} /></span></label>
            <Field label={tr('Submission URL (optional)', 'رابط الإرسال (اختياري)')}><input dir="ltr" type="url" value={submission} onInput={e => setSubmission(e.currentTarget.value)} placeholder="https://leetcode.com/submissions/..." /></Field>
            <Field label={tr('Complexity (optional)', 'التعقيد (اختياري)')}><input dir="auto" value={complexity} onInput={e => setComplexity(e.currentTarget.value)} placeholder="O(n) time · O(1) space" /></Field>
          </div>
          <div class="p-finish" role="group" aria-label={tr('How did you solve it?', 'حليتها إزاي؟')}>
            <span class="faint">{tr('Log result', 'سجّل النتيجة')}{maxHint > 0 && <> · <Bx t={tr(`Highest hint: level ${AR(maxHint)}`, `أعلى تلميح: مستوى ${AR(maxHint)}`)} /></>}</span>
            {Object.entries(LEVELS).map(([k, v]) => <Button key={k} variant="tinted" size="sm" class={'lv ' + v.c + (chosen === k ? ' on' : '')} aria-pressed={chosen === k} onClick={() => setPick(k)}>{v.i} {v.t}</Button>)}
            <Button size="sm" icon="check" onClick={e => finish(chosen, e.currentTarget)}>{tr('Save', 'سجّل')}</Button>
          </div>
          <Button variant="plain" size="sm" onClick={reset}>{tr('Cancel', 'إلغاء')}</Button>
          <Button variant="tinted" size="sm" icon="spark" onClick={() => setMentor(true)}>{tr('Mentor', 'المرشد')}</Button>
          <Button variant="plain" size="sm" onClick={() => copyQuick('hint')}>{tr('Hint', 'تلميح')}</Button>
          <Button variant="plain" size="sm" onClick={() => copyQuick('review')}>{tr('Review', 'مراجعة')}</Button>
          {p.src === 'lc' && <Button variant="tinted" size="sm" onClick={openEditor}>{tr('</> Code', '</> الكود')}</Button>}
        </> : <>
          <Button size="sm" icon="play" onClick={start}>{tr('Start', 'ابدأ')}</Button>
          {p.src === 'lc' && <Button variant="tinted" size="sm" onClick={openEditor}>{tr('</> Code', '</> الكود')}</Button>}
          <span class="spacer" />
          <Button variant="plain" size="sm" onClick={() => copyQuick('hint')}>{tr('Hint', 'تلميح')}</Button>
          <Button variant="plain" size="sm" onClick={() => copyQuick('review')}>{tr('Review', 'مراجعة')}</Button>
        </>}
      </div>
      {running && <MentorSheet day={day} p={p} open={mentor} onClose={() => setMentor(false)} onHintUsed={l => setMaxHint(m => Math.max(m, l))} />}
      {(missed || mistakeEntries(state, p.key).length > 0) && <MistakePanel key={s.attempts?.length || 0} problemKey={p.key} ask={missed} />}
      {s.attempts?.some(a => !a.deleted) && <details class="attempt-history"><summary>{tr(`Attempt history (${AR(s.attempts.filter(a => !a.deleted).length)})`, `سجل المحاولات (${AR(s.attempts.filter(a => !a.deleted).length)})`)}</summary>{s.attempts.filter(a => !a.deleted).map(a => <div class="attempt-row" key={a.id}><span>{a.at} · {LEVELS[a.result]?.t || a.result} · {a.accepted ? tr('Accepted', 'قبول مسجّل') : tr('Not accepted', 'بدون قبول')}{a.aiHelp ? tr(' · AI help', ' · بمساعدة AI') : ''}{a.complexity && <small dir="auto">{a.complexity}</small>}{a.submission && <a href={a.submission} target="_blank" rel="noopener noreferrer">{tr('Submission ↗', 'رابط الإرسال ↗')}</a>}</span><Button variant="plain" tone="danger" size="sm" aria-label={tr(`Delete attempt for ${p.name}`, `احذف محاولة ${p.name}`)} onClick={() => { if (confirm(tr('Delete this attempt? You can still solve and log a new one.', 'حذف تسجيل المحاولة دي؟ تقدر تحل وتسجل محاولة جديدة.'))) act(st => deletePlanAttempt(st, day.day, p.key, a.id)); }}>{tr('Delete', 'احذف')}</Button></div>)}</details>}
    </Card>
  );
}

/** Re-solve card for anything in the review queue: a plan problem (state.retry) or a logged one (state.practice.log). */
export function RetryCard({ r }) {
  const [accepted, setAccepted] = useState(false), [aiHelp, setAiHelp] = useState(false);
  const solve = (level, el) => act(st => {
    const bag = r.kind === 'log' ? st.practice.log : st.retry, x = bag[r.key];
    if (x) bag[r.key] = { ...applyReview(x, level, today(), Date.now(), { accepted: accepted && level !== 'fail', aiHelp }), u: Date.now() };
  }, el);
  const defer = el => act(st => {
    const bag = r.kind === 'log' ? st.practice.log : st.retry, x = bag[r.key];
    if (x) { x.due = addDays(today(), 1); x.u = Date.now(); touch(x); }
  }, el);
  const url = r.url || (r.src ? pUrl(r.src, r.id) : '');
  const title = r.src ? pName(r.src, r.id, r.name) : r.name;
  const was = LEVELS[r.level] || RESULTS[r.level] || RESULTS.fail;
  return (
    <Card as="article" class="pcard retry">
      <div class="p-top">{url ? <a class="p-name" href={url} target="_blank" rel="noopener"><Bx t={title} /> ↗</a> : <span class="p-name"><Bx t={title} /></span>}<span class={'lvl ' + was.c}>{tr(`Last time: ${was.t}`, `آخر مرة: ${was.t}`)}</span></div>
      <label class="check"><input type="checkbox" checked={accepted} onChange={e => setAccepted(e.currentTarget.checked)} /><span>{tr('Accepted on review (self-reported)', 'وصلت لقبول المنصة في المراجعة (تسجيل ذاتي)')}</span></label>
      <label class="check"><input type="checkbox" checked={aiHelp} onChange={e => setAiHelp(e.currentTarget.checked)} /><span><Bx t={tr('Used AI help on review', 'استخدمت مساعدة AI في المراجعة')} /></span></label>
      <div class="p-act"><span class="faint">{tr('How did the retry go?', 'حليتها تاني إزاي؟')}</span>{Object.entries(RESULTS).map(([k, v]) => <Button key={k} variant="tinted" size="sm" class={'lv ' + v.c} onClick={e => solve(k, e.currentTarget)}>{v.i} {retryLabel(k, v)}</Button>)}<Button variant="plain" size="sm" onClick={e => defer(e.currentTarget)}>{tr('Defer to tomorrow', 'أجّل لبكرة')}</Button></div>
    </Card>
  );
}

export function Check({ day, id, children, sub }) {
  const state = useStore();
  const on = Boolean(state.days[day.day]?.items?.[id]);
  return (
    <label class={'check' + (on ? ' on' : '')}>
      <input type="checkbox" checked={on} onChange={e => { const el = e.currentTarget; act(st => { const d = st.days[day.day] ||= { items: {}, read: {}, problems: {}, recall: {} }; d.items ||= {}; if (el.checked) d.items[id] = today(); else delete d.items[id]; touch(d); }, el); }} />
      <span>{children}{sub && <small>{sub}</small>}</span>
    </label>
  );
}

export function SolveStep({ day, activeProbKey, onSelectProb, onOpenCode }) {
  const state = useStore();
  const due = reviewQueue(state, today());
  const isBuffer = day.kind === 'buffer';
  const probs = dayProblems(day);
  const shownProbs = onOpenCode && activeProbKey && probs.some(x => x.key === activeProbKey)
    ? probs.filter(x => x.key === activeProbKey)
    : probs;
  return (
    <div class="solve">
      {isBuffer ? <>
        <p class="lede">{tr('Catch up on anything overdue, redo failed problems from your mistake log, and clear due FSRS reviews — completable even with zero failed problems.', 'خلّص أي متأخرات، أعد حل المسائل اللي وقعت فيها من سجل الأخطاء، وصفّي مراجعات FSRS — تقدر تقفل اليوم حتى لو مفيش أخطاء.')}</p>
        <Check day={day} id="overdue">{tr('Finish anything overdue from the last 12 sessions (or check off if caught up)', 'خلّص أي متأخرات من آخر 12 جلسة (أو علّم تم لو ماشي على الجدول)')}</Check>
        <Check day={day} id="mistakes">{tr('Redo failed problems from your mistake log (check off even if none)', 'أعد حل المسائل اللي وقعت فيها من سجل الأخطاء (علّم تم حتى لو مفيش)')}</Check>
        <Check day={day} id="fsrs">{tr('Clear due FSRS reviews below (check off even if queue is empty)', 'صفّي مراجعات FSRS المستحقة تحت (علّم تم حتى لو القائمة فاضية)')}</Check>
      </> : <p class="lede">{tr("Try each problem for 25–40 minutes solo. Use Code Split to write & test inline, or AI Coach for hints after 30m+.", 'حاول كل مسألة 25–40 دقيقة لوحدك. استخدم محرر الكود المدمج للكتابة والاختبار، ومدرب الـ AI بعد +30د.')}</p>}
      {probs.length > 1 && (
        <div class="p-tabs" role="tablist" aria-label={tr('Session problems', 'مسائل الجلسة')}>
          {probs.map((pr, idx) => (
            <button key={pr.key} type="button" role="tab" aria-selected={(activeProbKey || probs[0].key) === pr.key}
              class={'p-tab' + ((activeProbKey || probs[0].key) === pr.key ? ' on' : '')}
              onClick={() => onSelectProb?.(pr)}>
              <span>{AR(idx + 1)}. <Bx t={pr.name} /></span>
            </button>
          ))}
        </div>
      )}
      <div class="pgrid">{shownProbs.map(p => <ProblemCard key={p.key} day={day} p={p} active={activeProbKey === p.key} onSelect={onSelectProb} onOpenCode={onOpenCode} />)}</div>
      {day.exercises && <Check day={day} id="ex" sub={tr('Exercises marked * have answers in the volume after the problems page', 'التمارين اللي عليها * إجابتها في المجلد بعد صفحة المسائل')}>{tr('✍️ Book exercises:', '✍️ تمارين الكتاب:')} <Bx t={day.exercises} /></Check>}
      {day.extra && <Check day={day} id="extra">{tr('🛠️ Code it yourself:', '🛠️ كود بإيدك:')} <Bx t={day.extra} /></Check>}
      {day.extra && (
        <div class="solve-coach-row">
          <Button variant="tinted" size="sm" icon="mentor" onClick={() => setUi({ panelOpen: true, panel: 'coach' })}>
            {tr('Open Red-Team Design Critic in AI Coach →', 'افتح مهاجمة التصميم في مدرب الـ AI ←')}
          </Button>
        </div>
      )}
      {due.length > 0 && (
        <details class="due-disclosure" data-testid="due-reviews-disclosure">
          <summary>{tr(`${AR(due.length)} FSRS ${due.length === 1 ? 'review' : 'reviews'} due today`, `${AR(due.length)} مراجعة FSRS مستحقة اليوم`)}</summary>
          <div class="due-disclosure-body">
            <p class="faint">{tr('Optional within this block — or defer in Practice.', 'اختياري ضمن البلوك — أو أجّلها من صفحة المراجعات.')}</p>
            <div class="pgrid">{due.slice(0, 3).map(r => <RetryCard key={r.kind + r.key} r={r} />)}</div>
          </div>
        </details>
      )}
    </div>
  );
}
