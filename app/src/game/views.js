// View-models and small state mutators extracted from the screens. Everything here is pure:
// no DOM, no store singleton, no window globals (the plan is always passed in), so it is unit-testable.
// Mutators take the state object `st` and are meant to run inside `update(...)` / `act(...)`.
import { currentDay, dayDone, dayProgress, steps, schedule, studyWeekdays, isStudyDate, dayProblems } from './plan.js';
import { stageProgress, allCoreDays, lessonDays, allPlanDays, CAREER_START_DATE } from '../data/plan.js';
import { addDays, parse, today as todayIso } from './dates.js';
import { problemSummary, solvedBetween, reviewQueue, safeSubmission, practiceGoal, currentStage, weeklyTarget, practiceGates, suggestNext, mockThisWeek } from './practice.js';
import { streakFor, streakInfo } from './engine.js';
import { initCard, review, gradeFor, cardFromLegacy } from './fsrs-core.js';
import { clearDayProgress, clearProgress, restoreProgress, blankCareer } from '../sync/store.js';
import { tr, isAr, normalizeLang } from '../lib/i18n.js';
import { locStage, locDay } from '../data/i18n/localize.js';

const stamp = (o, now) => { if (o) o.u = now; return o; };
const sum = (xs, f) => xs.reduce((n, x) => n + f(x), 0);

/* ------------------------------------------------------------------ Today */

/** Current streak (rest days neutral, ❄️ saves kept): same source of truth as the badges, see `streakCore`. */
export const streakDays = (state, now = todayIso()) => streakFor(state, now).current;

/** Sunday-anchored week key YYYY-MM-DD for the editable weekly job-search checklist. */
export function careerWeekKey(date = todayIso()) {
  const dow = new Date(date + 'T12:00:00Z').getUTCDay();
  return addDays(date, -dow);
}

/** Parallel career track view-model: all 19 Saturday sessions, due/overdue task, and weekly job-search checklist. */
export function careerTrackSummary(plan, state, now = todayIso()) {
  const blocksCfg = state.settings?.blocks;
  const items = (plan?.careerDays || []).map(raw => {
    const day = locDay(raw);
    const ds = state.days?.[day.day];
    const done = dayDone(raw, ds, blocksCfg);
    const [a, b] = dayProgress(raw, ds, blocksCfg);
    const targetDate = raw.targetDate;
    const overdue = !done && Boolean(targetDate) && targetDate < now;
    const dueThisWeek = !done && Boolean(targetDate) && targetDate >= now && targetDate <= addDays(now, 6);
    return {
      day,
      done,
      overdue,
      dueThisWeek,
      targetDate,
      date: done && ds?.doneAt ? ds.doneAt : targetDate,
      progress: [a, b],
      problems: dayProblemProgress(raw, ds),
    };
  });
  const completed = items.filter(x => x.done).length;
  const overdueItems = items.filter(x => x.overdue);
  const dueItems = items.filter(x => x.dueThisWeek);
  const nextUpcoming = items.find(x => !x.done) || null;
  const thisWeekTask = overdueItems[0] || dueItems[0] || nextUpcoming;
  const weekKey = careerWeekKey(now);
  const baseTargets = blankCareer().targets;
  const targets = {
    apps: Math.max(0, Number(state.career?.targets?.apps ?? baseTargets.apps) || 0),
    mocks: Math.max(0, Number(state.career?.targets?.mocks ?? baseTargets.mocks) || 0),
    followups: Math.max(0, Number(state.career?.targets?.followups ?? baseTargets.followups) || 0),
  };
  const savedWeek = state.career?.weeks?.[weekKey] || {};
  const week = {
    apps: Math.max(0, Number(savedWeek.apps) || 0),
    mocks: Math.max(0, Number(savedWeek.mocks) || 0),
    followups: Math.max(0, Number(savedWeek.followups) || 0),
  };
  return {
    items,
    total: items.length,
    completed,
    overdueCount: overdueItems.length,
    allDone: items.length > 0 && completed === items.length,
    thisWeekTask,
    jobSearchActive: items.length > 0 && now >= CAREER_START_DATE,
    weekKey,
    targets,
    week,
  };
}

/** Heading for the career card: "this week" only when the task is due within the week or late. */
export const careerTaskLabel = task => (task?.overdue || task?.dueThisWeek
  ? tr("This week's interview task", 'مهمة المقابلات للأسبوع ده')
  : tr('Next interview task', 'مهمة المقابلات الجاية'));

/** Update editable weekly job-search targets (non-blocking). */
export function setCareerTargets(st, patch, now = Date.now()) {
  st.career ||= blankCareer();
  st.career.targets = { ...blankCareer().targets, ...(st.career.targets || {}), ...patch };
  st.career.targetsU = now;
  stamp(st.career, now);
}

/** Update weekly job-search progress counts for `weekKey` (non-blocking). */
export function setCareerWeek(st, weekKey, patch, now = Date.now()) {
  st.career ||= blankCareer();
  st.career.weeks ||= {};
  const prev = st.career.weeks[weekKey] || { apps: 0, mocks: 0, followups: 0 };
  st.career.weeks[weekKey] = { ...prev, ...patch, u: now };
  stamp(st.career, now);
}

/** Everything the Today screen shows, from the plan + state. */
export function todaySummary(plan, state, now = todayIso()) {
  const blocksCfg = state.settings?.blocks;
  const S = schedule(plan, state, now);
  const cur = currentDay(plan, state);
  const stages = stageProgress(plan, state, dayDone);
  const pendingGateStage = stages.find(s => s.days.length > 0 && s.completed === s.days.length && !s.passed);
  const curStage = cur ? stages.find(s => s.id === cur.stageId) : null;
  const stage = pendingGateStage || curStage || stages.find(s => !s.passed) || stages.at(-1);
  const [doneTasks, totalTasks] = cur ? dayProgress(cur, state.days?.[cur.day], blocksCfg) : [0, 0];
  const next = cur ? plan.days[plan.days.indexOf(cur) + 1] || null : null;
  const weekFrom = addDays(now, -6);
  const minutes = Object.entries(state.activity || {}).filter(([d]) => d >= weekFrom && d <= now).reduce((n, [, m]) => n + m, 0);
  const coreLessons = lessonDays(plan);
  const doneToday = allCoreDays(plan).filter(d => state.days?.[d.day]?.doneAt === now && dayDone(d, state.days[d.day], blocksCfg));
  const problems = problemSummary(state);
  const mastered = problems.filter(p => p.mastered).length;
  const gatePending = Boolean(pendingGateStage);
  const blocks = cur ? steps(cur, blocksCfg) : [];
  const stepRows = blocks.map(b => {
    const [done, total] = [b.keys.filter(k => keyDoneIn(state.days?.[cur.day], k)).length, b.keys.length];
    return { id: b.id, icon: b.icon, label: b.label, min: b.min, done, total, complete: total > 0 && done === total };
  });
  const totalMinutes = sum(blocks, b => b.min);
  const completedSessions = coreLessons.filter(d => dayDone(d, state.days?.[d.day], blocksCfg)).length;
  const passedStages = stages.filter(s => s.passed).length;
  const queue = reviewQueue(state, now);
  const career = careerTrackSummary(plan, state, now);
  return {
    now, schedule: S, dates: S.dates, cur, stage, stages, next, nextDate: next ? S.dates[next.day] : null,
    doneTasks, totalTasks, taskFraction: totalTasks ? doneTasks / totalTasks : 0,
    steps: stepRows, totalMinutes, gatePending, started: doneTasks > 0,
    minutes, weekSolved: solvedBetween(state, weekFrom, now), mastered,
    todayMinutes: state.activity?.[now] || 0, doneToday,
    streak: streakInfo(plan, state, now).current, reviewDue: queue.length,
    completedSessions, remainingSessions: coreLessons.length - completedSessions,
    passedStages, remainingStages: stages.length - passedStages,
    sessionPercent: coreLessons.length ? Math.round(completedSessions / coreLessons.length * 100) : 0,
    career,
  };
}
const keyDoneIn = (ds, k) => {
  if (!ds) return false;
  if (k === 'read') return Boolean(ds.read?.done);
  if (k.startsWith('p:')) return Boolean(ds.problems?.[k.slice(2)]?.level);
  if (k.startsWith('q:')) return Boolean(ds.recall?.[k.slice(2)]?.grade);
  if (k.startsWith('i:')) return Boolean(ds.items?.[k.slice(2)]);
  return false;
};

/* ------------------------------------------------------------------- Plan */

/** Edit (and stamp) a stage's mastery-gate assessment record: `fn(record)`. */
export function editAssessment(st, stageId, fn, now = Date.now()) {
  st.assessments ||= {};
  const x = st.assessments[stageId] ||= { checks: {}, version: 2 };
  fn(x); stamp(x, now);
  return x;
}


export const PLAN_PAGE_SIZE = 8;
export const searchText = value => String(value ?? '').toLocaleLowerCase();

/**
 * Plan screen model: stage selection, search across lessons + sources, status filter,
 * pagination and the week window. `opts`: { stageId, filter, status, page, weekOffset, now }.
 */
export function dayProblemProgress(day, dayState) {
  const probs = dayProblems(day);
  const solved = probs.filter(p => Boolean(dayState?.problems?.[p.key]?.level)).length;
  return [solved, probs.length];
}
function withStageProblems(stages, state) {
  return stages.map(s => {
    let problemsSolved = 0, problemsTotal = 0;
    for (const d of s.days) {
      const [a, b] = dayProblemProgress(d, state.days?.[d.day]);
      problemsSolved += a; problemsTotal += b;
    }
    return { ...s, problemsSolved, problemsTotal };
  });
}

export function planView(plan, state, opts = {}) {
  const { stageId, filter = '', status = 'all', page = 0, weekOffset = 0, now = todayIso() } = opts;
  const blocks = state.settings?.blocks;
  const done = d => dayDone(d, state.days?.[d.day], blocks);
  const S = schedule(plan, state, now), dates = { ...S.dates };
  for (const c of plan.careerDays || []) {
    const ds = state.days?.[c.day];
    dates[c.day] = done(c) && ds?.doneAt ? ds.doneAt : c.targetDate;
  }
  const current = currentDay(plan, state);
  const stages = withStageProblems(stageProgress(plan, state, dayDone), state).map(s => {
    const loc = locStage(s);
    const weekFrom = s.days[0]?.week || 1;
    const weekTo = s.days.at(-1)?.week || weekFrom;
    const stageDates = s.days.map(d => dates[d.day]).filter(Boolean).sort();
    const spans = [];
    for (const d of s.days) {
      const bid = d.blockId || (d.track === 'career' ? 'career' : 'main');
      const dt = dates[d.day];
      let sp = spans.at(-1);
      if (!sp || sp.blockId !== bid) spans.push(sp = { blockId: bid, from: dt || null, to: dt || null, count: 0 });
      sp.count++;
      if (dt) { if (!sp.from || dt < sp.from) sp.from = dt; if (!sp.to || dt > sp.to) sp.to = dt; }
    }
    return { ...loc, weekFrom, weekTo, dateFrom: stageDates[0] || null, dateTo: stageDates.at(-1) || null, blockSpans: spans };
  });
  const allCore = allCoreDays(plan);
  const coreLessons = lessonDays(plan);
  let problemsSolved = 0, problemsTotal = 0;
  for (const d of allCore) {
    const [a, b] = dayProblemProgress(d, state.days?.[d.day]);
    problemsSolved += a; problemsTotal += b;
  }
  const mainDates = plan.days.map(d => dates[d.day]).filter(Boolean).sort();
  const planStart = mainDates[0] || null;
  const planFinish = mainDates.at(-1) || null;
  const totalWeeks = plan.days.at(-1)?.week || 0;
  const selectedId = stages.some(s => s.id === stageId) ? stageId : (current?.stageId || stages[0]?.id);
  const stage = stages.find(s => s.id === selectedId) || stages[0];
  const total = coreLessons.length, completed = coreLessons.filter(done).length;
  const mainTotal = plan.mainCount || plan.days.filter(d => !d.isBuffer).length;
  const bufferTotal = plan.bufferCount || plan.days.filter(d => d.isBuffer).length;
  const career = careerTrackSummary(plan, state, now);
  const selectedOptional = plan.optionalDays.filter(d => d.stageId === stage.id);
  const focusDay = locDay(current || plan.days.find(d => !done(d)) || plan.days.at(-1));
  const focusDone = Boolean(focusDay) && done(focusDay);

  const query = searchText(filter.trim());
  const stageTitle = id => plan.curriculum.stages.find(s => s.id === id)?.title;
  const resourceText = day => (day.lesson?.resources || []).map(r => `${r.title} ${r.why}`).join(' ');
  const lessonMatches = (day, title = '') => searchText([day.title, day.titleAr, day.lesson?.learn, day.lesson?.focus, day.lesson?.apply, resourceText(day), title].join(' ')).includes(query);
  const allDays = [
    ...plan.days.map(day => ({ ...day, optional: false })),
    ...(plan.careerDays || []).map(day => ({ ...day, optional: false })),
    ...plan.optionalDays.map(day => ({ ...day, optional: true })),
  ];
  const searchResults = query ? allDays.filter(day => lessonMatches(day, stageTitle(day.stageId))) : [];
  const sourceMatches = query ? stages.flatMap(s => s.sources.filter(source => searchText([source.title, source.scope, source.why, source.skip, s.title].join(' ')).includes(query)).map(source => ({ stage: s, source }))) : [];
  const combinedResults = [
    ...searchResults.map(day => ({ type: 'lesson', day, stage: stages.find(s => s.id === day.stageId) })),
    ...sourceMatches.map(match => ({ type: 'source', ...match })),
  ];
  const searchPageCount = Math.ceil(combinedResults.length / PLAN_PAGE_SIZE);
  const searchPageResults = combinedResults.slice(page * PLAN_PAGE_SIZE, (page + 1) * PLAN_PAGE_SIZE);
  const visibleDays = stage.days.filter(day => status === 'all' || (status === 'completed' ? done(day) : !done(day)));
  const pageCount = Math.ceil(visibleDays.length / PLAN_PAGE_SIZE);
  const pageDays = visibleDays.slice(page * PLAN_PAGE_SIZE, (page + 1) * PLAN_PAGE_SIZE);

  const weekStart = addDays(now, -new Date(now + 'T12:00:00').getDay() + weekOffset * 7);
  const weekDates = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

  return {
    now, dates, current, stages, stage, total, completed, mainTotal, bufferTotal, career,
    passedStages: stages.filter(s => s.passed).length,
    problemsSolved, problemsTotal, planStart, planFinish, totalWeeks,
    selectedOptional, focusDay, focusDone, query, searchResults, sourceMatches, combinedResults,
    searchPageCount, searchPageResults, visibleDays, pageCount, pageDays, weekDates,
    weekDays: weekDates.map(date => ({ date, isToday: date === now, days: allCore.filter(d => dates[d.day] === date) })),
  };
}

const problemUrl = (src, id) => src === 'lc' ? `https://leetcode.com/problems/${id}/` : `https://codeforces.com/problemset/problem/${id.slice(0, -1)}/${id.slice(-1)}`;

/** One stage's sessions grouped by study week, with per-session done/progress/date. `status`: all | remaining | completed. */
export function stageSessions(plan, state, { stageId, status = 'all', now = todayIso() } = {}) {
  const blocks = state.settings?.blocks, S = schedule(plan, state, now), current = currentDay(plan, state);
  const stages = withStageProblems(stageProgress(plan, state, dayDone), state).map(s => locStage(s));
  const stage = stages.find(s => s.id === stageId);
  if (!stage) return null;
  const rows = stage.days.map(day => {
    const ds = state.days?.[day.day], done = dayDone(day, ds, blocks), [a, b] = dayProgress(day, ds, blocks);
    const date = day.track === 'career' ? (done && ds?.doneAt ? ds.doneAt : day.targetDate) : (S.dates[day.day] || null);
    return { day: locDay(day), done, progress: [a, b], problems: dayProblemProgress(day, ds), date, current: current?.id === day.id };
  });
  const shown = rows.filter(r => status === 'all' || (status === 'completed' ? r.done : !r.done));
  const groups = [];
  for (const r of shown) {
    const week = r.day.week || 0;
    let g = groups.at(-1);
    if (!g || g.week !== week) groups.push(g = { week, from: r.date, to: r.date, rows: [] });
    g.rows.push(r); if (r.date) { if (!g.from || r.date < g.from) g.from = r.date; if (!g.to || r.date > g.to) g.to = r.date; }
  }
  const optional = plan.optionalDays.filter(d => d.stageId === stage.id).map(day => ({ day, done: dayDone(day, state.days?.[day.day], blocks), problems: dayProblemProgress(day, state.days?.[day.day]) }));
  return { stage, stageIndex: stages.indexOf(stage), stageCount: stages.length, groups, total: rows.length, shown: shown.length, optional, current };
}

/** Everything a session preview shows: goal, learn/apply/recall/evidence, resources, problems, date and neighbours. */
export function sessionInfo(plan, state, dayId, now = todayIso()) {
  const all = allPlanDays(plan);
  const rawDay = all.find(d => d.id === dayId || String(d.day) === String(dayId));
  if (!rawDay) return null;
  const day = locDay(rawDay);
  const blocks = state.settings?.blocks, ds = state.days?.[day.day], l = day.lesson || {};
  const S = schedule(plan, state, now);
  const optional = plan.optionalDays.includes(rawDay);
  const isCareer = rawDay.track === 'career';
  const trackList = isCareer ? (plan.careerDays || []) : plan.days;
  const idx = optional ? -1 : trackList.indexOf(rawDay);
  const read = (day.read || []).map(r => ({ title: `${plan.books?.[r.book] || r.book} · ${tr('pp.', 'ص')} ${r.from}–${r.to}`, why: [r.start, r.stop].filter(Boolean).join(isAr() ? ' ← ' : ' → '), minutes: 0 }));
  const focus = Array.isArray(day.focus) ? day.focus : [];
  const [a, b] = dayProgress(day, ds, blocks);
  const done = dayDone(day, ds, blocks);
  const date = isCareer ? (done && ds?.doneAt ? ds.doneAt : rawDay.targetDate) : (S.dates[day.day] || null);
  return {
    day, id: day.id, stage: locStage(plan.curriculum.stages.find(s => s.id === day.stageId)), optional, isCareer,
    goal: l.goal || '', learn: l.learn || '', widget: l.widget || null, apply: l.apply || day.extra || '', evidence: l.evidence || '',
    focus, recall: (day.recall || []).filter(Boolean), resources: [...(l.resources || []), ...read],
    problems: dayProblems(day).map(p => ({ ...p, url: problemUrl(p.src, p.id) })),
    date, done, progress: [a, b],
    prev: !optional && idx > 0 ? trackList[idx - 1] : null, next: !optional && idx >= 0 ? trackList[idx + 1] || null : null,
  };
}

/** Search results grouped by stage: [{ stage, lessons: [day], sources: [source] }]. */
export function searchPlan(plan, state, query, now = todayIso()) {
  const v = planView(plan, state, { filter: query, now }), groups = [];
  for (const r of v.combinedResults) {
    let g = groups.find(x => x.stage.id === r.stage.id);
    if (!g) groups.push(g = { stage: r.stage, lessons: [], sources: [] });
    if (r.type === 'lesson') g.lessons.push(r.day); else g.sources.push(r.source);
  }
  return { query: v.query, groups, count: v.combinedResults.length, dates: v.dates };
}

/* --------------------------------------------------------------- Practice */

/**
 * Everything the Practice screen and the Today tiles need, in one place. `plan` is optional so
 * the totals work without a curriculum; with it the goal, stage rules and suggestion are derived.
 */
export function practiceInfo(state, t = todayIso(), plan = null) {
  const problems = problemSummary(state), from = addDays(t, -6);
  const stage = plan ? currentStage(plan, state) : null;
  const gates = plan && stage ? practiceGates(plan, stage.id, state, t) : null;
  return {
    t, solved: problems.filter(p => p.solved).length,
    independent: problems.filter(p => p.independent).length,
    mastered: problems.filter(p => p.mastered).length,
    queue: reviewQueue(state, t),
    goal: plan ? practiceGoal(plan) : null,
    stage: stage ? { id: stage.id, title: stage.title } : null,
    weekSolved: solvedBetween(state, from, t),
    weekTarget: stage ? weeklyTarget(stage.id) : 0,
    targetFrom: gates?.target.from || '',
    mocks: gates ? { ...gates.mocks, doneThisWeek: Boolean(mockThisWeek(state, from, t)) } : { open: true, from: '', doneThisWeek: false },
    behavioral: gates?.behavioral || { open: true, from: '' },
    next: plan ? suggestNext(plan, state) : null,
  };
}

/* ------------------------------------------------------ Settings / account */

/** Mutate settings and stamp them so the change wins the sync merge. */
export function applySetting(st, fn, now = Date.now()) { fn(st.settings); stamp(st.settings, now); }
export const THEMES = ['system', 'light', 'dark'];
export const blocksValid = b => Object.values(b).every(x => x >= 5 && x <= 240);
export function setBlocks(st, nb, now = Date.now()) {
  if (!blocksValid(nb)) return false;
  applySetting(st, s => { s.blocks = { read: +nb.read, solve: +nb.solve, recall: +nb.recall }; }, now);
  return true;
}
export function setWeekdays(st, days, now = Date.now()) {
  if (days.length < 5 || days.length > 6) return false;
  applySetting(st, s => { s.weekdays = [...days]; }, now);
  return true;
}
export function toggleWeekday(days, n) { return days.includes(n) ? days.filter(d => d !== n) : [...days, n]; }
export function setTheme(st, theme, now = Date.now()) { if (THEMES.includes(theme)) applySetting(st, s => { s.theme = theme; }, now); }
export function setLang(st, lang, now = Date.now()) { applySetting(st, s => { s.lang = normalizeLang(lang); }, now); }
export function setMuted(st, muted, now = Date.now()) { applySetting(st, s => { s.muted = Boolean(muted); }, now); }
export function setStart(st, date, now = Date.now()) { if (date) applySetting(st, s => { s.start = date; }, now); }

/** The effective colour scheme for a theme setting. */
export const effectiveTheme = (theme, prefersDark) => (theme === 'dark' || (theme !== 'light' && prefersDark) ? 'dark' : 'light');

/** Days that have recorded evidence (what "clear day" can act on). */
export function recordedDays(plan, state) {
  return allCoreDays(plan).filter(day => {
    const d = state.days?.[day.day];
    return d && (d.read?.done || d.doneAt || d.quiz || Object.values(d.items || {}).some(Boolean)
      || Object.values(d.problems || {}).some(p => p.level)
      || Object.values(d.recall || {}).some(r => r.grade));
  });
}
/** Clear one day's evidence and the stage-gate ticks that may have depended on it. */
export function clearDay(st, day, now = Date.now()) {
  clearDayProgress(st, day.day, now);
  const old = st.assessments?.[day.stageId];
  if (old) st.assessments[day.stageId] = { ...old, checks: {}, u: now };
}
export const resetAllProgress = (st, now = Date.now()) => clearProgress(st, now);

/** Backup files are accepted only for these shapes. Throws an Error with a user-facing message. */
export function validateBackup(data, size = 0) {
  if (size > 10_000_000) throw Error(tr('File is too large.', 'ملف كبير جدًا.'));
  if (!data || ![5, 6].includes(data.version) || !data.days || !data.settings || typeof data.days !== 'object' || Array.isArray(data.days)) throw Error(tr('Unsupported backup format.', 'صيغة النسخة غير مدعومة.'));
  return data;
}
export const restoreBackup = (st, data, now = Date.now()) => restoreProgress(st, data, now);

/* ------------------------------------------------ Study: focus + problems */

const blankDay = () => ({ items: {}, read: {}, problems: {}, recall: {} });

/** Tick/untick a focus item (key "f<i>") on a day's checklist. */
export function toggleFocusItem(st, dayNum, key, now = Date.now()) {
  const d = st.days[dayNum] ||= blankDay();
  d.items ||= {};
  if (d.items[key]) delete d.items[key]; else d.items[key] = 'focus';
  stamp(d, now);
}

/** Start the clock on a plan problem. */
export function startProblem(st, dayNum, p, now = Date.now()) {
  const d = st.days[dayNum] ||= blankDay();
  d.problems ||= {};
  d.problems[p.key] = { ...(d.problems[p.key] || {}), startedAt: now };
  stamp(d, now);
}

/** Record an attempt result (level: solo | hint | solution | fail) and schedule its next review with FSRS-5. */
export function finishProblem(st, dayNum, p, level, evidence = {}, { now = Date.now(), date = todayIso(), id } = {}) {
  const d = st.days[dayNum], q = d.problems[p.key];
  const { accepted = false, aiHelp = false, submission = '', complexity = '' } = evidence;
  const minutes = q.startedAt ? Math.max(1, Math.round((now - q.startedAt) / 60000)) : null;
  const attempt = {
    id: id || globalThis.crypto?.randomUUID?.() || `${now}-${Math.random().toString(36).slice(2)}`,
    at: date, result: level, accepted: Boolean(accepted && level !== 'fail'), aiHelp: Boolean(aiHelp),
    minutes, time: minutes, complexity: complexity.trim(), submission: safeSubmission(submission),
  };
  q.attempts = [...(q.attempts || []), attempt];
  q.result = level; q.accepted = attempt.accepted; q.aiHelp = attempt.aiHelp; q.minutes = minutes; q.complexity = attempt.complexity; q.submission = attempt.submission;
  if (attempt.accepted) { q.level = level; q.at = date; }
  else { delete q.level; q.at = date; }
  delete q.startedAt;
  const prev = st.retry[p.key], open = prev && !prev.cleared && !prev.deleted;
  const card = review(open ? prev.card || (prev.due ? cardFromLegacy(prev) : initCard(date)) : initCard(date), gradeFor(level, { accepted: attempt.accepted, aiHelp: attempt.aiHelp, minutes }), date);
  st.retry[p.key] = { src: p.src, id: p.id, name: p.name, level, due: card.due, card, attempts: prev?.attempts || [], u: now };
  stamp(d, now);
  return attempt;
}

/** Abandon a running attempt / un-record the level (attempt history is kept). */
export function resetProblem(st, dayNum, key, now = Date.now()) {
  const d = st.days[dayNum], q = d?.problems?.[key];
  if (!q) return;
  delete q.startedAt; delete q.level; q.u = now; stamp(d, now);
}

/** Monthly study calendar grid (Sun..Sat) mapping each YYYY-MM-DD cell to scheduled sessions and rest days. */
export function monthCalendar(plan, state, { year, month, now = todayIso() } = {}) {
  const anchor = parse(now);
  const y = Number.isInteger(year) ? year : anchor.getFullYear();
  const m = Number.isInteger(month) ? month : anchor.getMonth();
  const blocks = state.settings?.blocks;
  const weekdays = studyWeekdays(state.settings);
  const { dates } = schedule(plan, state, now);
  const current = currentDay(plan, state);
  const stageById = new Map(plan.curriculum.stages.map((s, index) => {
    const loc = locStage(s);
    return [s.id, { id: s.id, title: loc.title, index }];
  }));

  const byDate = new Map();
  const pushItem = (dt, item) => {
    if (!dt) return;
    const arr = byDate.get(dt);
    if (arr) arr.push(item); else byDate.set(dt, [item]);
  };
  for (const d of plan.days) {
    const dt = dates[d.day];
    pushItem(dt, {
      day: locDay(d),
      stage: stageById.get(d.stageId) || null,
      done: dayDone(d, state.days?.[d.day], blocks),
      isCurrent: current?.day === d.day,
      isBuffer: Boolean(d.isBuffer),
      isCareer: false,
      problems: dayProblemProgress(d, state.days?.[d.day]),
      videos: (d.lesson?.resources || []).filter(r => r.kind === 'youtube' || /(?:youtu\.be\/|youtube\.com\/watch\?v=)/.test(r.url || '')).length,
    });
  }
  for (const c of plan.careerDays || []) {
    const ds = state.days?.[c.day];
    const done = dayDone(c, ds, blocks);
    const dt = done && ds?.doneAt ? ds.doneAt : c.targetDate;
    pushItem(dt, {
      day: locDay(c),
      stage: stageById.get(c.stageId) || null,
      done,
      isCurrent: false,
      isBuffer: false,
      isCareer: true,
      overdue: !done && Boolean(c.targetDate) && c.targetDate < now,
      problems: dayProblemProgress(c, ds),
      videos: (c.lesson?.resources || []).filter(r => r.kind === 'youtube' || /(?:youtu\.be\/|youtube\.com\/watch\?v=)/.test(r.url || '')).length,
    });
  }

  const firstOfMonth = `${y}-${String(m + 1).padStart(2, '0')}-01`;
  const firstDow = parse(firstOfMonth).getDay();
  const daysInMonth = new Date(y, m + 1, 0).getDate();
  const totalCells = Math.ceil((firstDow + daysInMonth) / 7) * 7;
  const gridStart = addDays(firstOfMonth, -firstDow);

  const cells = Array.from({ length: totalCells }, (_, i) => {
    const date = addDays(gridStart, i);
    const pd = parse(date);
    return {
      date,
      dayNum: pd.getDate(),
      inMonth: pd.getFullYear() === y && pd.getMonth() === m,
      isToday: date === now,
      isRest: !isStudyDate(date, weekdays),
      sessions: byDate.get(date) || [],
    };
  });

  const inMonthSessions = cells.filter(c => c.inMonth).flatMap(c => c.sessions);
  return {
    year: y,
    month: m,
    now,
    cells,
    monthSessions: inMonthSessions.length,
    monthDone: inMonthSessions.filter(s => s.done).length,
    monthProblems: sum(inMonthSessions, s => s.problems[1]),
    monthProblemsSolved: sum(inMonthSessions, s => s.problems[0]),
  };
}
