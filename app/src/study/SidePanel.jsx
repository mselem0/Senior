// Docked Resizable Right Inspector inside Study: Notes | AI Coach | Mentor.
import { useRef, useState } from 'preact/hooks';
import { ui, setUi, useStore, update } from '../sync/store.js';
import { Icon, Bx, AR } from '../lib/ui.jsx';
import { tr } from '../lib/i18n.js';
import { dayTemplate, legacyTemplate } from '../editor/template.js';
import { baseContext } from '../ai/api.js';
import { PLAN, act } from '../lib/game.js';
import { touch } from '../sync/store.js';
import { toggleFocusItem } from '../game/views.js';
import { dayProblems } from '../game/plan.js';
import { lazyView } from '../ui/lazy.jsx';
const NoteEditor = lazyView(() => import('../editor/NoteEditor.jsx').then(m => m.NoteEditor), 'panel');
const Chat = lazyView(() => import('../ai/Chat.jsx').then(m => m.Chat), 'panel');
import { AiPromptCard } from './AiPromptCard.jsx';
import { learnPrompt, hintPrompt, reviewPrompt, redTeamPrompt, recallPrompt } from './aiPrompts.js';
import { locStage } from '../data/i18n/localize.js';
import { pUrl } from './Problems.jsx';

function FocusCard({ day }) {
  const state = useStore();
  const items = state.days[day.day]?.items || {};
  const r = day.read?.[0];
  const [open, setOpen] = useState(true);
  if (!r) return null;
  const toggle = k => update(st => toggleFocusItem(st, day.day, k));
  return (
    <div class={'focus-card' + (open ? ' open' : '')}>
      <button class="fc-head" onClick={() => setOpen(!open)} aria-expanded={open}>
        <span class="fc-range"><b>{tr('Today:', 'النهارده:')}</b> {tr('from', 'من')} <Bx t={r.start} /> {tr('to', 'لحد')} <Bx t={r.stop} /></span>
        <span class="fc-chev" aria-hidden="true">{open ? '−' : '+'}</span>
      </button>
      {open && <div class="fc-body">
        {(day.focus || []).map((f, i) => <label key={i} class={'fc-item' + (items['f' + i] ? ' on' : '')}><input type="checkbox" checked={Boolean(items['f' + i])} onChange={() => toggle('f' + i)} /><span><Bx t={f} /></span></label>)}
        {(day.skim || []).map((f, i) => <p key={'s' + i} class="fc-skim">⏩ <Bx t={f} /></p>)}
        {day.note && <p class="fc-skim">💡 <Bx t={day.note} /></p>}
      </div>}
    </div>
  );
}

function CoachTab({ day, stepId, activeProbKey, state }) {
  const stage = locStage(PLAN.curriculum.stages.find(s => s.id === day.stageId));
  const probs = dayProblems(day);
  const activeProb = probs.find(p => p.key === activeProbKey) || probs[0] || null;
  const saved = activeProb && activeProb.src === 'lc' ? state.code?.solutions?.[activeProb.id]?.text : null;
  const savedCode = saved ? (saved.cpp?.trim() ? saved.cpp : saved.python?.trim() ? saved.python : '') : '';

  const showLearn = stepId === 'learn' || stepId === 'read' || (!activeProb && stepId !== 'recall');
  const showSolve = stepId === 'solve' || Boolean(activeProb);
  const showRedTeam = Boolean(day.extra) || stepId === 'build';
  const showRecall = stepId === 'recall' || (day.recall || []).length > 0;

  return (
    <div class="sp-scroll coach-pane" data-testid="ai-coach-pane">
      {showSolve && activeProb && (
        <AiPromptCard
          day={day}
          stepId={`prob:${activeProb.key}`}
          defaultOpen
          title={activeProb.name}
          tabs={[
            {
              id: 'review',
              label: tr('Senior Code Review', 'مراجعة الكود'),
              rule: tr('Use AFTER solving Accepted — catches edge cases, complexity, and Modern C++/STL.', 'استخدمه بعد الـ Accepted عشان تصطاد الـ edge cases وتحسّن الـ C++/STL.'),
              prompt: reviewPrompt(day, { ...activeProb, url: pUrl(activeProb.src, activeProb.id) }, savedCode),
            },
            {
              id: 'hint',
              label: tr('1-Line Hint (30m+)', 'تلميح سطر (+30د)'),
              rule: tr('Only after 30+ min solo struggle! Gives ONE single-line nudge with zero spoilers.', 'بعد 30 دقيقة محاولة لوحدك بس! بيديك تلميح سطر واحد من غير الحل.'),
              prompt: hintPrompt(day, { ...activeProb, url: pUrl(activeProb.src, activeProb.id) }, savedCode),
            },
          ]}
        />
      )}

      {showLearn && (
        <AiPromptCard
          day={day}
          stepId={stepId === 'read' ? 'read' : 'learn'}
          defaultOpen={stepId === 'learn' || stepId === 'read'}
          title={tr('Concept Micro-Quiz', 'اختبار الفهم السريع')}
          tabs={[{
            id: 'learn',
            label: tr('Micro-Quiz', 'مثال فخ'),
            rule: tr('Use AFTER reading the lesson — never to skip reading or summarize.', 'استخدمه بعد ما تقرأ الدرس — ممنوع تلخيص جاهز قبل القراءة.'),
            prompt: learnPrompt(day, stage),
          }]}
        />
      )}

      {showRedTeam && (
        <AiPromptCard
          day={day}
          stepId={stepId === 'build' ? 'build' : 'apply'}
          defaultOpen={stepId === 'build'}
          title={tr('Red-Team Design Critic', 'مهاجمة التصميم (Red-Team)')}
          tabs={[{
            id: 'redteam',
            label: tr('Red-Team', 'نقد التصميم'),
            rule: tr('Paste your design, SQL, or code after building it solo to uncover the top 3 failure modes.', 'الزق تصميمك أو كودك بعد ما تبنيه بنفسك عشان الذكاء يطلعلك الثغرات.'),
            prompt: redTeamPrompt(day, stage),
          }]}
        />
      )}

      {showRecall && (
        <AiPromptCard
          day={day}
          stepId="recall"
          defaultOpen={stepId === 'recall'}
          title={tr('Closed-Book 5 Trap Questions', 'اختبار قفل الجلسة + سجل الأخطاء')}
          tabs={[{
            id: 'recall',
            label: tr('5 Trap Questions', '5 أسئلة فخ'),
            rule: tr('Answer from memory without notes — get strict grading and a 1–3 line Mistake Log.', 'جاوب من دماغك بدون نوتس — وخد تقييم صارم وتلخيص سطرين لأخطائك.'),
            prompt: recallPrompt(day, stage),
          }]}
        />
      )}
    </div>
  );
}

export function SidePanel({ day, stepId, activeProbKey, pageText, showFocus }) {
  const drag = useRef(null);
  const state = useStore();
  if (!ui.panelOpen) return null;

  const tabs = [
    { id: 'notes', label: tr('Notes', 'نوتس') },
    { id: 'coach', label: tr('AI Coach', 'مدرب AI') },
    { id: 'ai', label: tr('Mentor', 'المرشد') },
  ];
  const tab = tabs.some(t => t.id === ui.panel) ? ui.panel : 'notes';
  const book = PLAN.books[day.read?.[0]?.book] || '';
  const words = state.days[day.day]?.notesWords || 0;

  const onWords = n => {
    const s = state.days[day.day] || {};
    if ((s.notesWords || 0) !== n) act(st => { const d = st.days[day.day] ||= {}; d.notesWords = n; touch(d); });
  };

  const startDrag = e => {
    const isRtl = document.documentElement.dir === 'rtl';
    drag.current = { x: e.clientX, w: ui.panelW || 368 };
    const move = ev => {
      const dx = isRtl ? (ev.clientX - drag.current.x) : (drag.current.x - ev.clientX);
      setUi({ panelW: Math.max(300, Math.min(540, drag.current.w + dx)) });
    };
    const up = () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };

  return (
    <aside class="side-panel" style={{ '--w': (ui.panelW || 368) + 'px' }} data-testid="study-inspector" aria-label={tr('Session Inspector', 'مراقب الجلسة')}>
      <div class="sp-resize" onPointerDown={startDrag} aria-hidden="true" title={tr('Drag to resize', 'اسحب لتغيير العرض')} />
      <div class="sp-tabs" role="tablist" aria-label={tr('Inspector tabs', 'تبويبات المراقب')}>
        {tabs.map(t => (
          <button key={t.id} type="button" role="tab" aria-selected={tab === t.id}
            class={'sp-tab' + (tab === t.id ? ' on' : '')}
            onClick={() => setUi({ panel: t.id })}>
            {t.label}
          </button>
        ))}
      </div>
      <div class="sp-body">
        {tab === 'notes' && (
          <>
            {showFocus && <FocusCard day={day} />}
            <NoteEditor vol={PLAN.id} day={day.day} template={dayTemplate(day)} legacy={legacyTemplate(day, book)} onWords={onWords} compact />
            <div class="sp-foot num">{tr(`${AR(words)} words · Saved`, `${AR(words)} كلمة · محفوظ`)}</div>
          </>
        )}
        {tab === 'coach' && <CoachTab day={day} stepId={stepId} activeProbKey={activeProbKey} state={state} />}
        {tab === 'ai' && (
          <Chat mode="page" persistKey={`rehlti-chat-day-${day.day}`} canAddToNotes
            intro={tr("I can see the same session you're studying. Ask for a tiny trap snippet or check your own understanding.", 'أنا شايف الجلسة اللي قدامك. اطلب مثال كود صغير يختبرك أو صحّحلي فهمك.')}
            suggestions={tr(['Give me an 8-line trap example & ask me the output', 'Quiz me on this topic with 1 tricky question', "Check my understanding (I'll explain first)"], ['اديني مثال كود 8 سطور يختبرني واسألني ناتجه', 'اسألني سؤال فخ واحد على الموضوع ده', 'صحّحلي فهمي (أنا اللي هشرح الأول)'])}
            getContext={() => baseContext({ dayNum: day.day, pageText: pageText?.current || '' })} />
        )}
      </div>
    </aside>
  );
}
