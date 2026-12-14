// 📖 Study mode: Read Solve Recall (or the day's own steps), with the block timer,
// the book + side panel, and the "done for today" screen.
import { useEffect, useRef, useState } from 'preact/hooks';
import { useStore, ui, setUi, touch } from '../sync/store.js';
import { PLAN, BY_NUM, act, game, sched } from '../lib/game.js';
import { steps, stepDone, stepProgress, currentDay } from '../game/plan.js';
import { today } from '../game/dates.js';
import { AR, Bx, Icon, mmss, mins, fmtDate } from '../lib/ui.jsx';
import { tr } from '../lib/i18n.js';
import { locDay, locStage } from '../data/i18n/localize.js';
import { Button, Card, Parts } from '../ui/components.jsx';
import { IconButton } from '../ui/extra.jsx';
import { lazyView } from '../ui/lazy.jsx';
const Viewer = lazyView(() => import('../study/Viewer.jsx').then(m => m.Viewer), 'doc');
import { WidgetHost } from '../lab/widgets/WidgetHost.jsx';
import { SidePanel } from '../study/SidePanel.jsx';
import { SolveStep, Check, pUrl } from '../study/Problems.jsx';
import { RecallStep } from '../study/Recall.jsx';
import { Focus } from '../study/Focus.jsx';
import { AiPromptCard } from '../study/AiPromptCard.jsx';
import { learnPrompt, redTeamPrompt } from '../study/aiPrompts.js';
import { startTimer, toggleTimer, stopTimer, extendTimer, timerActive, timerLeft, setBlockEndHandler } from '../study/timer.js';

const kindLabel = k => ({
  study: tr('Study', 'مذاكرة'),
  practice: tr('Problem Day', 'يوم مسائل'),
  review: tr('Weekly Review', 'مراجعة أسبوعية'),
  project: tr('Project Day', 'يوم المشروع'),
  lesson: tr('Apply Session', 'جلسة تطبيق'),
}[k]);

function BlockEnd({ info, onClose }) {
  const { day, step, next } = info;
  return (
    <div class="overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <Card class="celebrate sheet-card" role="dialog" aria-modal="true" aria-label={tr(`${step.label} time is up`, `خلص وقت ${step.label}`)}>
        <span class="glyph" aria-hidden="true"><Icon name="clock" size={30} /></span>
        <h2>{tr(`${step.label} time is up`, `خلص وقت ${step.label}`)}</h2>
        <p class="muted">{next ? tr(`Plan says to move to "${next.label}" now. If you're mid-thought, take ${AR(10)} more minutes.`, `الخطة بتقول ننقل لـ «${next.label}» دلوقتي. لو في نص فكرة، خد ${AR(10)} دقايق كمان.`) : tr('This is the last block today — wrap up what you have in hand.', 'ده آخر بلوك النهارده — قفّل اللي في إيدك.')}</p>
        <div class="sc-actions">
          {next && <Button block onClick={() => { setUi({ step: next.id, viewDay: day }); startTimer(day, next.id); onClose(); }}>{tr(`Move to ${next.label}`, `انقل لـ ${next.label}`)}</Button>}
          <Button variant="tinted" block onClick={() => { extendTimer(10); onClose(); }}>{tr(`+${AR(10)} min`, `+${AR(10)} دقايق`)}</Button>
          <Button variant="plain" block onClick={onClose}>{tr('OK', 'تمام')}</Button>
        </div>
      </Card>
    </div>
  );
}

function TimerBox({ day, step, state, onFocus }) {
  const t = state.timer, mine = timerActive(t) && t.day === day.day && t.step === step.id;
  const [, f] = useState(0);
  useEffect(() => { if (!mine) return; const id = setInterval(() => f(x => x + 1), 1000); return () => clearInterval(id); }, [mine]);
  if (!mine) return <button class="sb-timer idle" onClick={() => startTimer(day.day, step.id)} title={tr(`Start ${step.label} block`, `ابدأ بلوك ${step.label}`)} aria-label={tr(`Start ${step.label} block`, `ابدأ بلوك ${step.label}`)}><Icon name="play" size={14} /><span class="num">{tr(`${AR(step.min)}m`, `${AR(step.min)} د`)}</span></button>;
  const left = timerLeft(t), pct = Math.max(0, Math.min(100, (1 - left / t.blockMs) * 100));
  return (
    <div class={'sb-timer' + (t.running ? '' : ' paused') + (left < 0 ? ' over' : '')}>
      <svg viewBox="0 0 36 36" class="ring" aria-hidden="true"><circle cx="18" cy="18" r="15.5" /><circle cx="18" cy="18" r="15.5" class="fg" style={{ strokeDashoffset: 97.4 * (1 - pct / 100) }} /></svg>
      <span class="clock num">{left < 0 ? '+' : ''}{mmss(Math.abs(left))}</span>
      <button class="sb-ico" onClick={toggleTimer} aria-label={t.running ? tr('Pause', 'إيقاف مؤقت') : tr('Resume', 'كمّل')}><Icon name={t.running ? 'pause' : 'play'} size={15} /></button>
      <button class="sb-ico focus-open" onClick={onFocus} aria-label={tr('Focus', 'تركيز')} title={tr('Focus mode', 'وضع التركيز')}><Icon name="target" size={15} /><span>{tr('Focus', 'تركيز')}</span></button>
      <button class="sb-ico" onClick={stopTimer} aria-label={tr('Stop block', 'إنهاء البلوك')}><Icon name="close" size={14} /></button>
    </div>
  );
}

function StudyBar({ day, list, step, state, current, onFocus }) {
  const ds = day && state.days[day.day];
  const index = day ? PLAN.days.findIndex(d => d.day === day.day) : -1;
  const prev = PLAN.days[index - 1], next = PLAN.days[index + 1];
  const date = day && sched(state).dates[day.day];
  const isCurrent = day && day.day === current?.day;
  const go = target => setUi({ viewDay: target.day, step: null });
  return (
    <header class="study-bar">
      <IconButton icon="back" label={tr('Back to Today', 'ارجع للرئيسية')} onClick={() => setUi({ screen: 'today' })} />
      {day && <nav class="day-nav" aria-label={tr('Navigate plan days', 'التنقل بين أيام الخطة')}>
        <IconButton icon="back" label={tr('Previous day', 'اليوم السابق')} tone="plain" disabled={!prev} onClick={() => prev && go(prev)} />
        <div class="sb-title">
          <small><Parts>{[index < 0 ? tr('Optional session', 'جلسة اختيارية') : tr(`Session ${AR(index + 1)} of ${AR(PLAN.days.length)}`, `جلسة ${AR(index + 1)} من ${AR(PLAN.days.length)}`), kindLabel(day.kind), date && fmtDate(date, { weekday: 'short', day: 'numeric', month: 'short' }), isCurrent && tr('Your current day', 'يومك الحالي')]}</Parts></small>
          <b><Bx t={day.title} /></b>
        </div>
        <IconButton icon="chevron" label={tr('Next day', 'اليوم التالي')} tone="plain" disabled={!next} onClick={() => next && go(next)} />
      </nav>}
      <span class="spacer" />
      {day && step && <TimerBox day={day} step={step} state={state} onFocus={onFocus} />}
      {list && <nav class="sb-steps" aria-label={tr('Today steps', 'خطوات اليوم')}>{list.map(st => {
        const [a, b] = stepProgress(day, ds, st), done = stepDone(day, ds, st);
        return <button key={st.id} class={'pill' + (st.id === step.id ? ' on' : '') + (done ? ' done' : '')} aria-current={st.id === step.id ? 'step' : 'false'} onClick={() => setUi({ step: st.id, viewDay: ui.viewDay })}>
          {done ? <Icon name="check" size={14} /> : <Icon name={st.icon} size={14} />}<span>{st.label}</span>{!done && b > 1 && <small class="num">{AR(a)}/{AR(b)}</small>}
        </button>;
      })}</nav>}
      {day && !isCurrent && current && <Button variant="tinted" size="sm" class="day-return" onClick={() => go(current)}>{tr('Back to your day', 'ارجع ليومك')}</Button>}
    </header>
  );
}

function ReadStep({ day, state, pageText, narrow }) {
  const s = state.days[day.day] || {};
  const pages = (day.readPages || []).flatMap(([a, b]) => Array.from({ length: b - a + 1 }, (_, i) => a + i));
  const [page, setPage] = useState(s.read?.page || 0);
  useEffect(() => setPage(state.days[day.day]?.read?.page || 0), [day.day]);
  const readDone = el => act(st => { const d = st.days[day.day] ||= { items: {}, read: {}, problems: {}, recall: {} }; d.read ||= {}; d.read.done = !d.read.done; touch(d); }, el);
  return (
    <div class="read">
      <Viewer pdf={PLAN.pdf} pages={pages} page={page} onPage={setPage} done={s.read?.done}
        onLastPage={readDone} onText={t => { pageText.current = t; }}
        onAddToNote={async line => { const { insertIntoNote } = await import('../editor/NoteEditor.jsx'); setUi({ panelOpen: true, floatOpen: true, panel: 'notes', sheet: 'half' }); insertIntoNote(`\n${line}\n`); }}
        onCrop={async blob => { const { insertImageIntoNote } = await import('../editor/NoteEditor.jsx'); setUi({ panelOpen: true, floatOpen: true, panel: 'notes', sheet: 'half' }); setTimeout(() => insertImageIntoNote(PLAN.id, day.day, blob), 250); }} />
    </div>
  );
}

const ytId = url => (url || '').match(/(?:youtu\.be\/|youtube\.com\/watch\?v=)([\w-]{11})/)?.[1];

function LessonStep({ day, state }) {
  const l = day.lesson, [video, setVideo] = useState(null);
  useEffect(() => setVideo(null), [day.day]);
  const stage = locStage(PLAN.curriculum.stages.find(s => s.id === day.stageId));
  const done = state.days[day.day]?.read?.done;
  const toggle = () => act(st => { const d = st.days[day.day] ||= { items: {}, read: {}, problems: {}, recall: {} }; d.read ||= {}; d.read.done = !d.read.done; touch(d); });
  const prereqs = l.prerequisites.map(id => PLAN.days.find(d => d.id === id) || PLAN.curriculum.stages.find(s => s.id === id)).filter(Boolean);
  const readings = l.resources.filter(r => !ytId(r.url));
  const videos = l.resources.filter(r => ytId(r.url));
  return <article class="lesson-content" key={day.day}>
    <Card class="lc-goal"><p class="eyebrow">{tr('Goal', 'الهدف')}</p><p class="lede">{l.goal}</p>
      {prereqs.length > 0 && <div class="lc-pre"><span class="faint">{tr('Before session:', 'قبل الجلسة:')}</span>{prereqs.map(d => <Button key={d.id} variant="tinted" size="sm" onClick={() => d.day ? setUi({ viewDay: d.day, step: 'learn' }) : setUi({ screen: 'plan', stage: d.id })}>{d.title}</Button>)}</div>}
    </Card>
    <h2>{tr('Learn', 'افهم')}</h2><Card><p>{l.learn}</p></Card>{l.widget && <WidgetHost id={l.widget} />}
    <h2>{tr('Session resources', 'مصادر الجلسة')}</h2><p class="faint">{tr('Times are estimates within learning time; if you need more, repeat the session. Watching alone does not prove mastery.', 'الأوقات تقديرية ضمن وقت الفهم؛ لو احتجت أكثر، كرر الجلسة. المشاهدة وحدها لا تثبت الإتقان.')}</p>
    {readings.map(r => <Card class="lesson-resource" key={r.url}><a href={r.url} target="_blank" rel="noopener noreferrer"><Bx t={r.title} /> ↗</a><p><Bx t={r.why} /> · {tr(`${AR(r.minutes)} min ref`, `${AR(r.minutes)} دقيقة مرجعية`)}</p></Card>)}
    {videos.length > 0 && <>
      <h3 class="lc-subhead">{tr('Companion video lectures', 'فيديوهات شرح مكمّلة')}</h3>
      {videos.map(r => {
        const v = ytId(r.url), open = video === v;
        return <Card class={'lesson-resource lesson-video' + (open ? ' is-open' : '')} key={r.url}>
          <div class="lr-head">
            <span class="badge lr-vbadge" dir="ltr">▶ {tr(`${AR(r.minutes)} min`, `${AR(r.minutes)} د`)}</span>
            <a href={r.url} target="_blank" rel="noopener noreferrer"><Bx t={r.title} /> ↗</a>
          </div>
          <p><Bx t={r.why} /></p>
          <Button variant={open ? 'filled' : 'tinted'} size="sm" onClick={() => setVideo(open ? null : v)}>{open ? tr('Hide video', 'إخفاء الفيديو') : tr('Watch inline', 'شغّل الفيديو هنا')}</Button>
          {open && <iframe title={r.title} src={'https://www.youtube-nocookie.com/embed/' + v + '?rel=0'} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />}
        </Card>;
      })}
    </>}
    <h2>{tr('Required application evidence', 'دليل التطبيق المطلوب')}</h2><Card><p>{l.evidence}</p></Card>
    <AiPromptCard day={day} stepId="learn" title={tr('AI Step 1 · Concept Check (Copy & Go)', 'خطوة AI 1 · اختبار الفهم (انسخ وروح للذكاء)')}
      tabs={[{ id: 'learn', label: tr('Micro-Quiz', 'مثال فخ'), rule: tr('Use AFTER reading the lesson — never to skip reading or summarize.', 'استخدمه بعد ما تقرأ الدرس — ممنوع تستخدمه عشان يلخّصلك بدل القراءة.'), prompt: learnPrompt(day, stage) }]} />
    <Button variant={done ? 'tinted' : 'filled'} size="lg" block aria-pressed={!!done} onClick={toggle}>{done ? tr('Unmark learned', 'إلغاء تسجيل الفهم') : tr('Marked learned, ready to apply', 'سجلت الفهم وجاهز أطبّق')}</Button>
    <p class="faint">{tr('This marks the step complete. The mastery gate is separate in the Plan.', 'ده تسجيل لإنجاز الخطوة. بوابة الإتقان مستقلة في الخطة.')}</p>
  </article>;
}

function DoneToday({ prev, next, state }) {
  const g = game(state), s = state.days[prev.day] || {};
  const solved = Object.values(s.problems || {}).filter(p => ['solo','hint'].includes(p.level) && p.accepted !== false).length;
  return (
    <div class="done-today">
      <span class="done-mark" aria-hidden="true"><Icon name="check" size={44} /></span>
      <p class="eyebrow">{tr(`Day ${AR(prev.sequence || prev.day)} complete`, `يوم ${AR(prev.sequence || prev.day)} خلص`)}</p>
      <h1>{tr('Done for today.', 'خلّصت النهارده.')}</h1>
      <div class="kpis">
        <div><b class="num">{mins(s.minutes || 0)}</b><span>{tr('Studying', 'مذاكرة')}</span></div>
        <div><b class="num">{AR(solved)}</b><span>{tr('Problems', 'مسائل')}</span></div>
      </div>
      <Card class="next-card"><p class="eyebrow">{tr('Tomorrow', 'بكره')} · {fmtDate(sched(state).dates[next.day])}</p><h2><Bx t={next.title} /></h2><p class="faint">{kindLabel(next.kind)}</p></Card>
      <p class="muted">{tr('What you studied needs sleep to consolidate. Jot two lines in Notes if anything is still on your mind.', 'اللي ذاكرته محتاج نوم عشان يثبت. اكتب سطرين في النوتس لو لسه في دماغك حاجة.')}</p>
      <div class="sc-actions">
        <Button size="lg" block onClick={() => setUi({ screen: 'today' })}>{tr('Back to Today', 'ارجع للرئيسية')}</Button>
        <Button variant="plain" block onClick={() => { if (confirm(tr('Are you sure? Start the next session now?', 'متأكد؟ تبدأ الجلسة التالية الآن؟'))) act(st => { st.settings.early = next.day; touch(st.settings); }); }}>{tr('Start tomorrow now', 'ابدأ بكره دلوقتي')}</Button>
      </div>
    </div>
  );
}

export function Study() {
  const state = useStore();
  const pageText = useRef('');
  const [blockEnd, setBlockEnd] = useState(null), [focus, setFocus] = useState(false);
  const [narrow, setNarrow] = useState(window.innerWidth < 1000);
  useEffect(() => { setBlockEndHandler(setBlockEnd); const r = () => setNarrow(window.innerWidth < 1000); window.addEventListener('resize', r); return () => { setBlockEndHandler(null); window.removeEventListener('resize', r); }; }, []);

  const cur = currentDay(PLAN, state);
  if (!cur && !ui.viewDay) return <div class="study"><StudyBar state={state} /><div class="done-today"><h1>{tr('Stage completed', 'خلّصت المرحلة')}</h1><p class="muted">{tr('Go back to Today to see your progress.', 'ارجع للرئيسية وشوف إنجازاتك.')}</p></div></div>;
  const prev = cur && PLAN.days[PLAN.days.indexOf(cur) - 1];
  const showDone = !ui.viewDay && prev && state.days[prev.day]?.doneAt === today() && sched(state).dates[cur.day] > today() && state.settings.early !== cur.day;
  if (showDone) return <div class="study"><StudyBar state={state} /><DoneToday prev={prev} next={cur} state={state} /></div>;

  const day = locDay((ui.viewDay && BY_NUM.get(ui.viewDay)) || cur);
  const ds = state.days[day.day];
  const list = steps(day, state.settings.blocks);
  const step = list.find(s => s.id === ui.step) || list.find(s => !stepDone(day, ds, s)) || list[list.length - 1];
  const isRead = step.id === 'read';
  return (
    <div class={'study' + (isRead ? ' reading' : '')}>
      <StudyBar day={day} list={list} step={step} state={state} current={cur} onFocus={() => setFocus(true)} />
      <div class={'study-body' + (ui.panelOpen ? ' with-panel' : '')} style={{ '--w': ui.panelW + 'px' }}>
        <section class="study-main" aria-label={isRead ? tr('Book reader', 'قارئ الكتاب') : tr('Session content', 'محتوى الجلسة')}>
          {isRead && <ReadStep key={day.day} day={day} state={state} pageText={pageText} narrow={narrow} />}
          {!isRead && <div class="col">
            <h1 class="col-title"><Bx t={day.title} /></h1>
            {step.id === 'learn' && <LessonStep key={day.day} day={day} state={state} />}
            {step.id === 'solve' && <><SolveStep day={day} />{day.optionalProblems?.length > 0 && <details class="source-rationale"><summary>{tr('Deferred & optional problems from previous edition', 'مسائل مؤجلة واختيارية من النسخة السابقة')}</summary><p><Bx t={tr('Start with the core problems above. These are for expansion once you understand the pattern and required data structures; not required to finish the C++ session.', 'ابدأ بالمسائل الأساسية أعلاه. المسائل دي للتوسع بعد فهم النمط وهياكل البيانات المطلوبة؛ مش شرط لإتمام جلسة C++.')} /></p>{day.optionalProblems.map(([src,id,name,why]) => <p><a href={pUrl(src,id)} target="_blank" rel="noopener noreferrer"><Bx t={String(name || id)} /> ↗</a><small> · {why}</small></p>)}</details>}</>}
            {step.id === 'recall' && <RecallStep day={day} />}
            {step.id === 'build' && <div class="build"><p class="lede">{(day.focus || []).join(' — ')}</p>{(day.project || []).map((t, i) => <Check key={i} day={day} id={'pj' + i}><Bx t={t} /></Check>)}<AiPromptCard day={day} stepId="build" title={tr('AI Step · Architecture & Code Red-Team', 'خطوة AI · نقد المشروع (Red-Team)')} tabs={[{ id: 'redteam', label: tr('Red-Team', 'نقد التصميم'), rule: tr('Use after writing your own implementation/design — paste it to uncover edge cases & flaws.', 'استخدمه بعد ما تبني حلك بنفسك — الزق الكود/التصميم عشان الذكاء يطلعلك الثغرات.'), prompt: redTeamPrompt(day, locStage(PLAN.curriculum.stages.find(s => s.id === day.stageId))) }]} /></div>}
            {step.id === 'video' && <div class="video-step"><Card><p class="eyebrow">{tr('Weekly video topic', 'موضوع فيديو الأسبوع')}</p><h2><Bx t={day.video} /></h2><p class="faint"><Bx t={tr('Format: 30s problem → diagram explanation → live code → 3-point summary. Spend at most 1.5 hours.', 'الشكل: 30 ثانية المشكلة ← الشرح بالرسم ← live code ← ملخص في 3 نقط. متصرفش أكتر من ساعة ونص.')} /></p><Button variant="tinted" onClick={() => setUi({ panelOpen: true, floatOpen: true, panel: 'ai', sheet: 'half' })}><Icon name="mentor" size={16} /><Bx t={tr('Draft an outline with the mentor', 'اعمل outline مع المرشد')} /></Button></Card><Check day={day} id="video">{tr('Recorded the weekly video', 'سجّلت فيديو الأسبوع')}</Check></div>}
            <div class="step-foot">{list[list.indexOf(step) + 1] && <Button variant="tinted" onClick={() => setUi({ step: list[list.indexOf(step) + 1].id, viewDay: ui.viewDay })}>{tr('Next step', 'الخطوة الجاية')}</Button>}</div>
          </div>}
        </section>
        <SidePanel key={day.day} day={day} pageText={pageText} floating={!isRead || narrow} showFocus={isRead} narrow={narrow} />
      </div>
      {focus && <Focus day={day} step={step} state={state} onClose={() => setFocus(false)} />}
      {blockEnd && <BlockEnd info={blockEnd} onClose={() => setBlockEnd(null)} />}
    </div>
  );
}
