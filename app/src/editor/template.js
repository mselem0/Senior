import { tr } from '../lib/i18n.js';

// Skeleton for a fresh day note, built from the plan.
export function legacyTemplate(d, book) {
  const L = [tr(`# Day ${d.sequence || d.day} — ${d.title}`, `# يوم ${d.sequence || d.day} — ${d.title}`), ''];
  if (d.read?.length) L.push(tr(`> ${book} — from ${d.read[0].start} to ${d.read[0].stop}`, `> ${book} — من ${d.read[0].start} لحد ${d.read[0].stop}`), '');
  if (d.focus?.length) { L.push(tr('## Core Ideas', '## الأفكار الأساسية'), ''); for (const f of d.focus) L.push(`### ${f}`, '', ''); }
  L.push(tr('## Key Code', '## كود مهم'), '', '```cpp', '', '```', '');
  L.push(tr('## Mistakes I Made', '## غلطات وقعت فيها'), '', '- ', '');
  L.push(tr('## Open Questions', '## أسئلة لسه مش واضحة'), '', '- [ ] ', '');
  return L.join('\n');
}

/** Clean minimal starter (like opening a fresh .md file in VS Code). */
export function dayTemplate(d) {
  return tr(`# Day ${d.sequence || d.day} — ${d.title}\n\n`, `# يوم ${d.sequence || d.day} — ${d.title}\n\n`);
}
