// The one panel beside the book: 📝 notes / 🤖 mentor. Resizable on desktop, a bottom sheet on phones.
import { useRef, useState } from 'preact/hooks';
import { ui, setUi, useStore, update } from '../sync/store.js';
import { Icon, Bx, AR } from '../lib/ui.jsx';
import { tr } from '../lib/i18n.js';
import { dayTemplate, legacyTemplate } from '../editor/template.js';
import { baseContext } from '../ai/api.js';
import { PLAN } from '../lib/game.js';
import { act } from '../lib/game.js';
import { touch } from '../sync/store.js';
import { toggleFocusItem } from '../game/views.js';
import { dayProblems } from '../game/plan.js';
import { SegmentedControl } from '../ui/components.jsx';
import { lazyView } from '../ui/lazy.jsx';
const NoteEditor = lazyView(() => import('../editor/NoteEditor.jsx').then(m => m.NoteEditor), 'panel');
const Chat = lazyView(() => import('../ai/Chat.jsx').then(m => m.Chat), 'panel');
import { StudySheet } from '../ui/study-kit.jsx';
import { AiPromptCard } from './AiPromptCard.jsx';
import { learnPrompt } from './aiPrompts.js';
import { locStage } from '../data/i18n/localize.js';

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

export function SidePanel({ day, pageText, floating, showFocus, narrow }) {
  const drag = useRef(null);
  const state = useStore();
  const focusList = day.focus || [];
  const items = state.days[day.day]?.items || {};
  const focusDone = focusList.filter((_, i) => items['f' + i]).length;
  const guideLabel = focusList.length
    ? `${tr('Guide', 'الدليل')} ${AR(focusDone)}/${AR(focusList.length)}`
    : tr('Guide', 'الدليل');
  const tabs = [
    ...(showFocus ? [{ id: 'guide', label: guideLabel }] : []),
    { id: 'notes', label: tr('Notes', 'نوتس') },
    { id: 'ai', label: tr('Mentor', 'المرشد') },
  ];
  const fallbackTab = showFocus ? 'guide' : 'notes';
  const tab = tabs.some(t => t.id === ui.panel) ? ui.panel : fallbackTab;
  const openKey = floating ? 'floatOpen' : 'panelOpen';
  const book = PLAN.books[day.read?.[0]?.book] || '';
  const words = state.days[day.day]?.notesWords || 0;
  const onWords = n => { const s = state.days[day.day] || {}; if ((s.notesWords || 0) !== n) act(st => { const d = st.days[day.day] ||= {}; d.notesWords = n; touch(d); }); };
  const startDrag = e => {
    drag.current = { x: e.clientX, w: ui.panelW };
    const move = ev => { const dx = ev.clientX - drag.current.x; setUi({ panelW: Math.max(320, Math.min(760, drag.current.w + dx)) }); };
    const up = () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); };
    window.addEventListener('pointermove', move); window.addEventListener('pointerup', up);
  };
  const content = <>
    {showFocus && tab === 'guide' && (
      <div class="sp-scroll sp-guide">
        <FocusCard day={day} />
        <AiPromptCard compact day={day} stepId="read" title={tr('AI Step 1 · Concept Check (Copy & Go)', 'خطوة AI 1 · اختبار الفهم (انسخ وروح للذكاء)')}
          tabs={[{ id: 'learn', label: tr('Micro-Quiz', 'مثال فخ'), rule: tr('Use AFTER reading today’s pages — test yourself without summarizing.', 'استخدمه بعد ما تقرأ الصفحات — اختبر نفسك من غير ما تخلّيه يلخصلك.'), prompt: learnPrompt(day, locStage(PLAN.curriculum.stages.find(s => s.id === day.stageId))) }]} />
      </div>
    )}
    {tab === 'notes' && <NoteEditor vol={PLAN.id} day={day.day} template={dayTemplate(day)} legacy={legacyTemplate(day, book)} onWords={onWords} compact />}
    {tab === 'ai' && <Chat mode="page" persistKey={`rehlti-chat-day-${day.day}`} canAddToNotes
      intro={tr("I can see the same page you're looking at. Ask me to test your understanding with a tiny trap code snippet or check your own summary.", 'أنا شايف نفس الصفحة اللي قدامك. اسألني أديك مثال كود صغير يختبرك، أو صحّحلي الفهم اللي هكتبهولك من دماغي.')}
      suggestions={tr(['Give me an 8-line trap example & ask me the output', 'Quiz me on this page with 1 tricky question', "Check my understanding (I'll explain first)"], ['اديني مثال كود 8 سطور يختبرني واسألني ناتجه', 'اسألني سؤال فخ واحد على الصفحة دي', 'صحّحلي فهمي (أنا اللي هشرح الأول)'])}
      getContext={() => baseContext({ dayNum: day.day, pageText: pageText?.current || '' })} />}
  </>;
  if (narrow) return (
    <StudySheet detent={ui.sheet || 'peek'} onDetent={d => setUi({ sheet: d })} tabs={tabs} tab={tab} onTab={id => setUi({ panel: id })}
      status={tab === 'notes' && words > 0 ? <span class="num">{tr(`${AR(words)} words`, `${AR(words)} كلمة`)}</span> : null}>
      <div class="sp-body">{content}</div>
    </StudySheet>
  );
  if (!ui[openKey]) return (
    <div class="panel-dock">
      <button class="dock-btn" onClick={() => setUi({ [openKey]: true, panel: 'notes' })} aria-label={tr('Open Notes', 'افتح النوتس')}><Icon name="notes" /></button>
      <button class="dock-btn" onClick={() => setUi({ [openKey]: true, panel: 'ai' })} aria-label={tr('Open Mentor', 'افتح المرشد')}><Icon name="mentor" /></button>
    </div>
  );
  return (
    <aside class={'side-panel' + (floating ? ' floating' : '')} style={{ '--w': ui.panelW + 'px' }}>
      <div class="sp-resize" onPointerDown={startDrag} aria-hidden="true" />
      <div class="sp-tabs">
        <SegmentedControl items={tabs} value={tab} onChange={id => setUi({ panel: id })} label={tr('Panel tabs', 'أقسام اللوحة')} />
        <span class="spacer" />
        <button class="dock-btn sm" onClick={() => setUi({ [openKey]: false })} aria-label={tr('Close panel', 'اقفل اللوحة')}><Icon name="close" size={18} /></button>
      </div>
      <div class="sp-body">{content}</div>
    </aside>
  );
}
