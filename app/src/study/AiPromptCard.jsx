// Reusable "Copy & Go to AI" card embedded in each Study phase (Learn/Read, Solve/Apply, Recall).
import { useEffect, useState } from 'preact/hooks';
import { useStore, setUi, touch } from '../sync/store.js';
import { act } from '../lib/game.js';
import { today } from '../game/dates.js';
import { tr } from '../lib/i18n.js';
import { Bx, Icon, toast } from '../lib/ui.jsx';
import { Button } from '../ui/components.jsx';

export async function copyToClipboard(text) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch { /* fallback below */ }
  try {
    const el = document.createElement('textarea');
    el.value = text;
    el.setAttribute('readonly', '');
    el.style.cssText = 'position:fixed;opacity:0;pointer-events:none';
    document.body.appendChild(el);
    el.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(el);
    return ok;
  } catch {
    return false;
  }
}

/**
 * Props:
 * - day: plan day object
 * - stepId: unique key per day ('learn' | 'read' | 'apply' | 'build' | 'recall' | 'prob:<key>')
 * - title: string header
 * - tabs: [{ id, label, rule, prompt }]
 * - compact: boolean (smaller styling for ProblemCard / SidePanel)
 * - defaultOpen: boolean
 */
export function AiPromptCard({ day, stepId, title, tabs = [], compact = false, defaultOpen = false }) {
  const state = useStore();
  const [tabId, setTabId] = useState(tabs[0]?.id || 'main');
  const [open, setOpen] = useState(defaultOpen);
  const [copied, setCopied] = useState(false);
  const [custom, setCustom] = useState({});

  useEffect(() => {
    setTabId(tabs[0]?.id || 'main');
    setOpen(defaultOpen);
    setCopied(false);
    setCustom({});
  }, [day?.day, stepId]);

  if (!tabs.length) return null;
  const active = tabs.find(t => t.id === tabId) || tabs[0];
  const edited = custom[active.id];
  const promptText = edited !== undefined ? edited : active.prompt;
  const itemKey = `ai:${stepId}`;
  const done = Boolean(day && state.days?.[day.day]?.items?.[itemKey]);

  const onCopy = async () => {
    const ok = await copyToClipboard(promptText);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      toast('🤖', tr('Prompt copied', 'اتنسخ البرومبت'), tr('Paste into ChatGPT, Claude, or Gemini.', 'الزقه في ChatGPT أو Claude أو Gemini.'));
    } else {
      setOpen(true);
      toast('!', tr('Select & copy manually', 'حدّد النص وانسخه يدوياً'), '');
    }
  };

  const toggleDone = el => {
    if (!day) return;
    act(st => {
      const d = st.days[day.day] ||= { items: {}, read: {}, problems: {}, recall: {} };
      d.items ||= {};
      if (d.items[itemKey]) delete d.items[itemKey];
      else d.items[itemKey] = today();
      touch(d);
    }, el);
  };

  const openMentor = () => {
    onCopy();
    setUi({ panelOpen: true, floatOpen: true, panel: 'ai', sheet: 'half' });
  };

  return (
    <section class={'ai-pcard' + (compact ? ' compact' : '') + (done ? ' is-done' : '')} aria-label={title}>
      <div class="ai-pcard-head">
        <div class="ai-pcard-info">
          <span class="ai-pcard-badge">
            <Icon name="mentor" size={13} />
            <Bx t={title} />
          </span>
          {active.rule && <p class="ai-pcard-rule"><Bx t={active.rule} /></p>}
        </div>
        <div class="ai-pcard-quick">
          <Button variant="tinted" size="sm" icon={copied ? 'check' : 'copy'} onClick={onCopy}>
            {copied ? tr('Copied!', 'اتنسخ ✓') : tr('Copy prompt', 'نسخ البرومبت')}
          </Button>
          <Button variant="plain" size="sm" onClick={() => setOpen(o => !o)} aria-expanded={open}>
            {open ? tr('Hide', 'إخفاء') : tr('Edit / Preview', 'عرض / تعديل')}
          </Button>
        </div>
      </div>

      {tabs.length > 1 && (
        <div class="ai-pcard-tabs" role="tablist">
          {tabs.map(t => (
            <button key={t.id} type="button" role="tab" aria-selected={active.id === t.id}
              class={'ai-ptab' + (active.id === t.id ? ' on' : '')}
              onClick={() => { setTabId(t.id); setOpen(true); }}>
              <Bx t={t.label} />
            </button>
          ))}
        </div>
      )}

      {open && (
        <div class="ai-pcard-body">
          <textarea class="ai-pcard-box" rows={compact ? 5 : 6} dir="auto" value={promptText}
            aria-label={tr('AI study prompt text', 'نص برومبت المذاكرة')}
            onInput={e => setCustom({ ...custom, [active.id]: e.currentTarget.value })} />
          <div class="ai-pcard-foot">
            <Button size="sm" icon={copied ? 'check' : 'copy'} onClick={onCopy}>
              {copied ? tr('Copied!', 'اتنسخ ✓') : tr('Copy to AI', 'انسخ وروح للذكاء')}
            </Button>
            <Button variant="tinted" size="sm" icon="spark" onClick={openMentor}>
              {tr('Copy & open Mentor', 'انسخ وافتح المرشد')}
            </Button>
            {edited !== undefined && (
              <Button variant="plain" size="sm" onClick={() => { const n = { ...custom }; delete n[active.id]; setCustom(n); }}>
                {tr('Reset', 'استعادة')}
              </Button>
            )}
            <span class="spacer" />
            {day && (
              <button type="button" class={'ai-pcard-check' + (done ? ' on' : '')} aria-pressed={done} onClick={e => toggleDone(e.currentTarget)}>
                <Icon name="check" size={14} />
                <span>{done ? tr('AI step done', 'تمت خطوة الـ AI') : tr('Mark AI done', 'علّم تم')}</span>
              </button>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
