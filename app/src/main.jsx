import { render } from 'preact';
import { useEffect, useLayoutEffect, useState } from 'preact/hooks';
import './ui/index.js';
import './ui/base.css';
import './ui/viewer.css';
import './ui/study.css';
import { boot, useStore, ui, setUi, syncStatus, update, getState } from './sync/store.js';
import { PLAN, game } from './lib/game.js';
import { mmss } from './lib/ui.jsx';
import { applyLang, tr } from './lib/i18n.js';
import { setLang, setTheme, effectiveTheme } from './game/views.js';
import { dueReviews } from './game/fsrs.js';
import { timerLeft, timerActive, tickTimer } from './study/timer.js';
import { Plan } from './screens/Plan.jsx';
import { Today } from './screens/Today.jsx';
import { Sheet, Sidebar, TimerPill, NavExtra, Icon, lazyView } from './ui/index.js';
import { CommandPalette } from './ui/CommandPalette.jsx';
import { initRouter, openAccount, closeAccount } from './ui/router.js';
import { Notes } from './screens/Notes.jsx';
import { Me } from './screens/Me.jsx';
import { Practice } from './screens/Practice.jsx';
import { Setup } from './screens/Setup.jsx';

const Study = lazyView(() => import('./screens/Study.jsx').then(m => m.Study), 'page');
const SCREENS = { today: Today, plan: Plan, practice: Practice, notes: Notes, study: Study };

const applyTheme = theme => {
  const dark = effectiveTheme(theme, window.matchMedia?.('(prefers-color-scheme: dark)').matches);
  document.documentElement.dataset.theme = dark;
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', getComputedStyle(document.documentElement).getPropertyValue('--bg-canvas').trim());
};

/** Running study timer as a pill; tapping returns to the timer's session step. */
function TimerChip() {
  const state = useStore(), [, tick] = useState(0);
  useEffect(() => { const id = setInterval(() => tick(n => n + 1), 1000); return () => clearInterval(id); }, []);
  const t = state.timer;
  if (!timerActive(t)) return null;
  const left = timerLeft(t), over = left < 0, tone = !t.running ? 'paused' : over ? 'over' : '';
  const text = (over ? '+' : '') + mmss(Math.abs(left));
  return <TimerPill text={text} tone={tone} label={tr(`Timer ${t.running ? 'running' : 'paused'} · ${text}`, `المؤقت ${t.running ? 'شغال' : 'واقف'} · ${text}`)} onClick={() => setUi({ screen: 'study', viewDay: t.day, step: t.step })} />;
}

const activeSidebarNav = cur => {
  if (cur === 'practice') {
    if (ui.code) return 'code';
    if (ui.lab) return 'lab';
    if (ui.interview) return 'career';
    return 'practice';
  }
  return cur;
};

function selectSidebarItem(id, cur) {
  if (id === 'today') return setUi({ screen: 'today' });
  if (id === 'plan') return setUi(cur === 'plan' ? { screen: 'plan', stage: null, planDay: null } : { screen: 'plan' });
  if (id === 'study') return setUi({ screen: 'study' });
  if (id === 'notes') return setUi(cur === 'notes' ? { screen: 'notes', noteDay: null } : { screen: 'notes' });
  if (id === 'practice') return setUi({ screen: 'practice', interview: false, company: null, lab: false, labCase: null, code: false, codeSlug: null });
  if (id === 'code') return setUi({ screen: 'practice', code: true, lab: false, interview: false, codeSlug: null });
  if (id === 'lab') return setUi({ screen: 'practice', lab: true, code: false, interview: false, labCase: null });
  if (id === 'career') return setUi({ screen: 'practice', interview: true, lab: false, code: false, company: null });
}

function App() {
  const state = useStore();
  const [cmdk, setCmdk] = useState(false);
  const [collapsed, setCollapsed] = useState(() => Boolean(ui.sidebarCollapsed));

  const toggleSidebar = () => setCollapsed(prev => {
    const next = !prev;
    setUi({ sidebarCollapsed: next });
    return next;
  });

  useEffect(() => { const id = setInterval(tickTimer, 1000); return () => clearInterval(id); }, []);
  useEffect(() => { applyLang(state.settings.lang); }, [state.settings.lang]);
  useEffect(() => {
    applyTheme(state.settings.theme);
    if (state.settings.theme !== 'system') return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)'), f = () => applyTheme('system');
    mq.addEventListener('change', f); return () => mq.removeEventListener('change', f);
  }, [state.settings.theme]);

  useEffect(() => {
    const onKey = e => {
      const mod = e.metaKey || e.ctrlKey;
      if (!mod) return;
      const k = e.key.toLowerCase();
      if (k === 'k') { e.preventDefault(); setCmdk(x => !x); }
      else if (k === 'b') { e.preventDefault(); toggleSidebar(); }
      else if (e.key === ',') { e.preventDefault(); setUi({ account: true }); }
      else if (e.shiftKey && k === 'd') {
        e.preventDefault();
        const curDark = effectiveTheme(getState().settings.theme, window.matchMedia?.('(prefers-color-scheme: dark)').matches) === 'dark';
        update(st => setTheme(st, curDark ? 'light' : 'dark'));
      } else if (!e.shiftKey && '12345678'.includes(e.key)) {
        e.preventDefault();
        const map = { '1': 'today', '2': 'plan', '3': 'study', '4': 'notes', '5': 'practice', '6': 'code', '7': 'lab', '8': 'career' };
        selectSidebarItem(map[e.key], ui.screen);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  if (!state.settings.start) return <Setup />;

  const cur = SCREENS[ui.screen] ? ui.screen : 'today';
  const activeNav = activeSidebarNav(cur);
  const dueCount = dueReviews(state, PLAN).length;
  const effTheme = effectiveTheme(state.settings.theme, window.matchMedia?.('(prefers-color-scheme: dark)').matches);
  const Screen = SCREENS[cur];
  const nextLang = (state.settings.lang || 'en') === 'ar' ? 'en' : 'ar';

  return (
    <div class={'app screen-' + cur + (collapsed ? ' sb-collapsed' : '')}>
      <Sidebar
        activeNav={activeNav}
        onSelectItem={id => selectSidebarItem(id, cur)}
        onAccount={openAccount}
        onOpenCmdK={() => setCmdk(true)}
        onToggleCollapse={toggleSidebar}
        theme={effTheme}
        onToggleTheme={() => update(st => setTheme(st, effTheme === 'dark' ? 'light' : 'dark'))}
        lang={state.settings.lang || 'en'}
        onToggleLang={() => update(st => setLang(st, nextLang))}
        status={syncStatus()}
        timer={timerActive(state.timer) && cur !== 'study' ? <TimerChip /> : null}
        dueCount={dueCount}
      />
      <div class="app-body">
        {collapsed && cur !== 'study' && (
          <button type="button" class="sidebar-expand-fab" onClick={toggleSidebar} title={tr('Show Sidebar (⌘B)', 'إظهار القائمة (⌘B)')} aria-label={tr('Show Sidebar', 'إظهار القائمة')}>
            <Icon name="panel" size={16} />
          </button>
        )}
        <NavExtra.Provider value={timerActive(state.timer) && cur !== 'study' ? <TimerChip /> : null}>
          <Screen onToggleSidebar={toggleSidebar} sidebarCollapsed={collapsed} onOpenCmdK={() => setCmdk(true)} />
        </NavExtra.Provider>
      </div>
      <Sheet open={ui.account} onClose={closeAccount} title={tr('Settings', 'الإعدادات')}><div class="account-sheet"><Me /></div></Sheet>
      <CommandPalette open={cmdk} onClose={() => setCmdk(false)} state={state} onToggleSidebar={toggleSidebar} />
    </div>
  );
}

boot(PLAN).then(() => {
  (window.requestIdleCallback || setTimeout)(() => Study.preload());
  initRouter();
  const s = getState();
  applyLang(s.settings?.lang);
  if (!s.seen?.init) {
    const g = game(s);
    update(st => { st.seen = { init: true, level: g.level, badges: Object.fromEntries(g.badges.filter(b => b.earned).map(b => [b.id, 'before'])), rewards: {}, u: Date.now() }; });
  }
  render(<App />, document.getElementById('root'));
});

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  const isLocal = location.hostname === 'localhost' || location.hostname === '127.0.0.1';
  if (isLocal) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.getRegistrations()
        .then(rs => Promise.all(rs.map(r => r.unregister())))
        .catch(() => {});
      if ('caches' in window) {
        caches.keys()
          .then(ks => Promise.all(ks.filter(k => k.startsWith('rehlti-shell-')).map(k => caches.delete(k))))
          .catch(() => {});
      }
    });
  } else {
    const base = import.meta.env.BASE_URL;
    window.addEventListener('load', () => { navigator.serviceWorker.register(base + 'sw.js', { scope: base }).catch(() => {}); });
  }
}
