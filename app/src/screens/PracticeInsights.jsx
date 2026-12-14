// تمرّن extras: weakest patterns (+ detail), the 8-question pattern drill and the weekly review (mix + summary).
import { useState } from 'preact/hooks';
import { useStore } from '../sync/store.js';
import { act, PLAN } from '../lib/game.js';
import { today } from '../game/dates.js';
import { AR, Bx, mins } from '../lib/ui.jsx';
import { tr } from '../lib/i18n.js';
import { problemSummary } from '../game/practice.js';
import { patternMeta, planProblems } from '../game/patterns.js';
import { patternStats, weakestPatterns } from '../game/patternStats.js';
import { patternDrill, weeklyMix, weeklySummary, weekStartOf } from '../game/weekly.js';
import { pKey } from '../game/plan.js';
import { finishProblem } from '../game/views.js';
import { mistakeEntries } from '../game/mistakes.js';
import { Card, Button, ListSection, ListRow, Badge, EmptyState } from '../ui/index.js';
import { LEVELS, pUrl, PatternBadge, MistakePicker, MistakeList } from '../study/Problems.jsx';

const pct = x => Math.round(x * 100);
const probLabel = p => (p.src === 'cf' ? `CF ${p.id} — ` : '') + p.name;
const patternLabel = id => { const m = patternMeta(id); return tr(m.en, m.ar); };
const DRILL_N = 8;

/* ---------- weakest patterns ---------- */
export function WeakSection({ onOpen }) {
  const state = useStore(), weak = weakestPatterns(patternStats(state, PLAN), 3);
  if (!weak.length) return <ListSection header={tr('Weak spots', 'نقاط ضعفك')} footer={tr('We detect your weak spots from your attempts and mistakes. Log a few problems and they will appear here.', 'بنحدد نقاط ضعفك من محاولاتك وأخطائك. سجّل كام مسألة وهتظهر هنا.')}>
    <li class="row"><EmptyState icon="spark" title={tr('Not enough data yet', 'لسه مفيش بيانات كفاية')} text={tr('Solve a few problems and log their outcome.', 'حل كام مسألة وسجّل نتيجتها.')} /></li>
  </ListSection>;
  return <ListSection header={tr('Weak spots', 'نقاط ضعفك')} footer={tr('Longer bar = pattern needing more practice. Tap for details.', 'الشريط الأطول = نمط محتاج تدريب أكتر. اضغط لتفاصيله.')}>
    {weak.map(w => {
      const v = pct(w.weakness), pname = patternLabel(w.id);
      return <ListRow key={w.id} icon="target" tone={v >= 60 ? 'orange' : 'plain'} aria-label={tr(`${pname}, weakness ${v}%, open details`, `${pname}، مستوى الضعف ${v}%، افتح التفاصيل`)}
        title={pname} chevron onClick={() => onOpen(w.id)} value={<span class="num">{AR(v)}%</span>}
        subtitle={<span class="pz-weak-sub"><span class="pz-bar" role="img" aria-label={tr(`Weakness ${v}%`, `مستوى الضعف ${v}%`)}><i class={v >= 60 ? 'hi' : ''} style={{ width: Math.max(6, v) + '%' }} /></span><span class="num">{AR(w.attempted)}/{AR(w.total)}</span></span>} />;
    })}
  </ListSection>;
}

export function PatternDetail({ id }) {
  const state = useStore(), s = patternStats(state, PLAN)[id];
  const done = new Map(problemSummary(state).map(p => [p.key, p]));
  const list = planProblems(PLAN).filter(p => p.pattern === id);
  return <>
    <h3 class="pz-detail-title"><Bx t={patternLabel(id)} /></h3>
    <ListSection header={tr('Statistics', 'إحصائيات')}>
      <ListRow title={tr('Attempted', 'جرّبت')} value={<span class="num">{AR(s.attempted)} / {AR(s.total)}</span>} />
      <ListRow title={tr('Solved', 'اتحلت')} value={<span class="num">{AR(s.solved)}</span>} />
      <ListRow title={tr('Solved solo', 'اتحلت لوحدك')} value={<span class="num">{AR(s.solvedSolo)}</span>} />
      <ListRow title={tr('Attempts with hint or solution', 'محاولات بتلميح أو حل')} value={<span class="num">{AR(pct(s.hintRate))}%</span>} />
      <ListRow title={tr('Logged mistakes', 'أخطاء مسجلة')} value={<span class="num">{AR(s.mistakes)}</span>} />
    </ListSection>
    {list.length ? <ListSection header={tr('Pattern problems', 'مسائل النمط')}>
      {list.map(p => { const d = done.get(p.key), mk = mistakeEntries(state, p.key).length;
        return <ListRow key={p.key} href={pUrl(p.src, p.id)} icon={d?.solved ? 'check' : 'practice'} tone={d?.solved ? 'green' : 'plain'}
          title={probLabel(p)} subtitle={d ? (d.independent ? tr('Solved solo', 'اتحلت لوحدك') : d.solved ? tr('Solved', 'اتحلت') : tr('Attempted, not solved yet', 'جرّبتها ولسه')) : tr('Not attempted yet', 'لسه ما جرّبتهاش')}
          value={mk ? <Badge tone="red">{tr(`${AR(mk)} ${mk === 1 ? 'mistake' : 'mistakes'}`, `${AR(mk)} خطأ`)}</Badge> : null} />; })}
    </ListSection> : <EmptyState icon="practice" title={tr('No problems in the plan for this pattern', 'مفيش مسائل في الخطة لنمط ده')} />}
  </>;
}

/* ---------- pattern drill ---------- */
export function DrillBody({ onClose }) {
  const state = useStore();
  const [qs, setQs] = useState(() => patternDrill(PLAN, state, DRILL_N, Date.now()));
  const [i, setI] = useState(0), [picked, setPicked] = useState(null), [answers, setAnswers] = useState([]);
  const restart = () => { setQs(patternDrill(PLAN, state, DRILL_N, Date.now())); setI(0); setPicked(null); setAnswers([]); };
  if (!qs.length) return <EmptyState icon="practice" title={tr('No questions yet', 'مفيش أسئلة لسه')} text={tr('Finish a few lessons with problems and come back to the drill.', 'خلّص كام درس فيه مسائل وارجع للتمرين.')} action={<Button variant="tinted" onClick={onClose}>{tr('Done', 'تمام')}</Button>} />;
  if (i >= qs.length) {
    const score = answers.filter(a => a.ok).length, missed = answers.filter(a => !a.ok);
    return <div class="pz-drill" data-testid="drill-result">
      <Card class="pz-score"><p class="pz-kicker">{tr('Your score', 'نتيجتك')}</p><p class="pz-big num" data-testid="drill-score">{AR(score)}<small>/{AR(qs.length)}</small></p>
        <p class="pz-sub">{score === qs.length ? tr('Excellent! You nailed every pattern.', 'ممتاز! عرفت كل الأنماط.') : score >= qs.length / 2 ? tr('Good job — review the patterns you missed.', 'كويس، راجع الأنماط اللي غلطت فيها.') : tr('Needs a closer review of these patterns.', 'محتاج تراجع الأنماط دي بتركيز أكتر.')}</p></Card>
      {missed.length > 0 && <ListSection header={tr('Missed', 'اللي غلطت فيه')}>{missed.map(a => <ListRow key={a.q.key} href={pUrl(a.q.problem.src, a.q.problem.id)} title={probLabel(a.q.problem)} subtitle={tr(`Correct: ${patternLabel(a.q.answer)}`, `الصح: ${patternLabel(a.q.answer)}`)} />)}</ListSection>}
      <div class="pz-actions"><Button variant="tinted" onClick={restart}>{tr('Drill again', 'تمرين تاني')}</Button><Button onClick={onClose}>{tr('Done', 'تمام')}</Button></div>
    </div>;
  }
  const q = qs[i], answered = picked != null, ok = picked === q.answer;
  const pick = id => { if (answered) return; setPicked(id); setAnswers(a => [...a, { q, ok: id === q.answer }]); };
  const next = () => { setI(i + 1); setPicked(null); };
  return <div class="pz-drill" data-testid="drill">
    <p class="pz-sub" aria-live="polite">{tr('Question', 'سؤال')} <span class="num">{AR(i + 1)}</span> {tr('of', 'من')} <span class="num">{AR(qs.length)}</span></p>
    <div class="pz-meter" role="progressbar" aria-label={tr('Drill progress', 'تقدم التمرين')} aria-valuemin="0" aria-valuemax={qs.length} aria-valuenow={i}><i style={{ width: pct(i / qs.length) + '%' }} /></div>
    <Card class="pz-q"><p class="pz-kicker">{tr('Which pattern solves this problem?', 'المسألة دي بتتحل بأنهي نمط؟')}</p><h3 class="pz-h"><Bx t={probLabel(q.problem)} /></h3></Card>
    <div class="pz-choices" role="group" aria-label={tr('Choose pattern', 'اختار النمط')}>
      {q.options.map(id => <button type="button" key={id} class={'pz-choice' + (answered ? (id === q.answer ? ' right' : id === picked ? ' wrong' : '') : '')} aria-pressed={picked === id} aria-disabled={answered || undefined} onClick={() => pick(id)}><Bx t={patternLabel(id)} /></button>)}
    </div>
    <p class={'pz-feedback ' + (answered ? (ok ? 'ok' : 'bad') : '')} role="status">{answered ? (ok ? tr('✓ Correct!', '✓ صح!') : <>{tr('✗ Wrong — correct:', '✗ غلط — الصح:')} <Bx t={patternLabel(q.answer)} /></>) : ''}</p>
    {answered && <Button size="lg" block onClick={next}>{i + 1 >= qs.length ? tr('See result', 'شوف النتيجة') : tr('Next question', 'السؤال اللي بعده')}</Button>}
  </div>;
}

/* ---------- weekly review ---------- */
function WeeklyRow({ p }) {
  const state = useStore(), key = pKey(p.src, p.id);
  const a = (state.days[p.day]?.problems?.[key]?.attempts || []).filter(x => !x.deleted).at(-1);
  const marked = a && a.at === today() ? a : null;
  const mark = (level, el) => act(st => {
    const d = (st.days[p.day] ||= { items: {}, read: {}, problems: {}, recall: {}, u: 0 });
    (d.problems ||= {})[key] ||= {};
    finishProblem(st, p.day, { src: p.src, id: p.id, name: p.name, key }, level, { accepted: level === 'solo' || level === 'hint' });
  }, el);
  const missed = marked && (marked.result === 'fail' || marked.result === 'solution' || !marked.accepted);
  return <li class="pz-review">
    <div class="pz-review-top">
      <a class="pz-name" href={pUrl(p.src, p.id)} target="_blank" rel="noopener noreferrer"><Bx t={probLabel(p)} /> ↗</a>
      {p.due && <Badge tone="orange">{tr('Due', 'مستحقة')}</Badge>}
    </div>
    <div class="p-tags"><PatternBadge id={p.pattern} /></div>
    {marked ? <>
      <p class="pz-sub">{LEVELS[marked.result]?.i} {tr('Logged:', 'اتسجّلت:')} {LEVELS[marked.result]?.t || marked.result}</p>
      {missed ? <MistakePicker key={marked.id} problemKey={p.key} /> : null}
      <MistakeList problemKey={p.key} />
    </> : <div class="pz-answers" role="group" aria-label={tr(`Outcome for ${p.name}`, `نتيجة ${p.name}`)}>
      {Object.entries(LEVELS).map(([k, v]) => <Button key={k} variant="tinted" size="sm" class={'lv ' + v.c} onClick={e => mark(k, e.currentTarget)}>{v.i} {v.t}</Button>)}
    </div>}
  </li>;
}

function WeeklySummary({ sum }) {
  return <Card class="pz-weekly" data-testid="weekly-summary" aria-label={tr('Weekly summary', 'ملخص الأسبوع')}>
    <dl class="pz-wk-grid">
      <div><dt>{tr('Solved', 'اتحلّت')}</dt><dd class="num">{AR(sum.solved)}</dd></div>
      <div><dt>{tr('Time', 'الوقت')}</dt><dd class="num">{mins(sum.minutes)}</dd></div>
      <div><dt>{tr('Day streak', 'أيام متتالية')}</dt><dd class="num">{AR(sum.streak)}</dd></div>
      <div><dt>{tr('Reviews', 'مراجعات')}</dt><dd class="num">{AR(sum.dueCount)}</dd></div>
    </dl>
    {sum.weakPatterns.length > 0 ? <>
      <p class="pz-kicker">{tr('Weakest patterns', 'أضعف أنماطك')}</p>
      <div class="p-tags">{sum.weakPatterns.map(id => <PatternBadge key={id} id={id} />)}</div>
      {sum.focus.length > 0 && <p class="pz-sub">{tr('Next week, focus on:', 'ركّز الأسبوع الجاي على:')} {sum.focus.map((f, i) => <span key={f.pattern}>{i ? tr(', ', '، ') : ''}<Bx t={patternLabel(f.pattern)} /></span>)}.</p>}
    </> : <p class="pz-sub">{tr('No clear weak spots yet. Keep practicing and we will surface them.', 'لسه مفيش نقاط ضعف واضحة. كمّل تدريب وهنحددها لك.')}</p>}
  </Card>;
}

export function WeeklyBody() {
  const state = useStore();
  const [mix] = useState(() => weeklyMix(state, PLAN)); // frozen on open so marking doesn't reshuffle the list
  const sum = weeklySummary(state, PLAN, weekStartOf(today()), Date.now());
  return <>
    <WeeklySummary sum={sum} />
    {mix.length ? <section class="list-section"><h2 class="list-header">{tr(`This week's problems (${AR(mix.length)})`, `مسائل الأسبوع (${AR(mix.length)})`)}</h2>
      <p class="pz-sub pz-pad">{tr('A mix of patterns, weakest and due first. Open the problem on LeetCode and log your outcome.', 'مزيج من أنماط مختلفة، الأضعف والمستحق أولاً. افتح المسألة على LeetCode وسجّل نتيجتها.')}</p>
      <ul class="list">{mix.map(p => <WeeklyRow key={p.key} p={p} />)}</ul></section>
      : <EmptyState icon="practice" title={tr('No problems for this week', 'مفيش مسائل للأسبوع ده')} text={tr('Finish a few lessons with problems and they will appear here.', 'خلّص كام درس فيه مسائل وهتظهر هنا.')} />}
  </>;
}
