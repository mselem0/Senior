// Plan — macOS Split View: Visual Gantt Timeline / Hairline Calendar + Docked Right Inspector.
import { useEffect, useState } from 'preact/hooks';
import { useStore, update, ui, setUi } from '../sync/store.js';
import { PLAN } from '../lib/game.js';
import {
  planView,
  sessionInfo,
  searchPlan,
  editAssessment,
  dayProblemProgress,
  monthCalendar,
} from '../game/views.js';
import { dayDone, studyWeekdays } from '../game/plan.js';
import { parse } from '../game/dates.js';
import { AR, Bx, Icon, fmtDate, mins } from '../lib/ui.jsx';
import { dir, isAr, tr } from '../lib/i18n.js';
import { locDay } from '../data/i18n/localize.js';
import { Page, Button, Badge, EmptyState, SearchField } from '../ui/index.js';
import { WidgetHost } from '../lab/widgets/WidgetHost.jsx';
import { openAccount } from '../ui/router.js';
import { PlanGantt } from './PlanGantt.jsx';
import '../ui/plan.css';

const study = (day, step = null) => setUi({ screen: 'study', viewDay: day.day, step });

const SOURCE_RULES = [
  [/^Weiss\b/i, s => { const m = s.match(/chapter\s*([\d.\-–]+)/i); return m ? `Weiss · Ch ${m[1]}` : 'Weiss'; }],
  [/^CPH\b/i, s => { const m = s.match(/chapter\s*([\d.\-–]+)/i); return m ? `CPH · Ch ${m[1]}` : 'CPH'; }],
  [/^DDIA\b/i, s => { const m = s.match(/(?:chapters?|الفصول)\s*([\d.\-–]+)/i); return m ? `DDIA 1e · Ch ${m[1]}` : 'DDIA 1e'; }],
  [/^OSTEP\b/i, s => { const m = s.match(/chapters?\s*([\d,\s\-–]+)/i); return m ? `OSTEP · Ch ${m[1].trim().replace(/,$/, '')}` : 'OSTEP'; }],
  [/^Alex Xu\b/i, s => { const m = s.match(/chapters?\s*([\d\-–]+)/i); return m ? `Alex Xu · Ch ${m[1]}` : 'Alex Xu'; }],
  [/^Head First\b/i, s => { const m = s.match(/Chapters?\s*([\d\-–]+)/i); return m ? `HFDP · Ch ${m[1]}` : 'HFDP'; }],
  [/^Clean Code\b/i, s => { const m = s.match(/Clean Code\s*([\d\-–]+)/i); return m ? `Clean Code · Ch ${m[1]}` : 'Clean Code'; }],
  [/^Lafore\b/i, s => { const m = s.match(/chapters?\s*([\d\-–]+)/i); return m ? `Lafore · Ch ${m[1]}` : 'Lafore'; }],
  [/^Pro Git\b/i, s => { const m = s.match(/Pro Git:\s*([\d.]+)/i); return m ? `Pro Git · ${m[1]}` : 'Pro Git'; }],
  [/^NeetCode\b/i, () => 'NeetCode'],
  [/^MIT 6\.006\b/i, () => 'MIT 6.006'],
  [/^LeetCode\b/i, () => 'LeetCode'],
  [/^Modern C\+\+/i, () => 'Modern C++'],
  [/^cppreference\b/i, () => 'cppreference'],
  [/^CMake\b/i, () => 'CMake'],
  [/^AddressSanitizer|^UndefinedBehaviorSanitizer/i, () => 'Sanitizers'],
  [/^Use The Index/i, () => 'Use The Index, Luke'],
  [/^PostgreSQL\b/i, () => 'PostgreSQL Docs'],
  [/^MySQL\b/i, () => 'MySQL Docs'],
  [/^Laravel\b|^Eloquent\b|^Sanctum\b/i, () => 'Laravel Docs'],
  [/^React Router\b/i, () => 'React Router'],
  [/^React\b/i, () => 'React Docs'],
  [/^MDN\b/i, () => 'MDN'],
  [/^web\.dev\b/i, () => 'web.dev'],
  [/^Docker/i, () => 'Docker Docs'],
  [/^GitHub Actions/i, () => 'GitHub Actions'],
  [/^GNU /i, () => 'GNU Manual'],
  [/^OpenAPI/i, () => 'OpenAPI'],
  [/^Refactoring Guru/i, () => 'Refactoring Guru'],
  [/^Beej/i, () => 'Beej Network Guide'],
  [/^How DNS works/i, () => 'DNS Guide'],
  [/^Latency numbers/i, () => 'Latency Numbers'],
  [/^RFC /i, s => s.split(':')[0]],
  [/^Redis/i, () => 'Redis Docs'],
  [/^Tech Interview Handbook/i, () => 'Tech Interview Handbook'],
  [/^Pramp/i, () => 'Pramp'],
  [/^interviewing\.io/i, () => 'interviewing.io'],
  [/^Google:/i, () => 'Google Careers'],
  [/^Amazon Leadership/i, () => 'Amazon LPs'],
  [/^Google SRE\b/i, () => 'Google SRE'],
  [/^AWS Builders/i, () => 'AWS Builders Library'],
  [/^Microservices\.io\b/i, () => 'Microservices.io'],
  [/^OpenTelemetry\b/i, () => 'OpenTelemetry'],
  [/^Grafana k6\b/i, () => 'Grafana k6'],
  [/^System Design Primer\b/i, () => 'System Design Primer'],
];

function sessionSource(day) {
  if (!day) return null;
  if (day.read?.length) {
    const first = day.read[0];
    const label = first.book === 'lafore' ? 'Lafore' : first.book === 'modern' ? 'Modern C++' : first.book;
    const m = `${first.start || ''} ${first.stop || ''}`.match(/(?:الفصل|Chapter)\s*(\d+)/i);
    return m ? `${label} · Ch ${Number(m[1])}` : label;
  }
  const r = day.lesson?.resources?.[0]?.title;
  if (!r) return day.isBuffer ? tr('Buffer & Review', 'مراجعة وتعويض') : day.kind === 'project' ? 'Project' : day.kind === 'practice' ? 'Practice' : null;
  for (const [re, fn] of SOURCE_RULES) if (re.test(r)) return fn(r);
  return r.split(/[:(—–]/)[0].trim().slice(0, 32);
}

const STAGE_OUTCOMES = {
  cpp: (s) => [
    `Build solid C++ syntax & STL fluency from scratch, ship a Library Management System, and practice ${s.problemsTotal} problems across ${s.days.length} sessions.`,
    `تبني أساس C++ Syntax وSTL كامل من الصفر وتبني مشروع المكتبة وتحل ${s.problemsTotal} مسألة في ${s.days.length} جلسة.`,
  ],
  ds: (s) => [
    `Practice every core interview data structure across ${s.days.length} sessions and ${s.problemsTotal} problems.`,
    `تتقن هياكل البيانات الأساسية للمقابلات عبر ${s.days.length} جلسة و${s.problemsTotal} مسألة.`,
  ],
  algorithms: (s) => [
    `Practice core interview algorithm patterns across ${s.days.length} sessions and ${s.problemsTotal} problems.`,
    `تتدرب على أنماط الخوارزميات الأساسية للمقابلات عبر ${s.days.length} جلسة و${s.problemsTotal} مسألة.`,
  ],
  engineering: (s) => [
    `Cover Git recovery, testing, REST/auth, Linux CLI, Docker/Compose, and CI across ${s.days.length} sessions.`,
    `تغطي Git والاختبارات وREST والأمان وLinux وDocker وCI في ${s.days.length} جلسات.`,
  ],
  design: (s) => [
    `Apply SOLID, patterns, and domain modeling across ${s.days.length} sessions (${s.problemsTotal} problems).`,
    `تطبق SOLID والأنماط وتصميم النطاق في ${s.days.length} جلسات.`,
  ],
  systems: (s) => [
    `Split across Interview-Critical Systems (Block B), OS Concurrency (Block D), and DDIA Deep Reading (Block F) (${s.days.length} sessions).`,
    `موزّعة على الأنظمة للمقابلات (Block B) والتزامن (Block D) وDDIA (Block F) في ${s.days.length} جلسة.`,
  ],
  lld: (s) => [
    `Practice Machine Coding & LLD rounds with deadlock-free concurrency (${s.days.length} sessions).`,
    `تتدرب على جولات الـ LLD والـ Machine Coding بتزامن خالٍ من الأخطاء (${s.days.length} جلسة).`,
  ],
  production: (s) => [
    `Ship a distributed booking service with locking, idempotency, outbox, workers, telemetry, and AI guardrails (${s.days.length} sessions).`,
    `تبني خدمة حجز موزعة كاملة الجاهزية للإنتاج في ${s.days.length} جلسة.`,
  ],
  interview: (s) => [
    `Parallel Saturday career track (${s.days.length} sessions, ${s.problemsTotal} problems) without blocking daily study.`,
    `مسار مهني موازي أيام السبت (${s.days.length} جلسة، ${s.problemsTotal} مسألة) بدون تعطيل المذاكرة.`,
  ],
};

function Gate({ stage, state }) {
  const a = state.assessments?.[stage.id] || {};
  const set = fn => update(st => { editAssessment(st, stage.id, fn); });
  return <section class="insp-gate" aria-label={tr('Mastery check', 'اختبار الإتقان')}>
    <p class="insp-note">
      {stage.passed
        ? tr('You passed the mastery check by your own assessment.', 'اجتزت اختبار الإتقان بتقييمك.')
        : tr('Do it without AI or ready solutions, and record evidence before checking criteria.', 'نفّذه بدون AI أو حلول جاهزة وسجّل دليلك قبل تعليم المعايير.')}
    </p>
    <label class="insp-field-lbl">
      <span>{tr('Evidence / repo / notes', 'دليل الإنجاز / رابط المشروع')}</span>
      <textarea
        rows="3"
        dir="auto"
        value={a.evidence || ''}
        placeholder={tr('Date, code link, test cases verified…', 'التاريخ، رابط الكود، الحالات التي اختبرتها…')}
        onInput={e => {
          const value = e.currentTarget.value;
          set(x => { x.evidence = value; if (!value.trim()) x.checks = {}; });
        }}
      />
    </label>
    <ul class="insp-gate-list">
      {stage.gate.map((text, i) => (
        <li key={i}>
          <label class="insp-gate-item">
            <input
              type="checkbox"
              checked={Boolean(a.checks?.[i])}
              disabled={!a.evidence?.trim()}
              onChange={e => {
                const c = e.currentTarget.checked;
                set(x => { x.checks ||= {}; x.checks[i] = c; });
              }}
            />
            <span><Bx t={text} /></span>
          </label>
        </li>
      ))}
    </ul>
  </section>;
}

function QuietSessionRow({ day, done, current, selected, date, onSelect }) {
  const isCareer = day.track === 'career';
  const numTag = isCareer
    ? `C${AR(day.careerIndex)}`
    : day.isBuffer
      ? `B${AR(day.bufferIndex)}`
      : day.sequence
        ? `#${AR(day.sequence)}`
        : '•';
  return (
    <button
      type="button"
      data-day={day.day}
      class={
        'insp-row' +
        (selected ? ' is-selected' : '') +
        (done ? ' is-done' : '') +
        (current ? ' is-current' : '')
      }
      onClick={() => onSelect(day)}
    >
      <span class="insp-status" aria-hidden="true">
        {done ? <Icon name="check" size={13} /> : current ? <i class="insp-cur-dot" /> : <i class="insp-circle" />}
      </span>
      <span class="insp-row-title">
        <span class="insp-row-num num">{numTag}</span>{' '}
        <Bx t={day.title} />
      </span>
      {date && (
        <span class="insp-row-date num">
          {fmtDate(date, { month: 'short', day: 'numeric' })}
        </span>
      )}
    </button>
  );
}

function PlanCalendarPane({ state, dates, now, ym, onShiftMonth, onGoToday, selectedDate, selectedDayId, onPickDate, onPickSession }) {
  const cal = monthCalendar(PLAN, state, { year: ym.year, month: ym.month, now });
  const monthLabel = new Intl.DateTimeFormat(isAr() ? 'ar-EG' : 'en-US', { month: 'long', year: 'numeric' }).format(new Date(ym.year, ym.month, 1));
  const dows = tr(['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], ['أحد', 'اثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت']);

  return (
    <section class="cal-pane" data-testid="plan-calendar" aria-label={tr('Study calendar', 'تقويم المذاكرة')}>
      <div class="cal-pane-head">
        <div>
          <h2 class="cal-month-title">{monthLabel}</h2>
          <p class="cal-month-sub num">
            {tr(`${AR(cal.monthDone)}/${AR(cal.monthSessions)} sessions`, `${AR(cal.monthDone)}/${AR(cal.monthSessions)} جلسة`)}
            {cal.monthProblems > 0 ? ` · ${tr(`${AR(cal.monthProblemsSolved)}/${AR(cal.monthProblems)} problems`, `${AR(cal.monthProblemsSolved)}/${AR(cal.monthProblems)} مسألة`)}` : ''}
          </p>
        </div>
        <div class="cal-nav-group" dir="ltr">
          <Button size="sm" variant="secondary" onClick={() => onShiftMonth(-1)} aria-label={tr('Previous month', 'الشهر السابق')}>‹</Button>
          <Button size="sm" variant="secondary" onClick={onGoToday}>{tr('Today', 'اليوم')}</Button>
          <Button size="sm" variant="secondary" onClick={() => onShiftMonth(1)} aria-label={tr('Next month', 'الشهر التالي')}>›</Button>
        </div>
      </div>

      <div class="cal-grid-wrap">
        <div class="cal-dow" role="row">
          {dows.map((d, i) => <span key={i} role="columnheader">{d}</span>)}
        </div>
        <div class="cal-grid" role="grid">
          {cal.cells.map(c => {
            const hasSess = c.sessions.length > 0;
            const allDone = hasSess && c.sessions.every(s => s.done);
            const hasCur = c.sessions.some(s => s.isCurrent);
            const cls = [
              'cal-cell',
              !c.inMonth && 'is-out',
              c.isToday && 'is-today',
              c.date === selectedDate && 'is-selected',
              c.isRest && !hasSess && 'is-rest',
              hasSess && 'has-session',
              allDone && 'is-done',
              hasCur && 'is-current',
            ].filter(Boolean).join(' ');
            return (
              <div
                key={c.date}
                role="button"
                tabIndex={0}
                class={cls}
                onClick={() => onPickDate(c)}
                onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onPickDate(c); } }}
                aria-label={c.date}
                aria-pressed={c.date === selectedDate}
              >
                <span class="cal-cell-top">
                  <span class="cal-num num">{AR(c.dayNum)}</span>
                  {allDone && <span class="cal-mark done" aria-hidden="true">✓</span>}
                  {!allDone && hasCur && <span class="cal-mark cur" aria-hidden="true" />}
                </span>
                <div class="cal-chips">
                  {c.sessions.slice(0, 3).map(s => (
                    <button
                      key={s.day.id}
                      type="button"
                      class={
                        'cal-chip' +
                        (s.done ? ' done' : s.isCurrent ? ' cur' : '') +
                        (s.isCareer ? ' is-career' : '') +
                        (s.isBuffer ? ' is-buffer' : '') +
                        (selectedDayId === s.day.id ? ' is-picked' : '')
                      }
                      title={s.day.title}
                      onClick={e => { e.stopPropagation(); onPickSession(c, s.day); }}
                    >
                      <b class="num">{s.isCareer ? `C${AR(s.day.careerIndex)}` : s.isBuffer ? `B${AR(s.day.bufferIndex)}` : `#${AR(s.day.sequence || s.day.day)}`}</b>
                      <span class="cal-chip-t"><Bx t={s.day.title} /></span>
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Plan() {
  const state = useStore();
  const v = planView(PLAN, state, {});
  const { stages, current, completed, total, mainTotal, bufferTotal, career, passedStages, problemsSolved, totalWeeks, dates, now } = v;
  const blocksCfg = state.settings?.blocks;
  const isDone = d => dayDone(d, state.days?.[d.day], blocksCfg);

  const [view, setView] = useState('gantt'); // 'gantt' | 'calendar'
  const [q, setQ] = useState('');
  const [inspTab, setInspTab] = useState(ui.planTab && ui.planTab !== 'sessions' ? 'gate' : 'sessions'); // 'sessions' | 'gate'
  const [statusFilter, setStatusFilter] = useState('all'); // 'all' | 'remaining' | 'completed'

  // Determine initial selected block/stage/day from ui route or current session
  const curBlock = current?.blockId || (current ? PLAN.blocks?.find(b => b.ids.includes(current.id))?.id : null) || PLAN.blocks?.[0]?.id || 'A1';
  const [selectedScope, setSelectedScope] = useState(() => {
    if (ui.stage === 'interview') return { kind: 'career', stageId: 'interview' };
    if (ui.stage) return { kind: 'stage', stageId: ui.stage };
    return { kind: 'block', blockId: curBlock };
  });
  const [selectedDayId, setSelectedDayId] = useState(() => ui.planDay || current?.id || PLAN.days[0]?.id || null);

  const initIso = dates[current?.day] || now;
  const initD = parse(initIso);
  const [ym, setYm] = useState(() => ({ year: initD.getFullYear(), month: initD.getMonth() }));
  const [selectedDate, setSelectedDate] = useState(initIso);

  // Sync external navigation updates (e.g. clicking Current Stage on Today or Cmd+K)
  useEffect(() => {
    if (ui.planDay) {
      setSelectedDayId(ui.planDay);
      const found = [...PLAN.days, ...(PLAN.careerDays || []), ...(PLAN.optionalDays || [])].find(d => d.id === ui.planDay);
      if (found?.track === 'career') setSelectedScope({ kind: 'career', stageId: 'interview' });
      else if (found?.blockId) setSelectedScope({ kind: 'block', blockId: found.blockId });
      else if (found?.stageId) setSelectedScope({ kind: 'stage', stageId: found.stageId });
    } else if (ui.stage) {
      if (ui.stage === 'interview') setSelectedScope({ kind: 'career', stageId: 'interview' });
      else setSelectedScope({ kind: 'stage', stageId: ui.stage });
      if (ui.planTab && ui.planTab !== 'sessions') setInspTab('gate');
    }
  }, [ui.stage, ui.planDay, ui.planTab]);

  const selectBlock = blk => {
    setSelectedScope({ kind: 'block', blockId: blk.id });
    setInspTab('sessions');
    const dayById = new Map(PLAN.days.map(d => [d.id, d]));
    const items = blk.ids.map(id => dayById.get(id)).filter(Boolean);
    const curOrFirst = items.find(d => d.id === current?.id) || items.find(d => !isDone(d)) || items[0];
    if (curOrFirst) setSelectedDayId(curOrFirst.id);
  };

  const selectDay = day => {
    setSelectedDayId(day.id);
    if (day.track === 'career') setSelectedScope({ kind: 'career', stageId: 'interview' });
    else if (day.blockId) setSelectedScope({ kind: 'block', blockId: day.blockId });
    else if (day.isBuffer) setSelectedScope({ kind: 'buffers' });
    else if (day.stageId) setSelectedScope({ kind: 'stage', stageId: day.stageId });
  };

  const selectStage = s => {
    if (s.id === 'interview') setSelectedScope({ kind: 'career', stageId: 'interview' });
    else setSelectedScope({ kind: 'stage', stageId: s.id });
    const stDay = s.days.find(d => d.id === current?.id) || s.days.find(d => !isDone(d)) || s.days[0];
    if (stDay) setSelectedDayId(stDay.id);
  };

  const selectCareer = () => {
    setSelectedScope({ kind: 'career', stageId: 'interview' });
    setInspTab('sessions');
    const c = (PLAN.careerDays || []).find(d => !isDone(d)) || PLAN.careerDays?.[0];
    if (c) setSelectedDayId(c.id);
  };

  const jumpToToday = () => {
    const targetDay = current || PLAN.days[0];
    if (targetDay) {
      selectDay(targetDay);
      setInspTab('sessions');
    }
    const td = parse(now);
    setYm({ year: td.getFullYear(), month: td.getMonth() });
    setSelectedDate(now);
  };

  const shiftMonth = delta => {
    const nd = new Date(ym.year, ym.month + delta, 1);
    setYm({ year: nd.getFullYear(), month: nd.getMonth() });
  };

  const goCalToday = () => {
    const td = parse(now);
    setYm({ year: td.getFullYear(), month: td.getMonth() });
    setSelectedDate(now);
  };

  // Resolve Inspector Items & Stage Context
  const dayById = new Map(PLAN.days.map(d => [d.id, d]));
  let inspectorTitle = '';
  let inspectorDays = [];
  let inspectorStageId = null;

  if (selectedScope.kind === 'block') {
    const blk = PLAN.blocks?.find(b => b.id === selectedScope.blockId);
    const items = blk ? blk.ids.map(id => dayById.get(id)).filter(Boolean) : [];
    inspectorTitle = blk ? `${blk.id}: ${isAr() ? (blk.labelAr || blk.label) : blk.label}` : '';
    inspectorDays = items;
    inspectorStageId = items[0]?.stageId || null;
  } else if (selectedScope.kind === 'career') {
    inspectorTitle = tr('Parallel Career Track', 'المسار المهني الموازي');
    inspectorDays = PLAN.careerDays || [];
    inspectorStageId = 'interview';
  } else if (selectedScope.kind === 'buffers') {
    inspectorTitle = tr('Buffer & Review Days', 'أيام المراجعة والتعويض');
    inspectorDays = PLAN.days.filter(d => d.isBuffer);
    inspectorStageId = current?.stageId || 'cpp';
  } else {
    const st = stages.find(s => s.id === selectedScope.stageId) || stages[0];
    inspectorTitle = st ? st.title : '';
    inspectorDays = st?.days || [];
    inspectorStageId = st?.id || null;
  }

  const activeStage = stages.find(s => s.id === inspectorStageId) || stages[0];
  const filteredInspDays = inspectorDays
    .map(d => locDay(d))
    .filter(d => statusFilter === 'all' || (statusFilter === 'completed' ? isDone(d) : !isDone(d)));
  const optionalForStage = inspectorStageId ? PLAN.optionalDays.filter(d => d.stageId === inspectorStageId) : [];
  const outcomePair = activeStage && STAGE_OUTCOMES[activeStage.id]?.(activeStage);

  const previewInfo = selectedDayId ? sessionInfo(PLAN, state, selectedDayId, now) : null;
  const previewSrc = previewInfo ? sessionSource(previewInfo.day) : null;
  const weeklyDays = studyWeekdays(state.settings).length || 6;
  const weeklyCoreH = weeklyDays * 3;
  const weeklyExtraH = Math.max(0, 24 - weeklyCoreH);
  const res = q.trim() ? searchPlan(PLAN, state, q, now) : null;

  return (
    <Page title={tr('Plan', 'الخطة')} full raw onAvatar={openAccount} data-testid="plan">
      <div class="plan-shell">
        {/* 44px macOS Plan Toolbar */}
        <header class="mac-toolbar plan-toolbar">
          <div class="mac-toolbar-group">
            <div class="mac-seg" role="tablist" aria-label={tr('Plan view', 'عرض الخطة')}>
              <button
                type="button"
                role="tab"
                aria-selected={view === 'gantt'}
                class={'mac-seg-btn' + (view === 'gantt' ? ' is-active' : '')}
                onClick={() => setView('gantt')}
              >
                <Icon name="plan" size={14} />
                <span>{tr('Gantt Timeline', 'المخطط الزمني')}</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={view === 'calendar'}
                class={'mac-seg-btn' + (view === 'calendar' ? ' is-active' : '')}
                onClick={() => setView('calendar')}
              >
                <Icon name="clock" size={14} />
                <span>{tr('Calendar', 'التقويم')}</span>
              </button>
            </div>

            <div class="plan-filter-wrap">
              <SearchField
                value={q}
                onInput={setQ}
                placeholder={tr('Filter…', 'ابحث...')}
                data-testid="plan-search"
              />
            </div>
          </div>

          <div class="mac-toolbar-group">
            <span class="plan-cadence num">
              {tr(`${AR(weeklyCoreH)}h/wk core + ${AR(weeklyExtraH)}h career & reviews`, `${AR(weeklyCoreH)} س/أسبوع أساسي + ${AR(weeklyExtraH)} س مهني ومراجعات`)}
            </span>
            <Button size="sm" variant="secondary" onClick={jumpToToday}>
              {tr('Jump to Today', 'اذهب لليوم')}
            </Button>
          </div>
        </header>

        {/* Split Workspace: Canvas + Docked Right Inspector */}
        <div class="plan-workspace">
          <main class="plan-canvas">
            {/* Compact stage selector strip for quick navigation across all 9 stages */}
            <div class="plan-stage-strip" data-testid="plan-stage-nav" aria-label={tr('Stages', 'المراحل')}>
              {stages.map((s, idx) => {
                const isActive = (selectedScope.kind === 'stage' && selectedScope.stageId === s.id)
                  || (selectedScope.kind === 'career' && s.id === 'interview')
                  || (selectedScope.kind === 'block' && inspectorStageId === s.id);
                return (
                  <button
                    key={s.id}
                    type="button"
                    data-stage={s.id}
                    class={'plan-stage-pill' + (isActive ? ' is-active' : '') + (s.passed ? ' is-passed' : '')}
                    onClick={() => selectStage(s)}
                  >
                    <span class="psp-num num">{s.passed ? '✓' : AR(idx + 1)}</span>
                    <span class="psp-name"><Bx t={s.title} /></span>
                    <span class="psp-pct num">{`${AR(s.completed)}/${AR(s.days.length)}`}</span>
                  </button>
                );
              })}
              <span class="plan-totals-chip num">
                {tr(`${AR(completed)}/${AR(total)} done · ${AR(problemsSolved)} solved · ${AR(passedStages)}/${AR(stages.length)} stages`, `${AR(completed)}/${AR(total)} مكتمل · ${AR(problemsSolved)} مسألة · ${AR(passedStages)}/${AR(stages.length)} مراحل`)}
              </span>
            </div>

            {res ? (
              <div class="plan-search-results">
                {res.count > 0 ? res.groups.map(g => (
                  <section key={g.stage.id} class="psr-group">
                    <h3 class="psr-head"><Bx t={g.stage.title} /></h3>
                    <div class="psr-list">
                      {g.lessons.map(d => (
                        <QuietSessionRow
                          key={d.id}
                          day={locDay(d)}
                          done={isDone(d)}
                          current={current?.id === d.id}
                          selected={selectedDayId === d.id}
                          date={dates[d.day]}
                          onSelect={selectDay}
                        />
                      ))}
                      {g.sources.map(src => (
                        <button
                          key={src.title}
                          type="button"
                          class="insp-row"
                          onClick={() => { setQ(''); selectStage(g.stage); setInspTab('gate'); }}
                        >
                          <span class="insp-status"><Icon name="read" size={13} /></span>
                          <span class="insp-row-title"><Bx t={src.title} /></span>
                          <span class="insp-row-date">{src.scope}</span>
                        </button>
                      ))}
                    </div>
                  </section>
                )) : (
                  <EmptyState
                    icon="search"
                    title={tr('No results', 'مفيش نتيجة')}
                    text={tr('Try another word in English or Arabic.', 'جرّب كلمة تانية بالعربي أو الإنجليزي.')}
                    action={<Button variant="secondary" onClick={() => setQ('')}>{tr('Clear filter', 'مسح البحث')}</Button>}
                  />
                )}
              </div>
            ) : view === 'gantt' ? (
              <PlanGantt
                plan={PLAN}
                dates={dates}
                doneFn={isDone}
                current={current}
                career={career}
                now={now}
                selectedBlockId={selectedScope.kind === 'block' ? selectedScope.blockId : null}
                selectedDayId={selectedDayId}
                onSelectBlock={selectBlock}
                onSelectDay={selectDay}
                onSelectCareer={selectCareer}
              />
            ) : (
              <PlanCalendarPane
                state={state}
                dates={dates}
                now={now}
                ym={ym}
                onShiftMonth={shiftMonth}
                onGoToday={goCalToday}
                selectedDate={selectedDate}
                selectedDayId={selectedDayId}
                onPickDate={c => {
                  setSelectedDate(c.date);
                  if (!c.inMonth) {
                    const pd = parse(c.date);
                    setYm({ year: pd.getFullYear(), month: pd.getMonth() });
                  }
                  if (c.sessions[0]) selectDay(c.sessions[0].day);
                }}
                onPickSession={(c, day) => {
                  setSelectedDate(c.date);
                  selectDay(day);
                }}
              />
            )}

            <p class="plan-cadence-foot num">
              {tr(
                `${AR(mainTotal)} main + ${AR(bufferTotal)} buffer days · ${AR(career.total)} Saturday career tasks · ${AR(PLAN.optionalDays.length)} optional deep dives`,
                `${AR(mainTotal)} جلسة أساسية + ${AR(bufferTotal)} يوم مراجعة وتعويض · ${AR(career.total)} مهمة مهنية بالسبت · ${AR(PLAN.optionalDays.length)} جلسة اختيارية`
              )}
            </p>
          </main>

          {/* Docked Right Inspector */}
          <aside class="plan-inspector" aria-label={tr('Block and session inspector', 'فاحص المرحلة والجلسات')}>
            <div class="insp-head">
              <div class="insp-head-top">
                <h2 class="insp-title editorial">
                  <Bx t={inspectorTitle} />{' '}
                  <span class="insp-count num">({AR(inspectorDays.length)} {tr('sessions', 'جلسة')})</span>
                </h2>
              </div>
              <div class="insp-controls">
                <div class="insp-subtabs" role="tablist">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={inspTab === 'sessions'}
                    class={'insp-subtab' + (inspTab === 'sessions' ? ' is-active' : '')}
                    onClick={() => setInspTab('sessions')}
                  >
                    {tr('Sessions', 'الجلسات')}
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={inspTab === 'gate'}
                    class={'insp-subtab' + (inspTab === 'gate' ? ' is-active' : '')}
                    onClick={() => setInspTab('gate')}
                  >
                    {tr('Sources & Gate', 'المصادر والإتقان')}
                    {activeStage?.passed && <span class="insp-pass-dot" aria-hidden="true">✓</span>}
                  </button>
                </div>
                {inspTab === 'sessions' && (
                  <div class="insp-filters">
                    {[
                      ['all', tr('All', 'الكل')],
                      ['remaining', tr('Left', 'متبقي')],
                      ['completed', tr('Done', 'مكتمل')],
                    ].map(([fid, flbl]) => (
                      <button
                        key={fid}
                        type="button"
                        class={'insp-fbtn' + (statusFilter === fid ? ' is-active' : '')}
                        onClick={() => setStatusFilter(fid)}
                      >
                        {flbl}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div class="insp-body" data-testid="session-list">
              {inspTab === 'sessions' ? (
                <>
                  {filteredInspDays.length > 0 ? filteredInspDays.map(d => (
                    <QuietSessionRow
                      key={d.id}
                      day={d}
                      done={isDone(d)}
                      current={current?.id === d.id}
                      selected={selectedDayId === d.id}
                      date={dates[d.day]}
                      onSelect={day => setSelectedDayId(day.id)}
                    />
                  )) : (
                    <p class="insp-empty">{tr('No sessions match this filter.', 'لا توجد جلسات تطابق التصفية.')}</p>
                  )}

                  {optionalForStage.length > 0 && (
                    <details class="insp-optional">
                      <summary>
                        <span>{tr(`Optional extensions (${AR(optionalForStage.length)})`, `توسعات اختيارية (${AR(optionalForStage.length)})`)}</span>
                        <Icon name="chevron" size={14} />
                      </summary>
                      <div class="insp-optional-list">
                        {optionalForStage.map(od => (
                          <QuietSessionRow
                            key={od.id}
                            day={locDay(od)}
                            done={isDone(od)}
                            current={false}
                            selected={selectedDayId === od.id}
                            date={null}
                            onSelect={day => setSelectedDayId(day.id)}
                          />
                        ))}
                      </div>
                    </details>
                  )}
                </>
              ) : activeStage ? (
                <div class="insp-gate-wrap">
                  {outcomePair && (
                    <div class="insp-outcome">
                      <h4>{tr('Stage Outcome', 'إنجازات المرحلة')}</h4>
                      <p><Bx t={tr(outcomePair[0], outcomePair[1])} /></p>
                    </div>
                  )}
                  <Gate stage={activeStage} state={state} />
                  {activeStage.sources?.length > 0 && (
                    <section class="insp-sources">
                      <h4>{tr('References & Scope', 'المصادر والنطاق')}</h4>
                      {activeStage.sources.map(s => (
                        <details class="insp-source-item" key={s.title}>
                          <summary>
                            <span><Bx t={s.title} /></span>
                            <Icon name="chevron" size={13} />
                          </summary>
                          <div class="insp-source-body">
                            <p class="insp-src-scope"><Bx t={s.scope} /></p>
                            {s.why && <p><Bx t={s.why} /></p>}
                            {s.url && (
                              <a href={s.url} target="_blank" rel="noopener noreferrer">
                                {tr('Open source ↗', 'افتح المصدر ↗')}
                              </a>
                            )}
                          </div>
                        </details>
                      ))}
                    </section>
                  )}
                </div>
              ) : null}
            </div>

            {/* Pinned Bottom Session Preview */}
            {previewInfo && (
              <div class="insp-preview" data-testid="session-preview">
                <div class="insp-prev-head">
                  <div class="insp-prev-title">
                    <span class="insp-prev-num num">
                      {previewInfo.optional
                        ? tr('Optional', 'اختياري')
                        : previewInfo.isCareer
                          ? `C${AR(previewInfo.day.careerIndex)}`
                          : previewInfo.day.isBuffer
                            ? `B${AR(previewInfo.day.bufferIndex)}`
                            : `#${AR(previewInfo.day.sequence || previewInfo.day.day)}`}
                    </span>{' '}
                    <Bx t={previewInfo.day.title} />
                  </div>
                  <div class="insp-prev-nav">
                    <button
                      type="button"
                      disabled={!previewInfo.prev}
                      aria-label={tr('Previous Session', 'الجلسة السابقة')}
                      onClick={() => previewInfo.prev && selectDay(previewInfo.prev)}
                    >‹</button>
                    <button
                      type="button"
                      disabled={!previewInfo.next}
                      aria-label={tr('Next Session', 'الجلسة التالية')}
                      onClick={() => previewInfo.next && selectDay(previewInfo.next)}
                    >›</button>
                  </div>
                </div>

                {previewSrc && (
                  <div class="insp-prev-sec">
                    <span class="insp-prev-lbl">{tr('Sources:', 'المصادر:')}</span>
                    <span class="insp-prev-val"><Bx t={previewSrc} /></span>
                  </div>
                )}

                {previewInfo.problems.length > 0 && (
                  <div class="insp-prev-sec">
                    <span class="insp-prev-lbl">{tr('Problems:', 'المسائل:')}</span>
                    <ul class="insp-prev-probs">
                      {previewInfo.problems.map(p => (
                        <li key={p.key}>
                          <a href={p.url} target="_blank" rel="noopener noreferrer">
                            <Bx t={(p.src === 'cf' ? `CF ${p.id} — ` : '') + p.name} />
                          </a>
                          {p.src === 'lc' && (
                            <button
                              type="button"
                              class="insp-code-btn"
                              title={tr('Open in Code Studio', 'افتح في ستوديو الكود')}
                              onClick={() => setUi({ screen: 'practice', interview: false, lab: false, code: true, codeSlug: p.id })}
                            >
                              {'</>'}
                            </button>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {(previewInfo.goal || previewInfo.learn || previewInfo.widget) && (
                  <details class="insp-prev-more">
                    <summary>{tr('Goal & Session Notes', 'الهدف وتفاصيل الجلسة')}</summary>
                    <div class="insp-prev-more-body">
                      {previewInfo.goal && <p><Bx t={previewInfo.goal} /></p>}
                      {previewInfo.learn && <p><Bx t={previewInfo.learn} /></p>}
                      {previewInfo.widget && <WidgetHost id={previewInfo.widget} />}
                    </div>
                  </details>
                )}

                <Button
                  variant="primary"
                  block
                  onClick={() => study(previewInfo.day)}
                >
                  {previewInfo.done
                    ? tr('Review in Study', 'راجع في المذاكرة')
                    : previewInfo.progress[0] > 0
                      ? tr('Continue in Study', 'كمّل المذاكرة')
                      : tr('Open in Study', 'افتح في المذاكرة')} {isAr() ? '←' : '→'}
                </Button>
              </div>
            )}
          </aside>
        </div>
      </div>
    </Page>
  );
}
