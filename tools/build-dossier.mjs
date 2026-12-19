// Builds tools/out/curriculum-dossier.md and tools/out/dossier/<stageId>.md.
// Run: cd app && npx vite-node ../tools/build-dossier.mjs
import { mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { loadAudit, loadBookPages, isBuffer, isLegacy, resolveLocalResource, tuples } from '../app/src/data/content-audit-lib.js';
import { locDay } from '../app/src/data/i18n/localize.js';
import { formatRanges } from '../app/src/data/books.js';

const root = join(dirname(fileURLToPath(import.meta.url)), 'out');
const { plan, sched, entries } = loadAudit();
const pages = loadBookPages();
const stageTitle = Object.fromEntries(plan.curriculum.stages.map(s => [s.id, s.title || s.id]));
const one = s => String(s ?? '').replace(/\s*\n\s*/g, ' ').trim();
const prob = p => `\`${p[0]}:${p[1]}\` ${p[2] || ''} — ${one(p[3] || p[2] || '')}`;

function resBlock(r) {
  const m = resolveLocalResource(r);
  let where = m?.mode || '?';
  if (m?.mode === 'pdf') {
    const n = m.pages?.length;
    where = `PDF ${m.bookId} pp. ${m.ranges?.length ? formatRanges(m.ranges) : 'NO RANGE'}${n ? ` (${n} pages of ${pages[m.bookId]?.pages})` : ''}`;
  }
  return `  - [${where}] **${r.title}** (${r.minutes ?? '?'} min) — ${one(r.why)}${m?.mode === 'external' || m?.mode === 'article' || m?.mode === 'video' ? ` <${r.url}>` : ''}`;
}

function block(e, index) {
  const d = e.d, ar = locDay(d, 'ar'), l = d.lesson, al = ar?.lesson;
  const L = [];
  L.push(`### ${e.track === 'career' ? 'C' : ''}${index}. ${e.date} — ${d.id} — ${d.title}${ar && ar.title !== d.title ? ` / ${ar.title}` : ''}`);
  L.push(`- track: ${e.track}${d.blockId ? ` | block ${d.blockId}` : ''} | stage ${d.stageId} | kind ${d.kind}${isBuffer(d) ? ' (buffer)' : ''}${isLegacy(d) ? ' | legacy C++ day' : ''} | day# ${d.day} | seq ${d.sequence ?? d.careerIndex ?? ''}`);
  if (isBuffer(d)) {
    (d.focus || []).forEach(f => L.push(`- focus: ${one(f)}`));
    return L.join('\n');
  }
  if (l) {
    for (const k of ['goal', 'learn', 'apply', 'recall', 'evidence']) {
      L.push(`- ${k}: ${one(l[k])}`);
      if (al && al[k] !== l[k]) L.push(`  - AR: ${one(al[k])}`);
    }
    L.push(`- minutes: ${l.minutes ?? '?'} | prerequisites: ${(l.prerequisites || []).join(', ') || '-'}`);
    L.push('- resources:');
    (l.resources || []).forEach((r, i) => { L.push(resBlock(r)); if (al?.resources?.[i]?.why && al.resources[i].why !== r.why) L.push(`    - AR: ${one(al.resources[i].why)}`); });
  } else {
    (d.read || []).forEach(r => L.push(`- read: ${r.book} pp.${r.from}-${r.to} (${one(r.start)} → ${one(r.stop)})`));
    if (d.readPages) L.push(`- readPages: ${JSON.stringify(d.readPages)}`);
    for (const k of ['focus', 'skim', 'exercises', 'extra', 'note', 'video']) if (d[k]) L.push(`- ${k}: ${one(Array.isArray(d[k]) ? d[k].join(' | ') : typeof d[k] === 'object' ? JSON.stringify(d[k]) : d[k])}`);
    if (d.recall) L.push(`- recall: ${one([].concat(d.recall).join(' | '))}`);
  }
  if (d.problems?.length) { L.push('- problems:'); d.problems.forEach(p => L.push(`  - ${prob(p)}`)); }
  if (d.optionalProblems?.length) L.push(`- optional problems: ${d.optionalProblems.map(p => `${p[0]}:${p[1]}`).join(', ')}`);
  for (const k of ['spaced', 'redo']) if (d[k]) L.push(`- ${k}: ${tuples(d[k]).map(p => `${p[0]}:${p[1]}`).join(', ')}`);
  if (d.checklist?.length) L.push(`- gate checklist: ${d.checklist.length} items`);
  return L.join('\n');
}

const main = entries.filter(e => e.track === 'main'), career = entries.filter(e => e.track === 'career');
const head = `# Curriculum dossier\n\nGenerated ${new Date().toISOString().slice(0, 10)} for plan start 2026-12-15 (Fri off). Main finish ${sched.finish}. ${main.length} main days (${plan.bufferCount} buffers), ${career.length} career sessions, ${plan.optionalDays.length} optional days.\nRegenerate: \`cd app && npx vite-node ../tools/build-dossier.mjs\`\n\n`;

const mainBlocks = main.map((e, i) => ({ e, text: block(e, i + 1) }));
const careerBlocks = career.map((e, i) => ({ e, text: block(e, i + 1) }));
const optional = plan.optionalDays.map(d => `- ${d.id} (${d.stageId}) ${d.title}${d.problems?.length ? ` — ${d.problems.map(p => p[1]).join(', ')}` : ''}`).join('\n');

rmSync(join(root, 'dossier'), { recursive: true, force: true });
mkdirSync(join(root, 'dossier'), { recursive: true });
writeFileSync(join(root, 'curriculum-dossier.md'),
  head + '## Main track\n\n' + mainBlocks.map(b => b.text).join('\n\n') +
  '\n\n## Career track\n\n' + careerBlocks.map(b => b.text).join('\n\n') +
  '\n\n## Optional days (brief)\n\n' + optional + '\n');
for (const s of plan.curriculum.stages) {
  const m = mainBlocks.filter(b => b.e.d.stageId === s.id), c = careerBlocks.filter(b => b.e.d.stageId === s.id);
  const o = plan.optionalDays.filter(d => d.stageId === s.id);
  writeFileSync(join(root, 'dossier', `${s.id}.md`),
    `# Stage ${s.id}: ${stageTitle[s.id]}\n\nstage goal: ${one(s.goal)}\ngate: ${(s.gate || []).map(one).join(' | ')}\n\n` +
    (m.length ? '## Main\n\n' + m.map(b => b.text).join('\n\n') + '\n\n' : '') +
    (c.length ? '## Career\n\n' + c.map(b => b.text).join('\n\n') + '\n\n' : '') +
    (o.length ? '## Optional\n\n' + o.map(d => `- ${d.id} ${d.title}`).join('\n') + '\n' : ''));
}
console.log(`dossier: ${main.length} main, ${career.length} career, ${plan.curriculum.stages.length} stages -> ${root}`);
