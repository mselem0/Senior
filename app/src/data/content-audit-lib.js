// Shared loader for the content audit (content-audit.test.js) and tools/build-dossier.mjs.
// Pure helpers over the built plan; contains no curriculum content itself.
import { readFileSync } from 'node:fs';
import { buildPlan, allCoreDays, allPlanDays } from './plan.js';
import { weekdaySchedule, DEFAULT_WEEKDAYS } from '../game/plan.js';
import { blank } from '../sync/store.js';
import { resolveLocalResource, LOCAL_BOOKS, CHAPTER_PAGES } from './books.js';
import { AR_CURRICULUM } from './i18n/ar-curriculum.js';

export const START = '2026-12-15';
const ROOT = new URL('../../../', import.meta.url);

export function loadPlan() {
  const raw = readFileSync(new URL('study-days-data.js', ROOT), 'utf8');
  return buildPlan(JSON.parse(raw.slice(raw.indexOf('{'), raw.lastIndexOf('}') + 1)));
}

export function loadBookPages() {
  return JSON.parse(readFileSync(new URL('app/src/data/__fixtures__/book-pages.json', ROOT), 'utf8'));
}

export function loadAudit(start = START) {
  const plan = loadPlan();
  const st = blank();
  st.settings.start = start;
  st.settings.weekdays = [...DEFAULT_WEEKDAYS];
  const sched = weekdaySchedule(plan, st, start);
  const entries = [
    ...plan.days.map((d, i) => ({ d, track: 'main', date: sched.dates[d.day], order: i })),
    ...plan.careerDays.map((d, i) => ({ d, track: 'career', date: d.targetDate, order: i })),
  ].sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : a.track === 'main' ? -1 : 1));
  const dateOf = new Map(entries.map(e => [e.d.id, e.date]));
  return { plan, sched, entries, dateOf, AR_CURRICULUM };
}

export const isBuffer = d => d.isBuffer || d.kind === 'buffer';
export const isLegacy = d => d.sourceVersion === 1;
export const resourcesOf = d => d.lesson?.resources || [];
export const arOf = id => AR_CURRICULUM.lessons[id];

export const isPracticeDay = d =>
  /practice|(^|\.)set\.|mock|contest/i.test(d.id) || /Pattern|Practice/.test(d.title || '');

// Legacy spaced/redo are a single tuple ['lc','slug','Title'] or a list of tuples.
export function tuples(x) {
  if (!x || !x.length) return [];
  return typeof x[0] === 'string' ? [x] : x;
}
export const pkey = p => `${p[0]}:${p[1]}`;

export function allStrings(obj, path = '', out = []) {
  if (typeof obj === 'string') out.push([path, obj]);
  else if (Array.isArray(obj)) obj.forEach((v, i) => allStrings(v, `${path}[${i}]`, out));
  else if (obj && typeof obj === 'object') for (const k of Object.keys(obj)) allStrings(obj[k], path ? `${path}.${k}` : k, out);
  return out;
}

export { resolveLocalResource, LOCAL_BOOKS, CHAPTER_PAGES, allCoreDays, allPlanDays };
