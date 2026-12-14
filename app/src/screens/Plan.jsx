// Plan tab: stages list -> stage page (sessions by week / sources / mastery) -> session preview. A push stack on the hash router.
import { useEffect, useState } from 'preact/hooks';
import { createPortal } from 'preact/compat';
import { useStore, update, ui, setUi } from '../sync/store.js';
import { PLAN } from '../lib/game.js';
import { planView, stageSessions, sessionInfo, searchPlan, editAssessment, dayProblemProgress, monthCalendar } from '../game/views.js';
import { studyWeekdays } from '../game/plan.js';
import { parse } from '../game/dates.js';
import { AR, Bx, Icon, fmtDate, mins } from '../lib/ui.jsx';
import { dir, isAr, tr } from '../lib/i18n.js';
import { Page, Card, Button, ListSection, ListRow, ProgressRing, Badge, EmptyState, SegmentedControl, SearchField, BackButton, RouteView, Frac, Sheet } from '../ui/index.js';
import { WidgetHost } from '../lab/widgets/WidgetHost.jsx';
import { Menu } from '../ui/extra.jsx';
import { goBack, openAccount } from '../ui/router.js';
import { planDepth } from '../ui/routes.js';
import '../ui/plan.css';

const study = (day, step = null) => setUi({ screen: 'study', viewDay: day.day, step });
const openDay = day => setUi({ stage: day.stageId, planDay: day.id });
const weekLabel = g => {
  if (!g.from) return tr(`Week ${AR(g.week)}`, `الأسبوع ${AR(g.week)}`);
  const d = x => fmtDate(x, { day: 'numeric' }), m = fmtDate(g.to, { month: 'long' });
  return tr(
    `Week ${AR(g.week)} · ${m} ${g.from === g.to ? d(g.from) : d(g.from) + '–' + d(g.to)}`,
    `الأسبوع ${AR(g.week)} · ${g.from === g.to ? d(g.from) : d(g.from) + '–' + d(g.to)} ${m}`,
  );
};
const sessionSub = (r, extra) => [extra, r.date ? fmtDate(r.date, { weekday: 'short', day: 'numeric', month: 'short' }) : null, !r.done && r.progress[0] ? <Frac a={AR(r.progress[0])} b={AR(r.progress[1])} /> : null];

const SOURCE_RULES = [
  [/^Weiss\b/i, s => { const m = s.match(/chapter\s*([\d.\-–]+)/i); return m ? `Weiss · Ch ${m[1]}` : 'Weiss'; }],
  [/^CPH\b/i, s => { const m = s.match(/chapter\s*([\d.\-–]+)/i); return m ? `CPH · Ch ${m[1]}` : 'CPH'; }],
  [/^DDIA\b/i, s => { const m = s.match(/(?:chapters?|الفصول)\s*([\d.\-–]+)/i); return m ? `DDIA 2e · Ch ${m[1]}` : 'DDIA 2e'; }],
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
  if (day.read?.length) {
    const first = day.read[0];
    const label = first.book === 'lafore' ? 'Lafore' : first.book === 'modern' ? 'Modern C++' : first.book;
    const m = `${first.start || ''} ${first.stop || ''}`.match(/(?:الفصل|Chapter)\s*(\d+)/i);
    return m ? `${label} · Ch ${Number(m[1])}` : label;
  }
  const r = day.lesson?.resources?.[0]?.title;
  if (!r) return day.kind === 'project' ? 'Project' : day.kind === 'practice' ? 'Practice' : day.kind === 'review' ? 'Review' : null;
  for (const [re, fn] of SOURCE_RULES) if (re.test(r)) return fn(r);
  return r.split(/[:(—–]/)[0].trim().slice(0, 28);
}

function ProblemBar({ solved = 0, total = 0, compact = false, wide = false, label }) {
  if (!total) return null;
  const pct = Math.min(100, Math.round((solved / total) * 100));
  const stateClass = solved >= total ? ' done' : solved > 0 ? ' active' : '';
  return <span class={'pbar' + (compact ? ' compact' : '') + (wide ? ' wide' : '') + stateClass} aria-label={tr(`Problems progress: ${solved} of ${total}`, `تقدم المسائل: ${solved} من ${total}`)} title={tr(`Problems: ${solved}/${total}`, `المسائل: ${solved}/${total}`)}>
    {label && <span class="pbar-label">{label}</span>}
    <span class="pbar-track" aria-hidden="true"><span class="pbar-fill" style={{ width: `${pct}%` }} /></span>
    <span class="pbar-num num" dir="ltr"><Icon name="solve" size={12} />{AR(solved)}/{AR(total)}</span>
  </span>;
}

function SessionRow({ day, done, progress, problems, date, current, optional, subtitle }) {
  const r = { done, progress: progress || [0, 0], date };
  const src = sessionSource(day);
  const videos = (day.lesson?.resources || []).filter(res => res.kind === 'youtube' || /(?:youtu\.be\/|youtube\.com\/watch\?v=)/.test(res.url || '')).length;
  const p = problems || [0, 0];
  const hasProblems = p[1] > 0;
  const badges = (src || videos > 0 || hasProblems || (current && !done)) ? <span class="session-badges">
    {current && !done && <Badge tone="tint">{tr('Current', 'الحالية')}</Badge>}
    {videos > 0 && <span class="badge session-video" dir="ltr" title={tr(`${videos} companion video${videos > 1 ? 's' : ''}`, `${AR(videos)} فيديو مكمّل`)}>▶ {AR(videos)}</span>}
    {src && <span class="badge session-source" dir="ltr" title={src}>{src}</span>}
    {hasProblems && <ProblemBar solved={p[0]} total={p[1]} compact />}
  </span> : null;
  return <ListRow hitClass={'plan-day' + (current ? ' current' : '') + (done ? ' complete' : '')} data-day={day.day} data-optional={optional ? 'true' : undefined}
    leading={<span class={'day-no num' + (done ? ' done' : '')}>{done ? <Icon name="check" size={16} /> : day.sequence ? AR(day.sequence) : '—'}</span>}
    title={<Bx t={day.title} />} subtitle={subtitle || sessionSub(r, optional ? tr('Optional extension', 'توسعة اختيارية') : null)}
    value={badges} chevron onClick={() => openDay(day)} />;
}

/* ---------------------------------------------------------------- root */
const shortSource = t => {
  const s = String(t || '').replace(/\s*\(.*?\)\s*/g, '').split(/[:—–]/)[0].trim();
  const base = s.split(',')[0].trim();
  return base.length > 26 ? base.slice(0, 25) + '…' : base;
};
const stageMilestone = id => (id === 'algorithms' ? tr('Unlocks Weekly Mocks', 'تفتح الـ Mocks الأسبوعية') : id === 'lld' ? tr('Unlocks Story Bank & CV', 'تفتح بنك القصص والـ CV') : null);
const STAGE_OUTCOMES = {
  cpp: [
    "You'll build rock-solid C++ syntax & STL fluency from scratch (types, loops, structs, functions, references, classes, arrays, strings, inheritance, pointers & new/delete, virtual, templates, vector/set/map/comparators, auto/range-for, RAII, smart pointers, lambdas, sanitizers), ship a Library Management System, and solve 48 core problems.",
    'هتكون بنيت أساس C++ Syntax وSTL كامل من الصفر (Types, Loops, Structs, Functions, References, Classes, Inheritance, Arrays, Strings, Pointers, Virtual, Templates, vector/set/map/comparators, auto/range-for, RAII, Smart Pointers, Lambdas)، وبنيت مشروع المكتبة، وحليت 48 مسألة.',
  ],
  ds: [
    "You'll master every core interview data structure (hashing, two pointers, sliding window, stacks, binary search, linked lists/LRU, trees, heaps, tries, mergesort/quickselect, Union-Find/DSU, graphs) reaching 128 core problems.",
    'هتكون أتقنت كل هياكل البيانات الأساسية للمقابلات (Hashing, Two Pointers, Sliding Window, Stacks, Binary Search, Linked Lists/LRU, Trees, Heaps, Tries, Mergesort/Quickselect, Union-Find, Graphs) ووصلت لـ 128 مسألة.',
  ],
  algorithms: [
    "You'll command every high-ROI interview pattern (Backtracking, Greedy, Intervals, 1D/2D DP, Graphs, Dijkstra, Advanced Graphs, Tree LCA/Diameter, Topo Sort, Bits) crossing 214 core problems at strong LeetCode Medium/Hard level.",
    'هتكون متمكن من كل أنماط المقابلات المهمة (Backtracking, Greedy, Intervals, 1D/2D DP, Graphs, Dijkstra, Advanced Graphs, Tree LCA, Topo Sort) وعدّيت 214 مسألة بمستوى قوي في LeetCode Medium وHard.',
  ],
  engineering: [
    "You'll lock down Git recovery, integration testing, HTTP/REST contracts, Cookies/Auth/CORS, Linux CLI, Docker + Compose, debugging, and GitHub Actions CI in 9 focused sessions (223 problems).",
    'هتكون ظبّطت Git recovery واختبارات الـ Integration وعقود HTTP/REST والـ Cookies/Auth/CORS وLinux CLI وDocker/Compose والـ Debugging وGitHub Actions CI في 9 جلسات مركّزة (223 مسألة).',
  ],
  design: [
    "You'll apply SOLID, Strategy, Observer, Decorator, Factory/DI, Adapter/Facade, State, and Domain Modeling to keep production code clean and extensible (232 problems).",
    'هتكون بتطبق SOLID وأهم الـ Design Patterns (Strategy, Observer, Decorator, Factory, Adapter, State) والـ Domain Modeling لبناء كود نظيف وقابل للتوسع (232 مسألة).',
  ],
  systems: [
    "You'll master SQL indexing/EXPLAIN, transactions/locking, OSTEP concurrency, TCP/IP/DNS/HTTP/TLS, DDIA core + Schema Evolution + Martin Kleppmann's lectures + Alex Xu designs (Rate Limiter, Consistent Hashing, KV Store, URL Shortener, Notifications, News Feed, Chat, Autocomplete), reaching 270 core problems.",
    'هتكون أتقنت SQL Indexes/EXPLAIN والمعاملات والأقفال وTCP/IP/DNS/HTTP/TLS وDDIA وتطور الـ Schema ومحاضرات Kleppmann وأهم تصاميم Alex Xu (Rate Limiter, Consistent Hashing, KV Store, URL Shortener, Notifications, News Feed, Chat, Autocomplete) ووصلت لـ 270 مسألة.',
  ],
  lld: [
    "You'll be ready for Machine Coding & LLD rounds — designing thread-safe caches, rate limiters, parking lots, schedulers, pub/sub brokers, and booking engines with deadlock-free concurrency & async backpressure (286 problems).",
    'هتكون جاهز لجولات الـ LLD والـ Machine Coding — تصمم أنظمة متزامنة (Cache, Rate Limiter, Parking Lot, Scheduler, Pub/Sub, Booking Engine) بخلو من الـ deadlocks والـ data races (286 مسألة).',
  ],
  production: [
    "You'll ship a portfolio-grade distributed booking service with locking, idempotency, outbox, async workers/DLQ, circuit breakers, least-privilege security & audit logs, OpenTelemetry traces, k6 benchmarks, zero-downtime migrations, and a guardrailed/evaluated AI feature (303 problems).",
    'هتكون طلّعت مشروع Production متكامل (Distributed Booking Service) بـ Locking وIdempotency وOutbox وWorkers/DLQ وCircuit Breakers وأمان Least-Privilege وAudit Logs وOpenTelemetry وk6 وترقيات Zero-Downtime وميزة AI محمية بـ Guardrails وEvals (303 مسألة).',
  ],
  interview: [
    "You'll complete all 197 Zero-Gaps Relocation Sprint sessions & 321 core problems by July 31, 2027, with an international CV/LinkedIn, STAR story bank, Behavioral/Coding/Red-Team System Design mocks, project walkthrough, and an active relocation pipeline.",
    'هتكون أنهيت الـ 197 جلسة و321 مسألة أساسية بدون أي فجوات بحلول 31 يوليو 2027، بـ CV وLinkedIn عالمي وبنك قصص STAR وMocks كاملة وعرض مشروعك وخط تقديم فعلي على شركات الـ Relocation.',
  ],
};
const stageOutcome = id => (STAGE_OUTCOMES[id] ? tr(STAGE_OUTCOMES[id][0], STAGE_OUTCOMES[id][1]) : null);
const fmtSpanDate = (from, to) => {
  if (!from || !to) return null;
  const f = fmtDate(from, { month: 'short', year: 'numeric' });
  const t = fmtDate(to, { month: 'short', year: 'numeric' });
  return f === t ? f : `${f} – ${t}`;
};

function PlanTimeline({ stages, current, total, completed, problemsTotal, planStart, planFinish, totalWeeks, daysPerWeek }) {
  const arrow = isAr() ? ' ← ' : ' → ';
  const span = planStart && planFinish ? `${fmtDate(planStart, { month: 'short', day: 'numeric', year: 'numeric' })}${arrow}${fmtDate(planFinish, { month: 'short', day: 'numeric', year: 'numeric' })}` : null;
  const openStage = id => setUi({ stage: id, planDay: null, planTab: 'sessions' });
  return <section class="tl-wrap" aria-label={tr('Roadmap timeline', 'المخطط الزمني للخطة')}>
    <Card class="tl-horizon">
      <div class="tl-horizon-top">
        <div>
          <p class="hero-kicker">{tr('Roadmap Horizon', 'الأفق الزمني للخطة')}</p>
          {span && <p class="tl-horizon-dates">{span}</p>}
        </div>
        <div class="tl-horizon-stats">
          <span><b class="num">{AR(totalWeeks)}</b> {tr('wks', 'أسبوع')}</span>
          <span><b class="num">{AR(total)}</b> {tr('sessions', 'جلسة')}</span>
          <span><b class="num">{AR(problemsTotal)}</b> {tr('problems', 'مسألة')}</span>
        </div>
      </div>
      <div class="tl-segbar" role="group" aria-label={tr('Stages proportion across the roadmap', 'توزيع المراحل على الخطة')}>
        {stages.map((s, i) => {
          const isCur = s.id === current?.stageId;
          return <button key={s.id} type="button" class={'tl-seg' + (s.passed ? ' is-done' : isCur ? ' is-current' : '')} style={{ flex: Math.max(1, s.days.length) }}
            title={`${i + 1}. ${s.title} (${s.completed}/${s.days.length})`} aria-label={`${s.title}: ${s.completed}/${s.days.length}`}
            onClick={() => openStage(s.id)}>
            <span class="tl-seg-fill" style={{ width: `${s.percent}%` }} />
          </button>;
        })}
      </div>
      <div class="tl-horizon-sub">
        <span>{tr(`${AR(completed)}/${AR(total)} sessions completed`, `أنجزت ${AR(completed)} من ${AR(total)} جلسة`)}</span>
        <span>{daysPerWeek >= 6 ? tr('Relocation Sprint: 6 days/wk · 24 hrs/wk', 'خطة السفر: 6 أيام/أسبوع · 24 ساعة/أسبوع') : tr(`Pace: ${AR(daysPerWeek)} days/wk · 3 hrs/day`, `الإيقاع: ${AR(daysPerWeek)} أيام/أسبوع · 3 ساعات/يوم`)}</span>
      </div>
    </Card>

    <ol class="tl-rail" data-testid="plan-stage-nav">
      {stages.map((s, i) => {
        const isCur = s.id === current?.stageId;
        const milestone = stageMilestone(s.id);
        const outcome = stageOutcome(s.id);
        const dateSpan = fmtSpanDate(s.dateFrom, s.dateTo);
        const weekTag = s.weekFrom === s.weekTo ? tr(`W${AR(s.weekFrom)}`, `أ${AR(s.weekFrom)}`) : tr(`W${AR(s.weekFrom)}–W${AR(s.weekTo)}`, `أ${AR(s.weekFrom)}–أ${AR(s.weekTo)}`);
        return <li key={s.id} class={'tl-item' + (s.passed ? ' is-done' : '') + (isCur ? ' is-current' : '')} data-stage={s.id}>
          <span class="tl-line" aria-hidden="true" />
          <span class="tl-node num" aria-hidden="true">{s.passed ? <Icon name="check" size={16} /> : AR(i + 1)}</span>
          <button type="button" class="tl-card" onClick={() => openStage(s.id)}>
            <div class="tl-card-head">
              <div class="tl-card-titles">
                <span class="tl-meta-row">
                  <span class="tl-week num" dir="ltr">{weekTag}</span>
                  {dateSpan && <span class="tl-dates">{dateSpan}</span>}
                  {isCur && <Badge tone="tint">{tr('Current', 'الحالية')}</Badge>}
                  {s.passed && <Badge tone="green">{tr('Mastery Passed', 'اجتزتها')}</Badge>}
                  {milestone && <Badge tone="orange">{milestone}</Badge>}
                </span>
                <h3><Bx t={s.title} /></h3>
              </div>
              <Icon name="chevron" size={16} class="row-chev" />
            </div>
            {s.goal && <p class="tl-goal"><Bx t={s.goal} /></p>}
            {outcome && <p class="tl-outcome"><b>{tr('When finished:', 'بعد ما تخلّصها:')}</b> <Bx t={outcome} /></p>}
            {s.sources?.length > 0 && <div class="tl-sources">{s.sources.slice(0, 4).map(src => <span key={src.title} class="tl-src" dir="ltr">{shortSource(src.title)}</span>)}</div>}
            <div class="tl-foot">
              <span class="tl-sess-prog">
                <span class="tl-sess-track" aria-hidden="true"><span class="tl-sess-fill" style={{ width: `${s.percent}%` }} /></span>
                <span class="num">{AR(s.completed)}/{AR(s.days.length)}</span>
                <span class="tl-pct num">({AR(s.percent)}%)</span>
              </span>
              <ProblemBar solved={s.problemsSolved} total={s.problemsTotal} compact />
            </div>
          </button>
        </li>;
      })}
    </ol>
  </section>;
}

function PlanCalendar({ state, current, dates, now }) {
  const initDate = now || dates[current?.day];
  const initD = parse(initDate);
  const [ym, setYm] = useState(() => ({ year: initD.getFullYear(), month: initD.getMonth() }));
  const [selected, setSelected] = useState(initDate);
  const [full, setFull] = useState(false);
  const [modalDayId, setModalDayId] = useState(null);
  const cal = monthCalendar(PLAN, state, { year: ym.year, month: ym.month, now });

  useEffect(() => {
    if (!full) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = e => { if (e.key === 'Escape' && !modalDayId) setFull(false); };
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = prevOverflow; window.removeEventListener('keydown', onKey); };
  }, [full, modalDayId]);

  const shiftMonth = delta => {
    const nd = new Date(ym.year, ym.month + delta, 1);
    const nextYm = { year: nd.getFullYear(), month: nd.getMonth() };
    const nextCal = monthCalendar(PLAN, state, { ...nextYm, now });
    const inNow = nextCal.cells.find(c => c.date === now && c.inMonth);
    const firstSess = nextCal.cells.find(c => c.inMonth && c.sessions.length > 0);
    const firstDay = nextCal.cells.find(c => c.inMonth);
    setYm(nextYm);
    setSelected((inNow || firstSess || firstDay)?.date || now);
  };

  const goToday = () => {
    const td = parse(now);
    setYm({ year: td.getFullYear(), month: td.getMonth() });
    setSelected(now);
  };

  const pickCell = c => {
    setSelected(c.date);
    if (!c.inMonth) {
      const pd = parse(c.date);
      setYm({ year: pd.getFullYear(), month: pd.getMonth() });
    }
  };

  const monthLabel = new Intl.DateTimeFormat(isAr() ? 'ar-EG' : 'en-US', { month: 'long', year: 'numeric' }).format(new Date(ym.year, ym.month, 1));
  const dows = tr(['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], ['أحد', 'اثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت']);
  const selCell = cal.cells.find(c => c.date === selected) || cal.cells.find(c => c.inMonth && c.sessions.length > 0) || cal.cells.find(c => c.inMonth);
  const modalInfo = modalDayId ? sessionInfo(PLAN, state, modalDayId, now) : null;
  const modalSrc = modalInfo ? sessionSource(modalInfo.day) : null;
  const modalVideos = (modalInfo?.resources || []).filter(r => r.kind === 'youtube' || /(?:youtu\.be\/|youtube\.com\/watch\?v=)/.test(r.url || '')).length;
  const modalProblems = modalInfo?.day ? dayProblemProgress(modalInfo.day, state.days?.[modalInfo.day.day]) : [0, 0];

  const calEl = <section class={'cal-wrap' + (full ? ' is-fullscreen' : '')} data-testid="plan-calendar" aria-label={tr('Study calendar', 'تقويم المذاكرة')}>
    <Card class="cal-bar">
      <div class="cal-bar-copy">
        <h2 class="cal-title">{monthLabel}</h2>
        <p class="cal-sub">{tr(`${AR(cal.monthDone)}/${AR(cal.monthSessions)} sessions`, `${AR(cal.monthDone)}/${AR(cal.monthSessions)} جلسة`)}{cal.monthProblems > 0 ? ` · ${tr(`${AR(cal.monthProblemsSolved)}/${AR(cal.monthProblems)} problems`, `${AR(cal.monthProblemsSolved)}/${AR(cal.monthProblems)} مسألة`)}` : ''}</p>
      </div>
      <div class="cal-nav">
        <div class="cal-nav-group" dir="ltr">
          <Button variant="tinted" size="sm" onClick={() => shiftMonth(-1)} aria-label={tr('Previous month', 'الشهر السابق')}>‹</Button>
          <Button variant="tinted" size="sm" onClick={goToday}>{tr('Today', 'اليوم')}</Button>
          <Button variant="tinted" size="sm" onClick={() => shiftMonth(1)} aria-label={tr('Next month', 'الشهر التالي')}>›</Button>
        </div>
        <Button variant={full ? 'filled' : 'tinted'} size="sm" onClick={() => setFull(f => !f)} aria-pressed={full} title={full ? tr('Exit full screen', 'إغلاق ملء الشاشة') : tr('Full screen calendar', 'تكبير التقويم لملء الشاشة')}>
          {full ? tr('✕ Exit', '✕ إغلاق') : tr('⤢ Full', '⤢ ملء الشاشة')}
        </Button>
      </div>
    </Card>

    <Card class="cal-card">
      <div class="cal-dow" role="row">{dows.map((d, i) => <span key={i} role="columnheader">{d}</span>)}</div>
      <div class="cal-grid" role="grid">
        {cal.cells.map(c => {
          const hasSess = c.sessions.length > 0;
          const allDone = hasSess && c.sessions.every(s => s.done);
          const hasCur = c.sessions.some(s => s.isCurrent);
          const cls = [
            'cal-cell',
            !c.inMonth && 'is-out',
            c.isToday && 'is-today',
            c.date === selCell?.date && 'is-selected',
            c.isRest && !hasSess && 'is-rest',
            hasSess && 'has-session',
            allDone && 'is-done',
            hasCur && 'is-current',
          ].filter(Boolean).join(' ');
          return <div key={c.date} role="button" tabIndex={0} class={cls} onClick={() => pickCell(c)} onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pickCell(c); } }} aria-label={c.date} aria-pressed={c.date === selCell?.date}>
            <span class="cal-cell-top">
              <span class="cal-num num">{AR(c.dayNum)}</span>
              {allDone && <span class="cal-mark done" aria-hidden="true">✓</span>}
              {!allDone && hasCur && <span class="cal-mark cur" aria-hidden="true" />}
            </span>
            {c.sessions.slice(0, 2).map(s => <button key={s.day.id} type="button" class={'cal-chip' + (s.done ? ' done' : s.isCurrent ? ' cur' : '')} title={s.day.title} onClick={e => { e.stopPropagation(); pickCell(c); setModalDayId(s.day.id); }}>
              <b class="num">#{AR(s.day.sequence || s.day.day)}</b>
              <span class="cal-chip-t"><Bx t={s.day.title} /></span>
            </button>)}
          </div>;
        })}
      </div>
    </Card>

    {selCell && <Card class="cal-detail" data-testid="cal-detail">
      <div class="cal-detail-head">
        <p class="hero-kicker">{fmtDate(selCell.date, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</p>
        <span class="cal-detail-tags">
          {selCell.isToday && <Badge tone="tint">{tr('Today', 'اليوم')}</Badge>}
          {selCell.isRest && selCell.sessions.length === 0 && <Badge>{tr('Rest day', 'يوم راحة')}</Badge>}
        </span>
      </div>
      {selCell.sessions.length > 0 ? selCell.sessions.map(s => {
        const src = sessionSource(s.day);
        return <div key={s.day.id} class="cal-detail-item">
          <div class="cal-detail-copy">
            <small>{s.stage ? <><Bx t={s.stage.title} /> · </> : null}{tr(`Session ${AR(s.day.sequence || s.day.day)}`, `الجلسة ${AR(s.day.sequence || s.day.day)}`)}</small>
            <h3><Bx t={s.day.title} /></h3>
            <div class="cal-detail-meta">
              {s.done && <Badge tone="green">{tr('Completed', 'مكتملة')}</Badge>}
              {!s.done && s.isCurrent && <Badge tone="tint">{tr('Current', 'الحالية')}</Badge>}
              {s.videos > 0 && <span class="badge session-video" dir="ltr">▶ {AR(s.videos)}</span>}
              {src && <span class="badge session-source" dir="ltr">{src}</span>}
              {s.problems[1] > 0 && <ProblemBar solved={s.problems[0]} total={s.problems[1]} compact />}
            </div>
          </div>
          <div class="cal-detail-actions">
            <Button icon="play" onClick={() => { setFull(false); study(s.day); }}>{s.done ? tr('Review session', 'راجع الجلسة') : tr('Start session', 'ابدأ الجلسة')}</Button>
            <Button variant="tinted" onClick={() => setModalDayId(s.day.id)}>{tr('Details', 'التفاصيل')}</Button>
          </div>
        </div>;
      }) : <p class="cal-empty">{selCell.isRest ? tr('Rest day — recharge or review your notes lightly.', 'يوم راحة — استريح أو راجع ملاحظاتك بشكل خفيف.') : tr('No session scheduled on this date.', 'لا توجد جلسة مجدولة في هذا اليوم.')}</p>}
    </Card>}
  </section>;

  const modalEl = <Sheet open={Boolean(modalInfo)} onClose={() => setModalDayId(null)} variant="modal" title={modalInfo ? tr(`Session ${AR(modalInfo.day.sequence || modalInfo.day.day)}`, `الجلسة ${AR(modalInfo.day.sequence || modalInfo.day.day)}`) : ''}>
      {modalInfo && <div class="cal-modal" data-testid="cal-session-modal">
        <header class="cal-modal-head">
          <p class="hero-kicker"><Bx t={modalInfo.stage?.title} />{modalInfo.date && <> · <bdi dir={dir()}>{fmtDate(modalInfo.date, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</bdi></>}</p>
          <h2><Bx t={modalInfo.day.title} /></h2>
          {modalInfo.goal && <p class="cal-modal-goal"><Bx t={modalInfo.goal} /></p>}
          <div class="cal-modal-meta">
            {modalInfo.done ? <Badge tone="green">{tr('Tasks complete', 'أنهيت المهام')}</Badge> : modalInfo.progress[0] > 0 ? <Badge tone="tint">{tr(`${AR(modalInfo.progress[0])} of ${AR(modalInfo.progress[1])} tasks`, `${AR(modalInfo.progress[0])} من ${AR(modalInfo.progress[1])} مهام`)}</Badge> : null}
            {modalVideos > 0 && <span class="badge session-video" dir="ltr">▶ {AR(modalVideos)}</span>}
            {modalSrc && <span class="badge session-source" dir="ltr">{modalSrc}</span>}
            {modalProblems[1] > 0 && <ProblemBar solved={modalProblems[0]} total={modalProblems[1]} compact />}
          </div>
          <div class="cal-modal-actions">
            <Button icon="play" onClick={() => { setModalDayId(null); setFull(false); study(modalInfo.day); }}>{modalInfo.done ? tr('Review session', 'راجع الجلسة') : modalInfo.progress[0] > 0 ? tr('Continue session', 'كمّل الجلسة') : tr('Start session', 'ابدأ الجلسة')}</Button>
            <Button variant="tinted" onClick={() => { setModalDayId(null); setFull(false); openDay(modalInfo.day); }}>{tr('Open full page', 'فتح الصفحة كاملة')}</Button>
          </div>
        </header>

        {modalInfo.focus.length > 0 && <section class="cal-modal-sec"><h4>{tr('Focus', 'ركّز على')}</h4><ul>{modalInfo.focus.map((f, k) => <li key={k}><Bx t={f} /></li>)}</ul></section>}
        {modalInfo.learn && <section class="cal-modal-sec"><h4>{tr('Learn', 'افهم')}</h4><p><Bx t={modalInfo.learn} /></p></section>}
        {modalInfo.apply && <section class="cal-modal-sec"><h4>{tr('Apply', 'طبّق')}</h4><p><Bx t={modalInfo.apply} /></p></section>}
        {modalInfo.recall.length > 0 && <section class="cal-modal-sec"><h4>{tr('Recall', 'راجع من دماغك')}</h4><ul>{modalInfo.recall.map((r, k) => <li key={k}><Bx t={r} /></li>)}</ul></section>}
        {modalInfo.evidence && <section class="cal-modal-sec"><h4>{tr('Evidence', 'دليل الإنجاز')}</h4><p><Bx t={modalInfo.evidence} /></p></section>}
        {modalInfo.resources.length > 0 && <section class="cal-modal-sec"><h4>{tr('Resources', 'المصادر')}</h4><ul class="cal-modal-links">{modalInfo.resources.map((r, idx) => {
          const isYt = r.kind === 'youtube' || /(?:youtu\.be\/|youtube\.com\/watch\?v=)/.test(r.url || '');
          return <li key={r.url || idx}>
            {r.url ? <a href={r.url} target="_blank" rel="noopener noreferrer">{isYt ? '▶ ' : ''}<Bx t={r.title} /> ↗</a> : <b><Bx t={r.title} /></b>}
            {r.why && <small><Bx t={r.why} />{r.minutes ? ` · ${mins(r.minutes)}` : ''}</small>}
          </li>;
        })}</ul></section>}
        {modalInfo.problems.length > 0 && <section class="cal-modal-sec"><h4>{tr('Problems', 'المسائل')}</h4><ul class="cal-modal-links">{modalInfo.problems.map(p => <li key={p.key}>
          <a href={p.url} target="_blank" rel="noopener noreferrer"><Bx t={(p.src === 'cf' ? 'CF ' + p.id + ' — ' : '') + p.name} /> ↗</a>
          {p.idea && <small><Bx t={p.idea} /></small>}
        </li>)}</ul></section>}
      </div>}
    </Sheet>;

  return <>
    {full && typeof document !== 'undefined' ? createPortal(calEl, document.body) : calEl}
    {typeof document !== 'undefined' ? createPortal(modalEl, document.body) : modalEl}
  </>;
}

function Root({ state }) {
  const [q, setQ] = useState(''), [view, setView] = useState('timeline');
  const v = planView(PLAN, state, {});
  const { stages, current, completed, total, passedStages, problemsSolved, problemsTotal, planStart, planFinish, totalWeeks, focusDay, focusDone, dates } = v;
  const res = q.trim() ? searchPlan(PLAN, state, q) : null;
  const fs = focusDay && stages.find(s => s.id === focusDay.stageId);
  return <Page title={tr('Plan', 'الخطة')} onAvatar={openAccount} data-testid="plan">
    <SearchField value={q} onInput={setQ} placeholder={tr('Search lessons & sources', 'ابحث في الدروس والمصادر')} data-testid="plan-search" />
    {res ? (res.count ? res.groups.map(g => <ListSection key={g.stage.id} header={<Bx t={g.stage.title} />}>
      {g.lessons.map(d => <SessionRow key={d.id} day={d} optional={d.optional} done={false} problems={dayProblemProgress(d, state.days?.[d.day])} date={dates[d.day]} subtitle={[d.optional ? tr('Optional extension', 'توسعة اختيارية') : d.sequence ? tr(`Session ${AR(d.sequence)}`, `الجلسة ${AR(d.sequence)}`) : null, dates[d.day] ? fmtDate(dates[d.day], { day: 'numeric', month: 'short' }) : null]} />)}
      {g.sources.map(s => <ListRow key={s.title} icon="read" tone="plain" title={<Bx t={s.title} />} subtitle={[tr('Source', 'مصدر'), s.scope]} chevron onClick={() => setUi({ stage: g.stage.id, planDay: null, planTab: 'sources' })} />)}
    </ListSection>) : <EmptyState icon="search" title={tr('No results', 'مفيش نتيجة')} text={tr('Try another word in English or Arabic.', 'جرّب كلمة تانية بالعربي أو الإنجليزي.')} action={<Button variant="tinted" onClick={() => setQ('')}>{tr('Clear search', 'مسح البحث')}</Button>} />) : <>
      <Card class="plan-summary" aria-label={tr('Progress summary', 'ملخص التقدم')}>
        <div><b class="num">{AR(completed)}</b><small>{tr(`of ${AR(total)} sessions`, `من ${AR(total)} جلسة`)}</small></div>
        <div><b class="num">{AR(problemsSolved)}</b><small>{tr(`of ${AR(problemsTotal)} problems`, `من ${AR(problemsTotal)} مسألة`)}</small></div>
        <div><b class="num">{AR(passedStages)}</b><small>{tr(`of ${AR(stages.length)} stages`, `من ${AR(stages.length)} مراحل`)}</small></div>
        <ProgressRing value={total ? completed / total : 0} size={56} stroke={7} label={tr('Plan progress', 'تقدم الخطة')}><span class="ring-mini num">{AR(Math.round(total ? completed / total * 100 : 0))}%</span></ProgressRing>
      </Card>
      {focusDay && <Card class="plan-current" data-testid="current-session" aria-label={tr('Your current session', 'جلستك الحالية')}>
        <p class="hero-kicker">{focusDone ? tr('Review completed session', 'مراجعة جلسة مكتملة') : tr('Your current session', 'جلستك الحالية')}{fs ? ' · ' : ''}{fs && <Bx t={fs.title} />}</p>
        <h2><Bx t={focusDay.title} /></h2>
        <p class="plan-current-meta"><Frac a={AR(focusDay.sequence)} b={AR(total)} /> · {dates[focusDay.day] ? fmtDate(dates[focusDay.day]) : ''}</p>
        <Button icon="play" block onClick={() => study(focusDay)}>{focusDone ? tr('Review session', 'راجع الجلسة') : tr('Start session', 'ابدأ الجلسة')}</Button>
      </Card>}
      <SegmentedControl label={tr('Plan view', 'عرض الخطة')} value={view} onChange={setView} items={[{ id: 'timeline', label: tr('Timeline', 'المخطط الزمني') }, { id: 'calendar', label: tr('Calendar', 'التقويم') }, { id: 'list', label: tr('List', 'القائمة') }]} />
      {view === 'timeline' ? (
        <PlanTimeline stages={stages} current={current} total={total} completed={completed} problemsSolved={problemsSolved} problemsTotal={problemsTotal} planStart={planStart} planFinish={planFinish} totalWeeks={totalWeeks} daysPerWeek={studyWeekdays(state.settings).length} />
      ) : view === 'calendar' ? (
        <PlanCalendar state={state} current={current} dates={dates} now={v.now} />
      ) : (
        <div data-testid="plan-stage-nav"><ListSection header={tr('Stages', 'المراحل')}>
          {stages.map((s, i) => <ListRow key={s.id} data-stage={s.id} leading={<ProgressRing value={s.percent / 100} size={40} stroke={5} tone={s.passed ? 'green' : undefined} label={tr(`Stage ${i + 1} progress`, 'تقدم المرحلة ' + (i + 1))}><span class="ring-mini num">{AR(i + 1)}</span></ProgressRing>}
            title={<Bx t={s.title} />} subtitle={[tr(`${AR(s.completed)} of ${AR(s.days.length)} sessions`, `${AR(s.completed)} من ${AR(s.days.length)} جلسة`), s.id === current?.stageId ? tr('Current stage', 'مرحلتك الحالية') : null]}
            value={<span class="stage-side">{s.passed && <Badge tone="green">{tr('Passed', 'اجتزتها')}</Badge>}<ProblemBar solved={s.problemsSolved} total={s.problemsTotal} /></span>} chevron onClick={() => setUi({ stage: s.id, planDay: null, planTab: 'sessions' })} />)}
        </ListSection></div>
      )}
      <p class="plan-note">{tr('Relocation Sprint (197 core sessions + 138 optional deep dives). Dates adjust automatically with your progress and study days.', 'خطة السفر بدون فجوات (197 جلسة أساسية + 138 جلسة تعمق اختيارية). التواريخ تتحرك تلقائيًا مع تقدمك وأيام مذاكرتك.')}</p>
    </>}
  </Page>;
}

/* ---------------------------------------------------------------- stage */
function Gate({ stage, state }) {
  const a = state.assessments?.[stage.id] || {};
  const set = fn => update(st => { editAssessment(st, stage.id, fn); });
  return <section class="mastery-gate" aria-label={tr('Mastery check', 'اختبار الإتقان')}>
    <p class="gate-lede">{stage.passed ? tr('You passed the mastery check by your own assessment.', 'اجتزت اختبار الإتقان بتقييمك.') : tr('Do it without AI or ready solutions, and record evidence you can revisit. Watching alone is not mastery.', 'نفّذه من غير AI أو حل جاهز، وسجّل دليلًا ترجع له. المشاهدة وحدها مش إتقان.')}</p>
    <label class="field gate-evidence">{tr('Test evidence or project link and result', 'دليل الاختبار أو رابط المشروع ونتيجتك')}
      <textarea rows="4" dir="auto" value={a.evidence || ''} placeholder={tr('Date, code link, test cases you checked…', 'التاريخ، رابط الكود، الحالات اللي اختبرتها…')} onInput={e => { const value = e.currentTarget.value; set(x => { x.evidence = value; if (!value.trim()) x.checks = {}; }); }} /></label>
    <ul class="list gate-list">{stage.gate.map((text, i) => <li class="row" key={i}><label class="row-hit gate-check"><input type="checkbox" checked={Boolean(a.checks?.[i])} disabled={!a.evidence?.trim()} onChange={e => { const c = e.currentTarget.checked; set(x => { x.checks ||= {}; x.checks[i] = c; }); }} /><span class="row-main"><span class="row-title"><Bx t={text} /></span></span></label></li>)}</ul>
    <p class="list-footer">{tr('Write evidence first to unlock the criteria. Self-assessment is your responsibility, and you can clear and retake it anytime.', 'اكتب الدليل الأول عشان تفعّل المعايير. التقييم يدوي ومسؤوليتك، وتقدر تلغيه وتعيد الاختبار.')}</p>
  </section>;
}

function Sources({ stage }) {
  return <ListSection header={tr('What this stage covers & why these references?', 'ما الذي تغطيه المرحلة ولماذا هذه المراجع؟')}><li class="row sources-wrap">{stage.sources.map(s => <details class="source" key={s.title}>
    <summary><span class="row-main"><span class="row-title"><Bx t={s.title} /></span><span class="row-sub"><Bx t={s.scope} /></span></span><Icon name="chevron" size={16} class="row-chev" /></summary>
    <div class="source-body"><p><b>{tr('Why selected', 'سبب الاختيار')}</b><br /><Bx t={s.why} /></p>{s.skip && <p class="muted"><b>{tr('Deferred or optional', 'المؤجل أو الاختياري')}</b><br /><Bx t={s.skip} /></p>}{s.url && <a class="btn-ui tinted sm" href={s.url} target="_blank" rel="noopener noreferrer">{tr('Open source', 'فتح المصدر')}</a>}</div>
  </details>)}</li></ListSection>;
}

const getFilters = () => [
  { id: 'all', label: tr('All sessions', 'كل الجلسات') },
  { id: 'remaining', label: tr('Remaining', 'المتبقية') },
  { id: 'completed', label: tr('Completed', 'المكتملة') },
];

function StagePage({ state }) {
  const [tab, setTab] = useState(ui.planTab || 'sessions'), [status, setStatus] = useState('all');
  const r = stageSessions(PLAN, state, { stageId: ui.stage, status });
  if (!r) return <Page title={tr('Plan', 'الخطة')} large={false} leading={<BackButton label={tr('Plan', 'الخطة')} onClick={() => goBack({ stage: null, planDay: null })} />}><EmptyState icon="map" title={tr('Stage not found', 'المرحلة مش موجودة')} action={<Button onClick={() => setUi({ stage: null, planDay: null })}>{tr('Back to plan', 'رجوع للخطة')}</Button>} /></Page>;
  const { stage } = r;
  const outcome = stageOutcome(stage.id);
  const filters = getFilters();
  return <Page title={<Bx t={stage.title} />} onAvatar={null} leading={<BackButton label={tr('Plan', 'الخطة')} onClick={() => goBack({ stage: null, planDay: null })} />} data-testid="stage-content">
    <Card class="stage-head"><div class="stage-head-copy"><small>{tr(`Stage ${AR(r.stageIndex + 1)} of ${AR(r.stageCount)}`, `المرحلة ${AR(r.stageIndex + 1)} من ${AR(r.stageCount)}`)}</small><p><Bx t={stage.goal} /></p>{outcome && <div class="stage-outcome"><b>{tr('When you finish this stage', 'إنجازاتك بعد ما تخلّص المرحلة دي')}</b><p><Bx t={outcome} /></p></div>}<ProblemBar solved={stage.problemsSolved} total={stage.problemsTotal} wide label={tr('Problems progress', 'تقدم المسائل')} />{stage.passed && <Badge tone="green">{tr('Mastery passed', 'اجتزت الإتقان')}</Badge>}</div>
      <ProgressRing value={stage.percent / 100} size={64} stroke={7} tone={stage.passed ? 'green' : undefined} label={tr('Stage progress', 'تقدم المرحلة')}><span class="ring-mini num">{AR(stage.percent)}%</span></ProgressRing></Card>
    <p class="stage-count"><bdi dir={dir()}>{tr(`${AR(stage.completed)} of ${AR(stage.days.length)} sessions`, `${AR(stage.completed)} من ${AR(stage.days.length)} جلسة`)}</bdi></p>
    <SegmentedControl label={tr('Stage content', 'محتوى المرحلة')} value={tab} onChange={setTab} items={[{ id: 'sessions', label: tr('Sessions', 'الجلسات') }, { id: 'sources', label: tr('Sources', 'المصادر') }, { id: 'gate', label: tr('Mastery', 'الإتقان') }]} />
    {tab === 'sessions' && <>
      <div class="stage-filter"><span class="stage-filter-label">{tr('Show', 'عرض')}</span><Menu label={tr('Filter sessions', 'تصفية الجلسات')} text={filters.find(f => f.id === status).label} items={filters.map(f => ({ label: f.label, checked: status === f.id, onClick: () => setStatus(f.id) }))} /></div>
      <div data-testid="session-list" class="session-groups">
        {r.groups.map(g => <ListSection key={g.week} class="week-group" header={weekLabel(g)}>{g.rows.map(x => <SessionRow key={x.day.id} {...x} />)}</ListSection>)}
        {r.shown === 0 && <EmptyState icon="check" title={tr('No sessions here', 'مفيش جلسات هنا')} text={tr('Change the filter to see the remaining sessions.', 'غيّر التصفية لعرض باقي الجلسات.')} />}
      </div>
      {r.optional.length > 0 && <ListSection header={tr('Optional extensions', 'توسعات اختيارية')} footer={tr('Not counted toward plan progress.', 'لا تدخل في تقدم الخطة.')}>{r.optional.map(o => <SessionRow key={o.day.id} day={o.day} done={o.done} problems={o.problems} optional />)}</ListSection>}
    </>}
    {tab === 'sources' && <Sources stage={stage} />}
    {tab === 'gate' && <Gate stage={stage} state={state} />}
  </Page>;
}

/* ---------------------------------------------------------------- session */
const Block = ({ title, children }) => children ? <ListSection header={title}><li class="row"><div class="row-hit static block-text"><span class="block-body"><Bx t={children} /></span></div></li></ListSection> : null;

function SessionPage({ state }) {
  const i = sessionInfo(PLAN, state, ui.planDay);
  const back = () => goBack({ planDay: null });
  if (!i) return <Page title={tr('Session', 'الجلسة')} large={false} leading={<BackButton label={tr('Stage', 'المرحلة')} onClick={back} />}><EmptyState icon="map" title={tr('Session not found', 'الجلسة مش موجودة')} action={<Button onClick={() => setUi({ planDay: null })}>{tr('Back', 'رجوع')}</Button>} /></Page>;
  const { day } = i;
  return <Page title={i.optional ? tr('Optional extension', 'توسعة اختيارية') : tr(`Session ${AR(day.sequence)}`, `الجلسة ${AR(day.sequence)}`)} large={false} leading={<BackButton label={i.stage?.title || tr('Stage', 'المرحلة')} onClick={back} />} data-testid="session-preview">
    <header class="session-head">
      <p class="hero-kicker"><Bx t={i.stage?.title} />{i.date && <> · <bdi dir={dir()}>{fmtDate(i.date, { weekday: 'long', day: 'numeric', month: 'long' })}</bdi></>}</p>
      <h1><Bx t={day.title} /></h1>
      {i.goal && <p class="session-goal"><Bx t={i.goal} /></p>}
      <p class="hero-meta">{i.done ? <Badge tone="green">{tr('Tasks complete', 'أنهيت المهام')}</Badge> : i.progress[0] > 0 ? <Badge tone="tint">{tr(`${AR(i.progress[0])} of ${AR(i.progress[1])} tasks`, `${AR(i.progress[0])} من ${AR(i.progress[1])} مهام`)}</Badge> : null}</p>
      <Button size="lg" block icon="play" onClick={() => study(day)}>{i.done ? tr('Review session', 'راجع الجلسة') : i.progress[0] > 0 ? tr('Continue session', 'كمّل الجلسة') : tr('Start session', 'ابدأ الجلسة')}</Button>
    </header>
    {i.focus.length > 0 && <ListSection header={tr('Focus', 'ركّز على')}>{i.focus.map((f, k) => <ListRow key={k} icon="target" tone="plain" title={<Bx t={f} />} />)}</ListSection>}
    <Block title={tr('Learn', 'افهم')} children={i.learn} />
    {i.widget && <WidgetHost id={i.widget} />}
    <Block title={tr('Apply', 'طبّق')} children={i.apply} />
    {i.recall.length > 0 && <ListSection header={tr('Recall', 'راجع من دماغك')}>{i.recall.map((q, k) => <ListRow key={k} icon="recall" tone="plain" title={<Bx t={q} />} />)}</ListSection>}
    <Block title={tr('Evidence', 'دليل الإنجاز')} children={i.evidence} />
    {i.resources.length > 0 && <ListSection header={tr('Resources', 'المصادر')}>{i.resources.map(r => <ListRow key={r.title} href={r.url || undefined} icon={r.url ? 'video' : 'read'} tone="plain" title={<Bx t={r.title} />} subtitle={[r.why, r.minutes ? mins(r.minutes) : null]} trailing={r.url ? <Icon name="arrow" size={16} class="row-chev" /> : null} />)}</ListSection>}
    {i.problems.length > 0 && <ListSection header={tr('Problems', 'المسائل')}>{i.problems.map(p => <ListRow key={p.key} href={p.url} icon="solve" tone="plain" title={<Bx t={(p.src === 'cf' ? 'CF ' + p.id + ' — ' : '') + p.name} />} subtitle={[p.idea]} trailing={<>{p.src === 'lc' && <span role="button" tabindex={0} class="cs-codebtn cs-codebtn-in" aria-label={tr('Open in editor', 'افتح في المحرر')} title={tr('Open in editor', 'افتح في المحرر')} onClick={e => { e.preventDefault(); e.stopPropagation(); setUi({ screen: 'practice', interview: false, lab: false, code: true, codeSlug: p.id }); }} onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); setUi({ screen: 'practice', interview: false, lab: false, code: true, codeSlug: p.id }); } }}>{'</>'}</span>}<Icon name="arrow" size={16} class="row-chev" /></>} />)}</ListSection>}
    {(i.prev || i.next) && <ListSection>
      {i.next && <ListRow data-testid="session-next" icon="plan" tone="plain" title={tr('Next Session', 'الجلسة التالية')} subtitle={[<Bx t={i.next.title} />]} chevron onClick={() => openDay(i.next)} />}
      {i.prev && <ListRow data-testid="session-prev" icon="redo" tone="plain" title={tr('Previous Session', 'الجلسة السابقة')} subtitle={[<Bx t={i.prev.title} />]} chevron onClick={() => openDay(i.prev)} />}
    </ListSection>}
  </Page>;
}

export function Plan() {
  const state = useStore(), depth = planDepth(ui);
  return <RouteView k={`${ui.stage || ''}/${ui.planDay || ''}`} depth={depth}>
    {depth === 0 ? <Root state={state} /> : depth === 1 ? <StagePage key={ui.stage} state={state} /> : <SessionPage state={state} />}
  </RouteView>;
}
