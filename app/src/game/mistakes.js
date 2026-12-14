// Mistake log: state.mistakes[problemKey] = { entries: [{ id, cause, note, at, u, deleted? }], u }.
// Entries merge by id across devices (see store.js mergeMistakes); removal leaves a tombstone.
import { tr } from '../lib/i18n.js';

export const CAUSES = [
  { id: 'edge-case', en: 'Edge case', ar: 'حالة حدّية', get t() { return tr(this.en, this.ar); } },
  { id: 'wrong-pattern', en: 'Wrong pattern', ar: 'نمط غلط', get t() { return tr(this.en, this.ar); } },
  { id: 'complexity', en: 'Complexity', ar: 'التعقيد', get t() { return tr(this.en, this.ar); } },
  { id: 'off-by-one', en: 'Off-by-one', ar: 'خطأ بواحد', get t() { return tr(this.en, this.ar); } },
  { id: 'misread', en: 'Misread prompt', ar: 'قرأت السؤال غلط', get t() { return tr(this.en, this.ar); } },
  { id: 'implementation', en: 'Implementation bug', ar: 'خطأ في التنفيذ', get t() { return tr(this.en, this.ar); } },
  { id: 'other', en: 'Other', ar: 'سبب تاني', get t() { return tr(this.en, this.ar); } },
];
export const CAUSE_IDS = CAUSES.map(c => c.id);
export const causeLabel = id => {
  const c = CAUSES.find(x => x.id === id) || CAUSES.at(-1);
  return tr(c.en, c.ar);
};
export const mistakeKey = k => (String(k).startsWith('lc:') ? String(k).toLowerCase() : String(k));

const uid = now => globalThis.crypto?.randomUUID?.() || `${now}-${Math.random().toString(36).slice(2)}`;

/** Add a mistake to a problem. Run inside `update(...)`. Returns the entry. */
export function logMistake(st, problemKey, { cause = 'other', note = '' } = {}, { now = Date.now(), date, id } = {}) {
  const key = mistakeKey(problemKey);
  const bag = (st.mistakes ||= {});
  const m = (bag[key] ||= { entries: [], u: 0 });
  const entry = { id: id || uid(now), cause: CAUSE_IDS.includes(cause) ? cause : 'other', note: String(note).trim().slice(0, 500), at: date || new Date(now).toLocaleDateString('en-CA'), u: now };
  m.entries = [...m.entries, entry];
  m.u = Math.max(now, m.u + 1);
  return entry;
}

/** Remove one entry (tombstoned so it stays removed after sync). */
export function removeMistake(st, problemKey, id, now = Date.now()) {
  const m = st.mistakes?.[mistakeKey(problemKey)];
  const e = m?.entries.find(x => x.id === id);
  if (!e) return false;
  m.entries = m.entries.map(x => (x.id === id ? { ...x, deleted: true, u: Math.max(now, (x.u || 0) + 1) } : x));
  m.u = Math.max(now, m.u + 1);
  return true;
}

export const mistakeEntries = (state, problemKey) => (state.mistakes?.[mistakeKey(problemKey)]?.entries || []).filter(e => !e.deleted);
export const mistakeCount = state => Object.values(state.mistakes || {}).reduce((n, m) => n + (m?.entries || []).filter(e => !e.deleted).length, 0);
