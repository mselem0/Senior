// Global Cmd+K Command Palette across sessions, problems, notes, tools, and quick actions.
import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { setUi, update } from '../sync/store.js';
import { PLAN } from '../lib/game.js';
import { allPlanDays, stageFor } from '../data/plan.js';
import { dayProblems } from '../game/plan.js';
import { locDay, locStage } from '../data/i18n/localize.js';
import { AR, Bx } from '../lib/ui.jsx';
import { tr } from '../lib/i18n.js';
import { setLang, setTheme } from '../game/views.js';
import { Icon } from './icons.jsx';
import './command-palette.css';

export function CommandPalette({ open, onClose, state, onToggleSidebar }) {
  const [q, setQ] = useState('');
  const [idx, setIdx] = useState(0);
  const inputRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    setQ('');
    setIdx(0);
    setTimeout(() => inputRef.current?.focus(), 10);
  }, [open]);

  const items = useMemo(() => {
    const out = [];
    const curLang = state?.settings?.lang || 'en';
    const curTheme = state?.settings?.theme || 'system';
    const nextTheme = curTheme === 'dark' ? 'light' : 'dark';

    const quick = [
      {
        id: 'act:today',
        title: tr('Go to Today', 'اذهب إلى اليوم'),
        sub: tr('Navigation · Bento Overview', 'تنقل · لوحة اليوم'),
        kbd: '⌘1',
        run: () => setUi({ screen: 'today' }),
      },
      {
        id: 'act:plan',
        title: tr('Go to Plan & Gantt Timeline', 'اذهب للخطة والمخطط الزمني'),
        sub: tr('Navigation · Schedule & Calendar', 'تنقل · الجدول والتقويم'),
        kbd: '⌘2',
        run: () => setUi({ screen: 'plan', stage: null, planDay: null }),
      },
      {
        id: 'act:study',
        title: tr('Open Study Workspace', 'افتح مساحة المذاكرة'),
        sub: tr('Navigation · Current / Active Session', 'تنقل · الجلسة الحالية'),
        kbd: '⌘3',
        run: () => setUi({ screen: 'study' }),
      },
      {
        id: 'act:notes',
        title: tr('Open Notes', 'افتح نوتسي'),
        sub: tr('Navigation · Bear 3-Pane Notebook', 'تنقل · كشكول الملاحظات'),
        kbd: '⌘4',
        run: () => setUi({ screen: 'notes', noteDay: null }),
      },
      {
        id: 'act:code',
        title: tr('Open Code Studio', 'افتح محرر الكود'),
        sub: tr('Labs · C++ & Python Visualizer', 'المعمل · C++ و Python'),
        kbd: '⌘6',
        run: () => setUi({ screen: 'practice', code: true, lab: false, interview: false, codeSlug: null }),
      },
      {
        id: 'act:lab',
        title: tr('Open System Lab', 'افتح معمل الأنظمة'),
        sub: tr('Labs · Simulator & Scale Ladder', 'المعمل · محاكي التصميم'),
        kbd: '⌘7',
        run: () => setUi({ screen: 'practice', lab: true, code: false, interview: false, labCase: null }),
      },
      {
        id: 'act:career',
        title: tr('Open Career & Stories', 'افتح المسار المهني والقصص'),
        sub: tr('Career · Saturdays, Companies & STAR', 'مهني · السبت والشركات والقصص'),
        kbd: '⌘8',
        run: () => setUi({ screen: 'practice', interview: true, lab: false, code: false, company: null }),
      },
      {
        id: 'act:theme',
        title: nextTheme === 'dark' ? tr('Switch to Dark Mode', 'تبديل للوضع الداكن') : tr('Switch to Light Mode', 'تبديل للوضع الفاتح'),
        sub: tr('Appearance · Editorial Theme', 'المظهر · Paper & Obsidian'),
        kbd: '⌘⇧D',
        run: () => update(st => setTheme(st, nextTheme)),
      },
      {
        id: 'act:lang',
        title: curLang === 'ar' ? 'Switch Language to English' : 'تبديل اللغة إلى العربية (RTL)',
        sub: tr('Language · EN / AR', 'اللغة · EN / AR'),
        kbd: 'EN/ع',
        run: () => update(st => setLang(st, curLang === 'ar' ? 'en' : 'ar')),
      },
      {
        id: 'act:sidebar',
        title: tr('Toggle Sidebar', 'إخفاء أو إظهار القائمة الجانبية'),
        sub: tr('Workspace · View', 'مساحة العمل · العرض'),
        kbd: '⌘B',
        run: () => onToggleSidebar?.(),
      },
      {
        id: 'act:settings',
        title: tr('Open Settings', 'افتح الإعدادات'),
        sub: tr('Preferences & Schedule', 'التفضيلات والجدول'),
        kbd: '⌘,',
        run: () => setUi({ account: true }),
      },
    ];

    const seenP = new Set();
    const days = allPlanDays(PLAN);
    for (const raw of days) {
      const d = locDay(raw);
      const st = locStage(stageFor(PLAN, raw));
      const tag = d.track === 'career'
        ? tr(`Career C${AR(d.careerIndex)}`, `مهني C${AR(d.careerIndex)}`)
        : d.isBuffer
          ? tr(`Buffer #${AR(d.bufferIndex)}`, `مراجعة #${AR(d.bufferIndex)}`)
          : d.optional
            ? tr('Optional · Open when needed', 'اختياري · افتحه عند الحاجة')
            : tr(`Session #${AR(d.sequence || d.day)}`, `جلسة #${AR(d.sequence || d.day)}`);
      out.push({
        id: `day:${d.id}:${d.day}`,
        title: `${tag}: ${d.title}`,
        sub: st ? st.title : '',
        kbd: '↵',
        run: () => setUi({ screen: 'study', viewDay: d.day, step: null }),
        search: `${d.title} ${d.titleAr || ''} ${d.id} ${st?.title || ''}`.toLocaleLowerCase(),
      });
      if ((state?.days?.[d.day]?.notesWords || 0) > 0) {
        out.push({
          id: `note:${d.day}`,
          title: tr(`Note: ${d.title}`, `ملاحظة: ${d.title}`),
          sub: tr(`${AR(state.days[d.day].notesWords)} words · Notes`, `${AR(state.days[d.day].notesWords)} كلمة · نوتسي`),
          kbd: 'Notes',
          run: () => setUi({ screen: 'notes', noteDay: d.day }),
          search: `note ${d.title} ${d.titleAr || ''} ${st?.title || ''}`.toLocaleLowerCase(),
        });
      }
      for (const p of dayProblems(d)) {
        if (seenP.has(p.key)) continue;
        seenP.add(p.key);
        out.push({
          id: `prob:${p.key}`,
          title: tr(`Problem: ${p.name} (${p.src === 'lc' ? 'LeetCode' : 'Codeforces'})`, `مسألة: ${p.name}`),
          sub: `${d.title}${p.idea ? ` · ${p.idea}` : ''}`,
          kbd: p.src === 'lc' ? 'Code' : 'Open',
          run: () => (p.src === 'lc'
            ? setUi({ screen: 'practice', code: true, lab: false, interview: false, codeSlug: p.id })
            : setUi({ screen: 'study', viewDay: d.day, step: 'solve' })),
          search: `${p.name} ${p.id} ${p.idea || ''} ${d.title}`.toLocaleLowerCase(),
        });
      }
    }

    for (const a of quick) {
      out.push({ ...a, search: `${a.title} ${a.sub}`.toLocaleLowerCase() });
    }
    return out;
  }, [state?.settings?.lang, state?.settings?.theme, state?.days, onToggleSidebar]);

  const query = q.trim().toLocaleLowerCase();
  const filtered = useMemo(() => {
    if (!query) {
      return items.filter(x => x.id.startsWith('act:')).slice(0, 10);
    }
    const matches = items.filter(x => x.search.includes(query));
    return matches.slice(0, 40);
  }, [items, query]);

  useEffect(() => { setIdx(0); }, [query]);

  if (!open) return null;

  const exec = item => {
    if (!item) return;
    onClose();
    item.run();
  };

  const onKeyDown = e => {
    if (e.key === 'Escape') { e.preventDefault(); onClose(); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); setIdx(i => (filtered.length ? (i + 1) % filtered.length : 0)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setIdx(i => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0)); }
    else if (e.key === 'Enter') { e.preventDefault(); exec(filtered[idx] || filtered[0]); }
  };

  return (
    <div class="cmdk-root" onClick={e => e.target === e.currentTarget && onClose()} onKeyDown={onKeyDown} role="dialog" aria-modal="true" aria-label={tr('Command Palette', 'لوحة الأوامر السريعة')} data-testid="cmdk">
      <div class="cmdk-box">
        <div class="cmdk-input-wrap">
          <Icon name="search" size={16} />
          <input ref={inputRef} class="cmdk-input" value={q} onInput={e => setQ(e.currentTarget.value)}
            placeholder={tr('Search sessions, problems, notes, or run a command…', 'ابحث في الجلسات أو المسائل أو النوتس أو الأوامر…')} />
          {q && <button type="button" class="btn sm ghost" onClick={() => setQ('')}>{tr('Clear', 'مسح')}</button>}
        </div>
        <div class="cmdk-list" role="listbox">
          {filtered.length === 0 ? (
            <p class="cmdk-empty">{tr('No matching sessions or commands.', 'مفيش نتائج مطابقة.')}</p>
          ) : filtered.slice(0, 12).map((it, i) => (
            <button key={it.id} type="button" role="option" aria-selected={i === idx}
              class={'cmdk-item' + (i === idx ? ' on' : '')}
              onMouseEnter={() => setIdx(i)}
              onClick={() => exec(it)}>
              <span class="cmdk-item-copy">
                <b><Bx t={it.title} /></b>
                {it.sub && <small><Bx t={it.sub} /></small>}
              </span>
              {it.kbd && <span class="cmdk-item-kbd"><kbd>{it.kbd}</kbd></span>}
            </button>
          ))}
        </div>
        <div class="cmdk-foot">
          <span class="cmdk-hints">
            <span><kbd>↑↓</kbd> {tr('Navigate', 'تنقل')}</span>
            <span><kbd>↵</kbd> {tr('Open', 'فتح')}</span>
            <span><kbd>Esc</kbd> {tr('Close', 'إغلاق')}</span>
          </span>
          <span class="num">{tr(`${AR(filtered.length)} results`, `${AR(filtered.length)} نتيجة`)}</span>
        </div>
      </div>
    </div>
  );
}
