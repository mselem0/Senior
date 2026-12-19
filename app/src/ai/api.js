// Local terminal LLM CLI / Gemini API through tracker/server.py.
import { getState } from '../sync/store.js';
import { PLAN, game } from '../lib/game.js';
import { allPlanDays, lessonDays } from '../data/plan.js';
import { currentDay } from '../game/plan.js';
import { tr } from '../lib/i18n.js';

export async function aiStatus() {
  try { const r = await fetch('/api/ai/status'); return r.ok ? r.json() : { configured: false }; } catch { return { configured: false, offline: true }; }
}

export async function testAiProvider(config = {}) {
  const r = await fetch('/api/ai/test', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(config) });
  const body = await r.json().catch(() => ({}));
  if (!r.ok || body.error) throw new Error(body.error || tr('Connection test failed.', 'فشل اختبار الاتصال.'));
  return body;
}

export async function saveAiConfig(config = {}) {
  const r = await fetch('/api/ai/config', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(config) });
  const body = await r.json().catch(() => ({}));
  if (!r.ok || body.error) throw new Error(body.error || tr('Could not save settings.', 'مقدرتش أحفظ الإعدادات.'));
  return body;
}

export async function resetAiSession(sessionKey) {
  if (!sessionKey) return;
  try {
    await fetch('/api/ai/session/reset', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sessionKey }),
    });
  } catch { /* ignore when offline */ }
}

/** Context the server folds into the mentor's system prompt. */
export function baseContext(extra = {}) {
  const s = getState(), g = game(s), cur = currentDay(PLAN, s);
  const day = extra.dayNum ? allPlanDays(PLAN).find(d => d.day === extra.dayNum) : cur;
  return {
    volume: PLAN.id, volumeTitle: PLAN.title,
    day: day ? { day: day.day, week: day.week, kind: day.kind, title: day.title, focus: day.focus, skim: day.skim, problems: day.problems, recall: day.recall, read: day.read, lesson: day.lesson, curriculumVersion: PLAN.version, stageId: day.stageId, track: day.track } : null,
    stats: { level: g.level, title: g.title.name, xp: g.xp, streak: g.streak.current, daysDone: g.counters.daysDone, totalDays: lessonDays(PLAN).length, solved: g.counters.solved, solo: g.counters.solo, hint: g.counters.hint, solution: g.counters.solution, currentDay: cur?.day ?? null },
    ...extra,
  };
}

/**
 * Stream a chat answer. Calls onText(chunk) as text arrives; resolves with the full text.
 * Throws Error on failure.
 */
export async function chat({ mode = 'chat', messages, context, onText, signal }) {
  const r = await fetch('/api/ai/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ mode, messages, context, ...(mode === 'hint' && context?.level ? { level: context.level } : {}) }), signal });
  if (!r.ok || !r.body) throw new Error(r.status === 404 ? tr('Server is missing the AI Mentor endpoint — restart the server.', 'السيرفر محتاج يتعاد تشغيله لتفعيل المرشد.') : tr('Could not reach the AI Mentor right now.', 'مقدرتش أوصل للمرشد دلوقتي.'));
  const reader = r.body.getReader(), dec = new TextDecoder();
  let buf = '', full = '';
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    buf += dec.decode(value, { stream: true });
    let i;
    while ((i = buf.indexOf('\n\n')) >= 0) {
      const block = buf.slice(0, i); buf = buf.slice(i + 2);
      for (const line of block.split('\n')) {
        if (!line.startsWith('data:')) continue;
        let msg; try { msg = JSON.parse(line.slice(5).trim()); } catch { continue; }
        if (msg.error) throw new Error(msg.error);
        if (msg.text) { full += msg.text; onText?.(msg.text, full); }
      }
    }
  }
  return full;
}

export async function aiJson(mode, context) {
  const r = await fetch('/api/ai/json', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ mode, context }) });
  const body = await r.json().catch(() => ({}));
  if (!r.ok || body.error) throw new Error(body.error || tr('AI Mentor did not respond.', 'المرشد مردش.'));
  return body;
}

/** Stream the mock interviewer (English). Same contract as chat(): onText(chunk, full), resolves with the full text. */
export function interviewChat({ messages, context, onText, signal }) {
  return chat({ mode: 'interviewer', messages, context, onText, signal });
}

/** Grade a finished mock interview. kind: 'behavioral' | 'design'. context: { company, values, question, transcript, level }. */
export function gradeInterview(kind, context) {
  return aiJson(kind === 'design' ? 'design_grade' : 'behavioral_grade', context);
}

export * from './hint.js';
export * from './interviewer.js';

/** Ask Gemini for a diagram patch. context: { question, transcript, graph } -> { add, connect, remove, note }. */
export function diagramPatch(context) {
  return aiJson('design_diagram', context);
}

/** Critique the diagram. context: { question, transcript, graph, targetQps? } -> { issues, strengths, followups }. */
export function critiqueDesign(context) {
  return aiJson('design_critique', context);
}
