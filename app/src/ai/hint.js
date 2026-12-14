// Pure hint-ladder helpers (no store/DOM imports so they stay unit-testable).
import { tr } from '../lib/i18n.js';

/** Socratic hint ladder. Level 5 is the full solution (needs an explicit confirm, counts as "Saw solution"). */
export const HINT_LEVELS = [
  { level: 1, get name() { return tr('Direction', 'اتجاه'); }, get desc() { return tr('A guiding question to steer your thinking', 'سؤال يوجّه تفكيرك'); } },
  { level: 2, get name() { return tr('Core Idea', 'الفكرة'); }, get desc() { return tr('The pattern without code', 'الـ pattern من غير كود'); } },
  { level: 3, get name() { return tr('Steps', 'خطوات'); }, get desc() { return tr('Plain-language steps without code', 'خطوات بالكلام من غير كود'); } },
  { level: 4, get name() { return tr('Code Review', 'مراجعة كودك'); }, get desc() { return tr('Where the bug is and why', 'مكان الغلطة وسببها'); }, needsCode: true },
  { level: 5, get name() { return tr('Solution', 'الحل'); }, get desc() { return tr('The full solution', 'الحل الكامل'); }, needsConfirm: true },
];
export const hintLevel = n => HINT_LEVELS[n - 1];
/** Next ladder level given the highest level already used (0 = none); null when the ladder is exhausted. */
export const nextHintLevel = used => (used >= HINT_LEVELS.length ? null : Math.max(0, used | 0) + 1);

/** Context for a mode:'hint' request. `level`/`hintLevel` select the prompt; level 5 is refused server-side without confirmSolution. */
export function hintContext(base, { problem, level, code = '', previousHints = [], confirm = false }) {
  const { src, id, name, idea, url } = problem || {};
  return {
    ...base, problem: { src, id, name, idea, url }, level, hintLevel: level, previousHints: previousHints.slice(-4),
    ...(level === 4 ? { code: code.slice(0, 6000) } : {}),
    ...(level === 5 ? { confirmSolution: confirm === true } : {}),
  };
}

export function hintRequestText(level, name) {
  const l = hintLevel(level);
  return level === 4
    ? tr(`Review my code for ${name} and tell me where the bug is.`, `راجع كودي للمسألة ${name} وقولي الغلطة فين.`)
    : level === 5
      ? tr(`I'm sure, I want the full solution for ${name}.`, `أنا متأكد، عايز الحل الكامل للمسألة ${name}.`)
      : tr(`I need a hint (${l.name}) for ${name}.`, `محتاج تلميح (${l.name}) للمسألة ${name}.`);
}
