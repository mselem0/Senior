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
import { AiPromptCard } from './AiPromptCard.jsx';
import { hintPrompt, reviewPrompt, redTeamPrompt } from './aiPrompts.js';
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

export function ProblemCard({ day, p }) {
  const state = useStore();
  const s = state.days[day.day]?.problems?.[p.key] || {};
  const running = s.startedAt && !s.level;
  useTick(running);
  const [mentor, setMentor] = useState(false), [maxHint, setMaxHint] = useState(0), [pick, setPick] = useState(null);
  const [accepted, setAccepted] = useState(false), [aiHelp, setAiHelp] = useState(false);
  const [submission, setSubmission] = useState(''), [complexity, setComplexity] = useState('');
  const elapsed = running ? Date.now() - s.startedAt : 0;
  const pattern = patternOf([p.src, p.id, p.name, p.idea], day);
  const saved = p.src === 'lc' ? state.code?.solutions?.[p.id]?.text : null;
  const savedCode = saved ? (saved.cpp?.trim() ? saved.cpp : saved.python?.trim() ? saved.python : '') : '';
  const chosen = pick || attemptLevelFromHint(maxHint); // the ladder's max level preselects the result
  const missed = !running && !s.level && s.result && (s.result === 'fail' || s.result === 'solution' || !s.accepted);
  const start = () => {
    setAccepted(false); setAiHelp(false); setSubmission(''); setComplexity(''); setMaxHint(0); setPick(null);
    act(st => startProblem(st, day.day, p));
  };
  const finish = (level, el) => { act(st => { finishProblem(st, day.day, p, level, { accepted, aiHelp: aiHelp || maxHint >= 1, submission, complexity }); }, el); setMaxHint(0); setPick(null); };
  const writeup = async () => {
    const pm = patternMeta(pattern);
    const r = await saveWriteup(PLAN.id, day, { title: p.name, url: pUrl(p.src, p.id), pattern: tr(pm.en, pm.ar) });
    toast('✓', r.saved === 'exists' ? tr('Writeup already exists', 'الحل مكتوب قبل كده') : tr('Solution template added to notes', 'اتضاف قالب الحل للنوتس'), r.saved === 'local' ? tr('Saved on this device until the server is back.', 'محفوظ على الجهاز لحد ما السيرفر يرجع.') : tr('Finish writing it in Notes.', 'كمّل كتابته في النوتس.'));
    setUi({ screen: 'notes', noteDay: day.day });
  };
  const reset = () => { setMaxHint(0); setPick(null); act(st => resetProblem(st, day.day, p.key)); };
  return (
    <Card as="article" class={'pcard' + (s.level ? ' done' : '') + (running ? ' running' : '') + (elapsed > 40 * 60000 ? ' hint-ok' : '')}>
      <div class="p-top"><a class="p-name" href={pUrl(p.src, p.id)} target="_blank" rel="noopener"><Bx t={pName(p.src, p.id, p.name)} /> <span aria-hidden="true">↗</span></a><span class={'src ' + p.src}>{p.src === 'lc' ? 'LeetCode' : 'Codeforces'}</span></div>
      <div class="p-tags"><PatternBadge id={pattern} /></div>
      {p.idea && <p class="p-idea"><Bx t={p.idea} /></p>}
      <div class="p-act">
        {s.level ? <><span class={'lvl ' + LEVELS[s.level].c}>{LEVELS[s.level].i} {LEVELS[s.level].t}{s.minutes ? ' · ' + mins(s.minutes) : ''}</span><span class="spacer" />{p.src === 'lc' && <Button variant="tinted" size="sm" onClick={() => setUi({ screen: 'practice', interview: false, lab: false, code: true, codeSlug: p.id })}>{tr('Open in editor', 'افتح في المحرر')}</Button>}<Button variant="tinted" size="sm" icon="notes" onClick={writeup}>{tr('Write solution', 'اكتب الحل')}</Button><Button variant="plain" size="sm" onClick={reset}>{tr('Edit', 'تعديل')}</Button></>
          : running ? <>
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
            {p.src === 'lc' && <Button variant="tinted" size="sm" onClick={() => setUi({ screen: 'practice', interview: false, lab: false, code: true, codeSlug: p.id })}>{tr('Open in editor', 'افتح في المحرر')}</Button>}
          </> : <><Button size="sm" icon="play" onClick={start}>{tr('Start', 'ابدأ')}</Button>{p.src === 'lc' && <Button variant="tinted" size="sm" onClick={() => setUi({ screen: 'practice', interview: false, lab: false, code: true, codeSlug: p.id })}>{tr('Open in editor', 'افتح في المحرر')}</Button>}</>}
      </div>
      {running && <MentorSheet day={day} p={p} open={mentor} onClose={() => setMentor(false)} onHintUsed={l => setMaxHint(m => Math.max(m, l))} />}
      <AiPromptCard compact day={day} stepId={`prob:${p.key}`} title={tr('AI Prompt · Hint / Code Review', 'برومبت الـ AI · تلميح / مراجعة كود')}
        tabs={[
          { id: 'hint', label: tr('Hint (30m+)', 'تلميح (+30د)'), rule: tr('Only after 30+ min solo! Copy to get ONE 1-line hint without spoilers.', 'فقط بعد 30 دقيقة محاولة لوحدك! انسخه عشان تاخد تلميح سطر واحد من غير الحل.'), prompt: hintPrompt(day, { ...p, url: pUrl(p.src, p.id) }, savedCode) },
          { id: 'review', label: tr('Code Review', 'مراجعة الكود'), rule: tr('Use AFTER solving Accepted to catch missed edge cases & improve C++/STL.', 'استخدمه بعد ما تتحل Accepted عشان تصطاد الـ edge cases وتحسّن كود الـ C++/STL.'), prompt: reviewPrompt(day, { ...p, url: pUrl(p.src, p.id) }, savedCode) },
        ]} />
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

export function SolveStep({ day }) {
  const state = useStore();
  const due = reviewQueue(state, today());
  return (
    <div class="solve">
      <p class="lede">{tr("Try each problem for 25–40 minutes on your own. Afterward, read the best solution and compare — that's half the learning.", 'حاول كل مسألة 25–40 دقيقة لوحدك. بعد ما تخلص، اقرا أحسن حل وقارن — ده نص التعلّم.')}</p>
      <div class="pgrid">{dayProblems(day).map(p => <ProblemCard key={p.key} day={day} p={p} />)}</div>
      {day.exercises && <Check day={day} id="ex" sub={tr('Exercises marked * have answers in the volume after the problems page', 'التمارين اللي عليها * إجابتها في المجلد بعد صفحة المسائل')}>{tr('✍️ Book exercises:', '✍️ تمارين الكتاب:')} <Bx t={day.exercises} /></Check>}
      {day.extra && <Check day={day} id="extra">{tr('🛠️ Code it yourself:', '🛠️ كود بإيدك:')} <Bx t={day.extra} /></Check>}
      {day.extra && <AiPromptCard day={day} stepId="apply" title={tr('AI Step 2 · Red-Team Design Critic (Copy & Go)', 'خطوة AI 2 · نقد التطبيق والتصميم (انسخ وروح للذكاء)')}
        tabs={[{ id: 'redteam', label: tr('Red-Team', 'مهاجمة التصميم'), rule: tr('Build it first, then paste your design/code here to find 3 flaws one question at a time.', 'ابنِ الحل بإيدك الأول، وبعدها الزقه في البرومبت ده عشان يهاجم التصميم ويطلع الثغرات.'), prompt: redTeamPrompt(day, locStage(PLAN.curriculum.stages.find(s => s.id === day.stageId))) }]} />}
      {due.length > 0 && <><h3 class="sec">{tr(`🔁 Due for review today (${AR(due.length)})`, `🔁 رجعتلك — ميعادها النهارده (${AR(due.length)})`)}</h3><p class="faint">{tr('Start with at most 3 reviews within your practice block. The rest stays in Practice and you can defer it.', 'ابدأ بثلاث مراجعات كحد أقصى ضمن وقت التطبيق. الباقي محفوظ في «تمرّن» وتقدر تأجله.')}</p><div class="pgrid">{due.slice(0,3).map(r => <RetryCard key={r.kind + r.key} r={r} />)}</div></>}
    </div>
  );
}
