// Study workspace: unified 44px bar, editorial lesson/PDF/problems pane, inline Code Studio split (Cmd+J), and docked Inspector (Cmd+I).
import { useEffect, useRef, useState } from 'preact/hooks';
import { useStore, ui, setUi, touch } from '../sync/store.js';
import { PLAN, BY_NUM, act, game, sched } from '../lib/game.js';
import { steps, stepDone, currentDay, dayProblems } from '../game/plan.js';
import { today } from '../game/dates.js';
import { AR, Bx, Icon, mmss, mins, fmtDate } from '../lib/ui.jsx';
import { tr } from '../lib/i18n.js';
import { locDay } from '../data/i18n/localize.js';
import { Button, Card, Parts } from '../ui/components.jsx';
import { lazyView } from '../ui/lazy.jsx';
const Viewer = lazyView(() => import('../study/Viewer.jsx').then(m => m.Viewer), 'doc');
const CodeProblem = lazyView(() => import('./Code.jsx').then(m => m.ProblemMode), 'panel');
import { WidgetHost } from '../lab/widgets/WidgetHost.jsx';
import { SidePanel } from '../study/SidePanel.jsx';
import { SolveStep, Check, pUrl } from '../study/Problems.jsx';
import { RecallStep } from '../study/Recall.jsx';
import { Focus } from '../study/Focus.jsx';
import { ArticleReader, StudyBrief } from '../study/ArticleReader.jsx';
import { resolveLocalResource, formatRanges, ytId } from '../data/books.js';
import { startTimer, toggleTimer, stopTimer, extendTimer, timerActive, timerLeft, setBlockEndHandler } from '../study/timer.js';

let _booksPromise = null;
function useAvailableBooks() {
  const [books, setBooks] = useState(null);
  useEffect(() => {
    if (!_booksPromise) {
      _booksPromise = fetch('/api/books')
        .then(r => (r.ok ? r.json() : { books: [] }))
        .then(j => new Set(j.books || []))
        .catch(() => null);
    }
    let alive = true;
    _booksPromise.then(set => { if (alive && set) setBooks(set); });
    return () => { alive = false; };
  }, []);
  return books;
}

const resBadge = r => {
  if (!r) return '';
  if (r.mode === 'pdf') return r.ranges?.length ? `PDF · pp. ${formatRanges(r.ranges)}` : 'PDF';
  if (r.mode === 'video') return tr('Video', 'فيديو');
  if (r.mode === 'brief') return tr('Study Brief', 'دليل مذاكرة');
  if (r.mode === 'external') return r.badge || tr('External', 'خارجي');
  return tr('In-App Reader', 'قارئ مدمج');
};

const shortLabel = (title, max = 28) => {
  const t = String(title || '').replace(/^Alex Xu,\s*System Design Interview\s*/i, 'Alex Xu ').trim();
  return t.length > max ? t.slice(0, max - 1) + '…' : t;
};

const kindLabel = k => ({
  study: tr('Study', 'مذاكرة'),
  practice: tr('Problem Day', 'يوم مسائل'),
  review: tr('Weekly Review', 'مراجعة أسبوعية'),
  project: tr('Project Day', 'يوم المشروع'),
  lesson: tr('Apply Session', 'جلسة تطبيق'),
  buffer: tr('Buffer & Review', 'مراجعة وتعويض'),
}[k]);

function BlockEnd({ info, onClose }) {
  const { day, step, next } = info;
  return (
    <div class="overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <Card class="celebrate sheet-card" role="dialog" aria-modal="true" aria-label={tr(`${step.label} time is up`, `خلص وقت ${step.label}`)}>
        <span class="glyph" aria-hidden="true"><Icon name="clock" size={28} /></span>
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
  if (!mine) {
    return (
      <button type="button" class="sb-timer idle" onClick={() => startTimer(day.day, step.id)} title={tr(`Start ${step.label} timer`, `ابدأ مؤقت ${step.label}`)} aria-label={tr(`Start ${step.label} block`, `ابدأ بلوك ${step.label}`)}>
        <Icon name="play" size={12} />
        <span class="num" dir="ltr">{mmss(step.min * 60000)}</span>
      </button>
    );
  }
  const left = timerLeft(t);
  return (
    <div class={'sb-timer' + (t.running ? '' : ' paused') + (left < 0 ? ' over' : '')}>
      <button type="button" class="sb-ico" onClick={toggleTimer} aria-label={t.running ? tr('Pause', 'إيقاف مؤقت') : tr('Resume', 'كمّل')}><Icon name={t.running ? 'pause' : 'play'} size={13} /></button>
      <span class="clock num">{left < 0 ? '+' : ''}{mmss(Math.abs(left))}</span>
      <button type="button" class="sb-ico" onClick={onFocus} aria-label={tr('Focus', 'تركيز')} title={tr('Focus timer modal', 'وضع التركيز')}><Icon name="target" size={13} /></button>
      <button type="button" class="sb-ico" onClick={stopTimer} aria-label={tr('Stop block', 'إنهاء البلوك')}><Icon name="close" size={12} /></button>
    </div>
  );
}

function StudyBar({ day, list, step, state, current, onFocus, onToggleSidebar, codeSplit, onToggleCode, canCodeSplit, inspectorOpen, onToggleInspector }) {
  const isCareer = day?.track === 'career';
  const track = isCareer ? (PLAN.careerDays || []) : PLAN.days;
  const index = day ? track.findIndex(d => d.day === day.day) : -1;
  const prev = index > 0 ? track[index - 1] : null;
  const next = index >= 0 ? track[index + 1] : null;
  const isCurrent = day && day.day === current?.day;
  const go = target => setUi({ viewDay: target.day, step: null });
  const prefix = isCareer
    ? tr(`Career ${AR(index + 1)} of ${AR(track.length)}:`, `المسار المهني ${AR(index + 1)}/${AR(track.length)}:`)
    : index < 0
      ? tr('Optional:', 'اختياري:')
      : day?.isBuffer
        ? tr(`Buffer #${AR(day.bufferIndex)}:`, `مراجعة #${AR(day.bufferIndex)}:`)
        : tr(`Session ${AR(index + 1)} of ${AR(track.length)}:`, `جلسة ${AR(index + 1)} من ${AR(track.length)}:`);

  return (
    <header class="study-bar" data-testid="study-toolbar">
      <div class="sb-left">
        {onToggleSidebar && (
          <button type="button" class="sb-nav-ico" onClick={onToggleSidebar} title={tr('Toggle Sidebar (⌘B)', 'إخفاء/إظهار القائمة (⌘B)')} aria-label={tr('Toggle Sidebar', 'إخفاء أو إظهار القائمة')}>
            <Icon name="panel" size={16} />
          </button>
        )}
        {day && (
          <nav class="day-nav" aria-label={tr('Navigate plan days', 'التنقل بين أيام الخطة')}>
            <button type="button" class="sb-nav-ico" disabled={!prev} onClick={() => prev && go(prev)} aria-label={tr('Previous day', 'اليوم السابق')}><Icon name="back" size={15} /></button>
            <span class="sb-session-txt" title={day.title}>
              <span class="sb-session-pre">{prefix}</span>{' '}
              <b><Bx t={day.title} /></b>
            </span>
            <button type="button" class="sb-nav-ico" disabled={!next} onClick={() => next && go(next)} aria-label={tr('Next day', 'اليوم التالي')}><Icon name="chevron" size={15} /></button>
          </nav>
        )}
        {day && !isCurrent && current && (
          <Button variant="plain" size="sm" class="day-return" onClick={() => go(current)}>{tr('Jump to Current', 'رجوع لليوم')}</Button>
        )}
      </div>

      {list && (
        <nav class="sb-steps" aria-label={tr('Today steps', 'خطوات اليوم')}>
          {list.map((st, i) => {
            const ds = day && state.days[day.day];
            const done = stepDone(day, ds, st);
            return (
              <button key={st.id} type="button" class={'pill' + (st.id === step.id ? ' on' : '') + (done ? ' done' : '')} aria-current={st.id === step.id ? 'step' : 'false'} onClick={() => setUi({ step: st.id, viewDay: ui.viewDay })}>
                {done && <Icon name="check" size={13} />}
                <span>{AR(i + 1)}. {st.label}</span>
              </button>
            );
          })}
        </nav>
      )}

      <div class="sb-right">
        {day && step && <TimerBox day={day} step={step} state={state} onFocus={onFocus} />}
        {canCodeSplit && (
          <button type="button" class={'sb-tool-btn' + (codeSplit ? ' on' : '')} onClick={onToggleCode} title={tr('Toggle Inline Code Split (⌘J)', 'محرر الكود المدمج (⌘J)')}>
            <Icon name="solve" size={14} />
            <span>{tr('Code Split', 'محرر الكود')}</span>
          </button>
        )}
        <button type="button" class={'sb-tool-btn' + (inspectorOpen ? ' on' : '')} onClick={onToggleInspector} title={tr('Toggle Inspector (⌘I)', 'المراقب الجانبي (⌘I)')}>
          <Icon name="sliders" size={14} />
          <span>{tr('Inspector', 'المراقب')}</span>
        </button>
      </div>
    </header>
  );
}

function ReadStep({ day, state, pageText }) {
  const s = state.days[day.day] || {};
  const pages = (day.readPages || []).flatMap(([a, b]) => Array.from({ length: b - a + 1 }, (_, i) => a + i));
  const [page, setPage] = useState(s.read?.page || 0);
  useEffect(() => setPage(state.days[day.day]?.read?.page || 0), [day.day]);
  const readDone = el => act(st => { const d = st.days[day.day] ||= { items: {}, read: {}, problems: {}, recall: {} }; d.read ||= {}; d.read.done = !d.read.done; touch(d); }, el);
  return (
    <div class="read">
      <Viewer pdf={PLAN.pdf} pages={pages} page={page} onPage={setPage} done={s.read?.done}
        onLastPage={readDone} onText={t => { pageText.current = t; }}
        onAddToNote={async line => { const { insertIntoNote } = await import('../editor/NoteEditor.jsx'); setUi({ panelOpen: true, panel: 'notes' }); insertIntoNote(`\n${line}\n`); }}
        onCrop={async blob => { const { insertImageIntoNote } = await import('../editor/NoteEditor.jsx'); setUi({ panelOpen: true, panel: 'notes' }); setTimeout(() => insertImageIntoNote(PLAN.id, day.day, blob), 250); }} />
    </div>
  );
}

const pickPrimaryResource = items =>
  items.find(r => r.mode === 'pdf')
  || items.find(r => r.mode === 'article')
  || items.find(r => r.mode === 'video')
  || null;

function ResourceStrip({ items, activeRes, onSelect, done, onToggleDone }) {
  if (!items.length) return null;
  return (
    <nav class="res-strip" aria-label={tr('Session resources', 'مصادر الجلسة')}>
      <button type="button" class={'res-chip' + (!activeRes ? ' on' : '')} onClick={() => onSelect(null)}>
        {tr('Overview', 'ملخص الجلسة')}
      </button>
      {items.map((item, i) => {
        if (item.mode === 'external') {
          return (
            <a key={item.url || i} class="res-chip ext" href={item.url} target="_blank" rel="noopener noreferrer">
              <Bx t={shortLabel(item.title)} /> ↗
            </a>
          );
        }
        const isActive = Boolean(activeRes && activeRes._idx === i);
        return (
          <button
            key={item.url || item.pdf || i}
            type="button"
            class={'res-chip' + (isActive ? ' on' : '')}
            onClick={() => onSelect({ ...item, _idx: i })}
            title={item.title}
          >
            <Bx t={shortLabel(item.title)} />
            {item.mode === 'pdf' && <span class="res-chip-tag">PDF</span>}
          </button>
        );
      })}
      {onToggleDone && (
        <button
          type="button"
          class={'res-chip res-done-btn' + (done ? ' is-done' : '')}
          aria-pressed={Boolean(done)}
          onClick={onToggleDone}
        >
          {done ? tr('Learned ✓', 'تم الفهم ✓') : tr('Mark Learned', 'سجّلت الفهم')}
        </button>
      )}
    </nav>
  );
}

function LessonStep({ day, state, resolvedItems, onOpenResource }) {
  const l = day.lesson, [video, setVideo] = useState(null);
  useEffect(() => setVideo(null), [day.day]);
  const done = state.days[day.day]?.read?.done;
  const toggle = () => act(st => { const d = st.days[day.day] ||= { items: {}, read: {}, problems: {}, recall: {} }; d.read ||= {}; d.read.done = !d.read.done; touch(d); });
  const prereqs = (l.prerequisites || []).map(id => PLAN.days.find(d => d.id === id) || PLAN.curriculum.stages.find(s => s.id === id)).filter(Boolean);
  const readings = resolvedItems.filter(r => r.mode !== 'video');
  const videos = resolvedItems.filter(r => r.mode === 'video');
  const isSoftPrereq = p => Boolean(p.optional) || (p.day && day.sequence && p.sequence && p.sequence > day.sequence);
  const blocking = prereqs.filter(p => !isSoftPrereq(p));
  const soft = prereqs.filter(isSoftPrereq);

  return (
    <article class="lesson-content" key={day.day}>
      <p class="eyebrow">{tr('Goal', 'الهدف')}</p>
      <p class="lesson-goal"><Bx t={l.goal} /></p>
      {blocking.length > 0 && <div class="lc-pre"><span class="faint">{tr('Before session:', 'قبل الجلسة:')}</span>{blocking.map(d => <Button key={d.id} variant="tinted" size="sm" onClick={() => d.day ? setUi({ viewDay: d.day, step: 'learn' }) : setUi({ screen: 'plan', stage: d.id })}>{d.title}</Button>)}</div>}
      {soft.length > 0 && <div class="lc-pre"><span class="faint">{tr('Related (not a blocker):', 'مرتبط (لا يعطلك):')}</span>{soft.map(d => <Button key={d.id} variant="plain" size="sm" onClick={() => d.day ? setUi({ viewDay: d.day, step: 'learn' }) : setUi({ screen: 'plan', stage: d.id })}>{d.title}</Button>)}</div>}

      <div class="lesson-sep" />
      <h2>{tr('Core Concepts', 'المفاهيم الأساسية')}</h2>
      <p><Bx t={l.learn} /></p>
      {l.widget && <WidgetHost id={l.widget} />}

      {(readings.length > 0 || videos.length > 0) && <>
        <div class="lesson-sep" />
        <h2>{tr('Session Resources', 'مصادر الجلسة')}</h2>
        <div class="lr-list">
          {readings.map(r => (
            <div class="lesson-resource" key={`${r._idx}-${r.url || r.pdf}`}>
              <div class="lr-head">
                <span class={'lr-badge mode-' + r.mode}>{resBadge(r)}</span>
                {r.mode === 'external' ? (
                  <a href={r.url} target="_blank" rel="noopener noreferrer"><Bx t={r.title} /> ↗</a>
                ) : (
                  <button type="button" class="lr-open-btn" onClick={() => onOpenResource(r)}>
                    <Bx t={r.title} />
                  </button>
                )}
                <span class="spacer" />
                {r.mode !== 'external' && (
                  <Button variant="tinted" size="sm" onClick={() => onOpenResource(r)}>
                    {r.mode === 'pdf' ? tr('Open PDF', 'افتح PDF') : r.mode === 'brief' ? tr('Open Brief', 'افتح الدليل') : tr('Read inside', 'اقرأ هنا')}
                  </Button>
                )}
              </div>
              <p><Bx t={r.why} /> · {tr(`${AR(r.minutes)} min`, `${AR(r.minutes)} د`)}</p>
            </div>
          ))}
          {videos.map(r => {
            const v = r.videoId || ytId(r.url), open = video === v;
            return (
              <div class={'lesson-resource lesson-video' + (open ? ' is-open' : '')} key={`${r._idx}-${r.url}`}>
                <div class="lr-head">
                  <span class="lr-vbadge num" dir="ltr">▶ {AR(r.minutes)}m</span>
                  <button type="button" class="lr-open-btn" onClick={() => setVideo(open ? null : v)}>
                    <Bx t={r.title} />
                  </button>
                  <span class="spacer" />
                  <Button variant={open ? 'filled' : 'tinted'} size="sm" onClick={() => setVideo(open ? null : v)}>{open ? tr('Hide', 'إخفاء') : tr('Watch inline', 'تشغيل هنا')}</Button>
                  <a class="btn sm ghost" href={r.url} target="_blank" rel="noopener noreferrer" title={tr('Open on YouTube', 'فتح على يوتيوب')}>↗</a>
                </div>
                <p><Bx t={r.why} /></p>
                {open && <iframe title={r.title} src={'https://www.youtube-nocookie.com/embed/' + v + '?rel=0'} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />}
              </div>
            );
          })}
        </div>
      </>}

      <div class="lesson-sep" />
      <h2>{tr('Required Application Evidence', 'دليل التطبيق المطلوب')}</h2>
      <p><Bx t={l.evidence} /></p>

      <div class="lesson-actions">
        <Button variant={done ? 'tinted' : 'filled'} size="lg" aria-pressed={!!done} onClick={toggle}>
          {done ? tr('Learned ✓ (Unmark)', 'تم الفهم ✓ (إلغاء)') : tr('Mark Learned & Continue →', 'سجّلت الفهم والخطوة الجاية →')}
        </Button>
        <Button variant="tinted" size="lg" icon="mentor" onClick={() => setUi({ panelOpen: true, panel: 'coach' })}>
          {tr('AI Concept Check', 'اختبار الفهم بالـ AI')}
        </Button>
      </div>
    </article>
  );
}

function DoneToday({ prev, next, state }) {
  const s = state.days[prev.day] || {};
  const solved = Object.values(s.problems || {}).filter(p => ['solo', 'hint'].includes(p.level) && p.accepted !== false).length;
  return (
    <div class="done-today">
      <span class="done-mark" aria-hidden="true"><Icon name="check" size={38} /></span>
      <p class="eyebrow">{tr(`Day ${AR(prev.sequence || prev.day)} complete`, `يوم ${AR(prev.sequence || prev.day)} خلص`)}</p>
      <h1 class="serif-title">{tr('Done for today.', 'خلّصت النهارده.')}</h1>
      <div class="kpis">
        <div><b class="num">{mins(s.minutes || 0)}</b><span>{tr('Studying', 'مذاكرة')}</span></div>
        <div><b class="num">{AR(solved)}</b><span>{tr('Problems', 'مسائل')}</span></div>
      </div>
      <Card class="next-card"><p class="eyebrow">{tr('Next Session', 'الجلسة القادمة')} · {fmtDate(sched(state).dates[next.day])}</p><h2><Bx t={next.title} /></h2><p class="faint">{kindLabel(next.kind)}</p></Card>
      <div class="sc-actions">
        <Button size="lg" block onClick={() => setUi({ screen: 'today' })}>{tr('Back to Today', 'ارجع لليوم')}</Button>
        <Button variant="plain" block onClick={() => { if (confirm(tr('Start the next session now?', 'تبدأ الجلسة التالية الآن؟'))) act(st => { st.settings.early = next.day; touch(st.settings); }); }}>{tr('Start tomorrow now', 'ابدأ بكره دلوقتي')}</Button>
      </div>
    </div>
  );
}

export function Study({ onToggleSidebar }) {
  const state = useStore();
  const pageText = useRef('');
  const [blockEnd, setBlockEnd] = useState(null), [focus, setFocus] = useState(false);
  const [codeSplit, setCodeSplit] = useState(false);
  const [activeProbKey, setActiveProbKey] = useState(null);
  const [activeRes, setActiveRes] = useState(null);
  const [resPage, setResPage] = useState(0);
  const [ostepPdf, setOstepPdf] = useState(null);
  const autoOpenedDay = useRef(null);
  const availableBooks = useAvailableBooks();

  const cur = currentDay(PLAN, state);
  const day = cur || ui.viewDay ? locDay((ui.viewDay && BY_NUM.get(ui.viewDay)) || cur) : null;
  const ds = day ? state.days[day.day] : null;
  const list = day ? steps(day, state.settings.blocks) : [];
  const step = day ? (list.find(s => s.id === ui.step) || list.find(s => !stepDone(day, ds, s)) || list[list.length - 1]) : null;
  const probs = day ? dayProblems(day) : [];
  const activeProb = probs.find(p => p.key === activeProbKey) || probs.find(p => p.src === 'lc') || probs[0] || null;
  const canCodeSplit = Boolean(activeProb && activeProb.src === 'lc');

  useEffect(() => {
    setBlockEndHandler(setBlockEnd);
    return () => setBlockEndHandler(null);
  }, []);

  useEffect(() => {
    setActiveProbKey(probs[0]?.key || null);
    if (!probs.some(p => p.src === 'lc')) setCodeSplit(false);
    autoOpenedDay.current = null;
    setActiveRes(null);
    setResPage(0);
    setOstepPdf(null);
  }, [day?.day]);

  const resolvedResources = (day?.lesson?.resources || []).map((r, i) => ({
    ...resolveLocalResource(r, availableBooks),
    _idx: i,
  }));

  const openInPane = r => {
    setActiveRes(r);
    setResPage(0);
    setOstepPdf(r?.ostepChapters?.[0]?.pdf || null);
  };

  useEffect(() => {
    if (!day || step?.id !== 'learn') return;
    if (autoOpenedDay.current === day.day) return;
    autoOpenedDay.current = day.day;
    const primary = pickPrimaryResource(resolvedResources);
    if (primary) openInPane(primary);
  }, [day?.day, step?.id]);

  const toggleLessonDone = () => act(st => {
    const d = st.days[day.day] ||= { items: {}, read: {}, problems: {}, recall: {} };
    d.read ||= {};
    d.read.done = !d.read.done;
    touch(d);
  });

  const addLineToNotes = async line => {
    const { insertIntoNote } = await import('../editor/NoteEditor.jsx');
    setUi({ panelOpen: true, panel: 'notes' });
    insertIntoNote(`\n${line}\n`);
  };

  const cropToNotes = async blob => {
    const { insertImageIntoNote } = await import('../editor/NoteEditor.jsx');
    setUi({ panelOpen: true, panel: 'notes' });
    setTimeout(() => insertImageIntoNote(PLAN.id, day.day, blob), 250);
  };

  useEffect(() => {
    const onKey = e => {
      const mod = e.metaKey || e.ctrlKey;
      if (!mod) return;
      const k = e.key.toLowerCase();
      if (k === 'j' && canCodeSplit) { e.preventDefault(); setCodeSplit(x => !x); }
      else if (k === 'i') { e.preventDefault(); setUi({ panelOpen: !ui.panelOpen }); }
      else if (e.shiftKey && k === 'f') {
        e.preventDefault();
        const openAny = ui.panelOpen;
        setUi({ panelOpen: !openAny });
        onToggleSidebar?.();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [canCodeSplit, onToggleSidebar]);

  if (!cur && !ui.viewDay) {
    return (
      <div class="study">
        <StudyBar state={state} onToggleSidebar={onToggleSidebar} inspectorOpen={Boolean(ui.panelOpen)} onToggleInspector={() => setUi({ panelOpen: !ui.panelOpen })} />
        <div class="done-today"><h1 class="serif-title">{tr('Stage completed', 'خلّصت المرحلة')}</h1><p class="muted">{tr('Go back to Today to see your progress.', 'ارجع لليوم وشوف إنجازاتك.')}</p></div>
      </div>
    );
  }

  const prev = cur && PLAN.days[PLAN.days.indexOf(cur) - 1];
  const showDone = !ui.viewDay && prev && state.days[prev.day]?.doneAt === today() && sched(state).dates[cur.day] > today() && state.settings.early !== cur.day;
  if (showDone) {
    return (
      <div class="study">
        <StudyBar state={state} onToggleSidebar={onToggleSidebar} inspectorOpen={Boolean(ui.panelOpen)} onToggleInspector={() => setUi({ panelOpen: !ui.panelOpen })} />
        <DoneToday prev={prev} next={cur} state={state} />
      </div>
    );
  }

  const isRead = step.id === 'read';
  const isLessonRes = step.id === 'learn' && Boolean(activeRes);
  const inPanePdf = isLessonRes && activeRes.mode === 'pdf';
  const inPaneArticle = isLessonRes && activeRes.mode === 'article';
  const inPaneBrief = isLessonRes && activeRes.mode === 'brief';
  const inPaneVideo = isLessonRes && activeRes.mode === 'video';
  const showCodeSplit = codeSplit && canCodeSplit && !isRead && !isLessonRes;
  const activePdfPath = inPanePdf ? (ostepPdf || activeRes.pdf) : null;

  return (
    <div class={'study' + (isRead || inPanePdf ? ' reading' : '') + (isLessonRes ? ' in-pane-res' : '') + (showCodeSplit ? ' with-code-split' : '')}>
      <StudyBar
        day={day}
        list={list}
        step={step}
        state={state}
        current={cur}
        onFocus={() => setFocus(true)}
        onToggleSidebar={onToggleSidebar}
        codeSplit={showCodeSplit}
        canCodeSplit={canCodeSplit && !isRead && !isLessonRes}
        onToggleCode={() => setCodeSplit(x => !x)}
        inspectorOpen={Boolean(ui.panelOpen)}
        onToggleInspector={() => setUi({ panelOpen: !ui.panelOpen })}
      />
      <div class="study-body">
        <section class="study-main" aria-label={isRead || inPanePdf ? tr('Book reader', 'قارئ الكتاب') : tr('Session content', 'محتوى الجلسة')}>
          {isRead && <ReadStep key={day.day} day={day} state={state} pageText={pageText} />}
          {!isRead && isLessonRes && (
            <div class="in-pane-wrap">
              <ResourceStrip
                items={resolvedResources}
                activeRes={activeRes}
                onSelect={r => (r ? openInPane(r) : setActiveRes(null))}
                done={Boolean(state.days[day.day]?.read?.done)}
                onToggleDone={toggleLessonDone}
              />
              {inPanePdf && activeRes.ostepChapters?.length > 1 && (
                <div class="ostep-chs">
                  {activeRes.ostepChapters.map(ch => (
                    <button key={ch.pdf} type="button" class={'res-chip' + (activePdfPath === ch.pdf ? ' on' : '')} onClick={() => { setOstepPdf(ch.pdf); setResPage(0); }}>
                      Ch {ch.ch}
                    </button>
                  ))}
                </div>
              )}
              {inPanePdf && (
                <div class="read">
                  <Viewer
                    key={activePdfPath}
                    pdf={activePdfPath}
                    pages={activeRes.pages}
                    page={resPage}
                    onPage={setResPage}
                    done={Boolean(state.days[day.day]?.read?.done)}
                    onLastPage={() => act(st => { const d = st.days[day.day] ||= { items: {}, read: {}, problems: {}, recall: {} }; d.read ||= {}; d.read.done = true; touch(d); })}
                    onText={t => { pageText.current = t; }}
                    onAddToNote={addLineToNotes}
                    onCrop={cropToNotes}
                  />
                </div>
              )}
              {inPaneArticle && (
                <ArticleReader
                  key={activeRes.url}
                  url={activeRes.url}
                  title={activeRes.title}
                  onBack={() => setActiveRes(null)}
                  onAddToNote={addLineToNotes}
                  onAskMentor={() => setUi({ panelOpen: true, panel: 'mentor' })}
                />
              )}
              {inPaneBrief && (
                <StudyBrief
                  title={activeRes.title}
                  url={activeRes.url}
                  day={day}
                  onBack={() => setActiveRes(null)}
                  onAskMentor={() => setUi({ panelOpen: true, panel: 'mentor' })}
                />
              )}
              {inPaneVideo && (
                <div class="ar-wrap">
                  <div class="ar-bar">
                    <Button variant="plain" size="sm" onClick={() => setActiveRes(null)}>← {tr('Overview', 'ملخص الجلسة')}</Button>
                    <span class="ar-title"><Bx t={activeRes.title} /></span>
                    <span class="spacer" />
                    <a class="btn sm ghost" href={activeRes.url} target="_blank" rel="noopener noreferrer">YouTube ↗</a>
                  </div>
                  <div class="ar-scroll">
                    <div class="in-pane-video">
                      <iframe
                        title={activeRes.title}
                        src={'https://www.youtube-nocookie.com/embed/' + activeRes.videoId + '?rel=0'}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
          {!isRead && !isLessonRes && (
            <div class="col">
              <header class="study-doc-head">
                <p class="eyebrow"><Parts>{[kindLabel(day.kind), day.targetDate ? fmtDate(day.targetDate, { weekday: 'short', day: 'numeric', month: 'short' }) : sched(state).dates[day.day] && fmtDate(sched(state).dates[day.day], { weekday: 'short', day: 'numeric', month: 'short' })]}</Parts></p>
                <h1 class="col-title serif-title"><Bx t={day.title} /></h1>
              </header>

              {step.id === 'learn' && <LessonStep key={day.day} day={day} state={state} resolvedItems={resolvedResources} onOpenResource={openInPane} />}

              {step.id === 'solve' && (
                <>
                  <SolveStep
                    day={day}
                    activeProbKey={activeProb?.key}
                    onSelectProb={p => setActiveProbKey(p.key)}
                    onOpenCode={p => { setActiveProbKey(p.key); setCodeSplit(true); }}
                  />
                  {day.optionalProblems?.length > 0 && (
                    <details class="source-rationale" data-testid="optional-problems">
                      <summary>{tr('Optional practice — open when needed', 'مسائل اختيارية — افتحها عند الحاجة')}</summary>
                      <p><Bx t={tr('Open these extra problems when you want more practice on this pattern.', 'افتح المسائل الإضافية دي وقت ما تحتاج تدريب زيادة على نفس النمط.')} /></p>
                      {day.optionalProblems.map(([src, id, name, why]) => (
                        <p key={`${src}:${id}`}><a href={pUrl(src, id)} target="_blank" rel="noopener noreferrer"><Bx t={String(name || id)} /> ↗</a><small> · {why}</small></p>
                      ))}
                    </details>
                  )}
                </>
              )}

              {step.id === 'recall' && <RecallStep day={day} />}

              {step.id === 'build' && (
                <div class="build">
                  <p class="lede">{(day.focus || []).join(' — ')}</p>
                  {(day.project || []).map((t, i) => <Check key={i} day={day} id={'pj' + i}><Bx t={t} /></Check>)}
                  <Button variant="tinted" size="sm" icon="mentor" onClick={() => setUi({ panelOpen: true, panel: 'coach' })}>
                    {tr('Open Architecture Red-Team in AI Coach →', 'افتح نقد المشروع في مدرب الـ AI ←')}
                  </Button>
                </div>
              )}

              {step.id === 'video' && (
                <div class="video-step">
                  <Card><p class="eyebrow">{tr('Weekly video topic', 'موضوع فيديو الأسبوع')}</p><h2><Bx t={day.video} /></h2></Card>
                  <Check day={day} id="video">{tr('Recorded the weekly video', 'سجّلت فيديو الأسبوع')}</Check>
                </div>
              )}

              <div class="step-foot">
                {list[list.indexOf(step) + 1] && (
                  <Button variant="tinted" onClick={() => setUi({ step: list[list.indexOf(step) + 1].id, viewDay: ui.viewDay })}>
                    {tr(`Next: ${list[list.indexOf(step) + 1].label} →`, `التالي: ${list[list.indexOf(step) + 1].label} ←`)}
                  </Button>
                )}
              </div>
            </div>
          )}
        </section>

        {showCodeSplit && (
          <section class="study-code-split" data-testid="study-code-split" aria-label={tr('Inline Code Editor', 'محرر الكود المدمج')}>
            <CodeProblem key={activeProb.id} slug={activeProb.id} embedded onClose={() => setCodeSplit(false)} />
          </section>
        )}

        <SidePanel key={day.day} day={day} stepId={step.id} activeProbKey={activeProb?.key} pageText={pageText} showFocus={isRead} />
      </div>
      {focus && <Focus day={day} step={step} state={state} onClose={() => setFocus(false)} />}
      {blockEnd && <BlockEnd info={blockEnd} onClose={() => setBlockEnd(null)} />}
    </div>
  );
}
