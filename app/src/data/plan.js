import { CURRICULUM } from './curriculum.js';

// Zero-Gaps Relocation Sprint (197 core sessions @ 6 days/wk ≈ 33 wks, Dec 2026 -> late Jul 2027).
// Full C++ syntax/STL + Linux/Auth/Compose + Decorator/State + TCP/RPC/Feed/Autocomplete + Parking Lot LLD included.
const SPRINT_CORE_LEGACY = new Set([1, 2, 3, 4, 5, 8, 9, 10, 11, 15, 16, 19, 23, 24, 29, 32, 36, 37, 38, 39, 43, 46]);
const SPRINT_CORE_IDS = new Set([
  // Stage 1: C++ & STL Fast-Track (10 v2 + 10 legacy = 20)
  'cpp.files', 'cpp.multifile', 'cpp.ownership', 'cpp.stl', 'cpp.move', 'cpp.smartptr', 'cpp.lambdas', 'cpp.algorithms', 'cpp.cmake', 'cpp.debug',
  // Stage 2: Data Structures Core (29)
  'ds.analysis', 'ds.analysis.arrays-hashing', 'ds.linear', 'ds.linear.stack', 'ds.linear.queue', 'ds.linear.lists-practice', 'ds.linear.lru', 'ds.linear.monotonic-stack',
  'ds.recursion', 'ds.trees', 'ds.trees.traversal', 'ds.trees.bst', 'ds.trees.practice', 'ds.trees.practice2', 'ds.trees.tries', 'ds.hashheap',
  'ds.hash.practice', 'ds.heap', 'ds.heap.practice', 'ds.heap.twoheaps', 'ds.sorting.merge', 'ds.sorting.quickselect',
  'ds.practice.two-pointers', 'ds.practice.sliding-window', 'ds.practice.binary-search', 'ds.disjoint', 'ds.disjoint.practice', 'ds.graphs', 'ds.graphs.traversal',
  // Stage 3: Algorithm Patterns Core (30)
  'alg.complexity', 'alg.sorting', 'alg.search', 'alg.backtrack', 'alg.backtrack.permutations', 'alg.backtrack.partition', 'alg.greedy', 'alg.greedy.intervals',
  'alg.greedy.neetcode', 'alg.dp', 'alg.dp.coins', 'alg.dp.lis', 'alg.dp.knapsack', 'alg.dp.strings', 'alg.dp.grid', 'alg.dp.1d-patterns',
  'alg.dp.2d-patterns', 'alg.prefix', 'alg.bits', 'alg.two-pointers', 'alg.binary', 'alg.graph', 'alg.graph.bfs', 'alg.graph.dfs',
  'alg.graph.neetcode', 'alg.graph.dijkstra', 'alg.graph.advanced', 'alg.graph.trees', 'alg.graph.directed', 'alg.mock',
  // Stage 4: Engineering Essentials (9)
  'eng.git.rebase', 'eng.tests.integration', 'eng.http.rest', 'eng.http.auth', 'eng.debug', 'eng.cli', 'eng.docker', 'eng.docker.compose', 'eng.ci',
  // Stage 5: OOP & Clean Design (9)
  'design.domain', 'design.strategy', 'design.observer', 'design.decorator', 'design.creation', 'design.adapters', 'design.state', 'design.solid.srp', 'design.solid.lsp',
  // Stage 6: Databases & Distributed Systems (39)
  'sys.sql', 'sys.sql.agg', 'sys.index.btree', 'sys.index.composite', 'sys.index.explain', 'sys.index.pagination', 'sys.transactions', 'sys.tx.isolation',
  'sys.concurrency', 'sys.tx.deadlock', 'sys.os.threads', 'sys.os.locks', 'sys.net.tcp', 'sys.net.web', 'sys.net.scale',
  'sys.ddia.tradeoffs', 'sys.ddia.requirements', 'sys.ddia.storage', 'sys.ddia.evolution', 'sys.replication', 'sys.ddia.multileader',
  'sys.ddia.sharding', 'sys.ddia.routing', 'sys.ddia.tx', 'sys.ddia.faults', 'sys.ddia.time', 'sys.ddia.linear', 'sys.ddia.consensus', 'sys.ddia.stream',
  'sys.cachequeue', 'sys.xu.estimation', 'sys.xu.ratelimit', 'sys.xu.hashing', 'sys.xu.kv', 'sys.xu.idurl', 'sys.xu.notify', 'sys.xu.feed', 'sys.xu.chat', 'sys.xu.autocomplete',
  // Stage 7: LLD & Practical Concurrency (13)
  'lld.framework', 'lld.ratelimiter', 'lld.cache', 'lld.pubsub', 'lld.parking', 'lld.booking', 'lld.scheduler',
  'lld.conc.mutex', 'lld.conc.queue', 'lld.conc.pool', 'lld.conc.deadlock', 'lld.conc.async', 'lld.gate',
  // Stage 8: Production Distributed Service, Security & AI (17)
  'prod.spec', 'prod.schema', 'prod.concurrency', 'prod.idempotency', 'prod.outbox', 'prod.workers', 'prod.cache', 'prod.ratelimit', 'prod.resilience',
  'prod.security', 'prod.metrics', 'prod.tracing', 'prod.loadtest', 'prod.deploy', 'prod.ai.arch', 'prod.ai.guardrails', 'prod.ai.evals',
  // Stage 9: Relocation Interviews & Job Search (19)
  'int.formats', 'int.coding', 'int.set.arrays', 'int.set.trees', 'int.set.graphs', 'int.set.dp', 'int.mock.coding1', 'int.mock.coding2',
  'int.ai.coding', 'int.design', 'int.design.mock1', 'int.design.deepdive', 'int.design.mock3', 'int.stories', 'int.stories.refine', 'int.behavioral.mock',
  'int.project', 'int.cv', 'int.jobsearch',
]);

// The v1 PDF and its numeric day IDs are immutable: existing notes and ink keep their anchors.
// v2 lessons are projected onto the same study interface, never into the archived PDF.
export function buildPlan(archive, curriculum = CURRICULUM) {
  const days = [], optionalDays = [];
  const useSprint = curriculum === CURRICULUM;
  const numberFor = id => 1000 + [...id].reduce((h, c) => (Math.imul(h, 31) + c.charCodeAt(0)) >>> 0, 0);
  curriculum.stages.forEach((stage, index) => {
    if (index === 0) {
      archive.days.forEach(raw => {
        const d = auditLegacy(raw, stage.id);
        if (useSprint && !SPRINT_CORE_LEGACY.has(d.day)) optionalDays.push({ ...d, optional: true });
        else days.push(d);
      });
    }
    stage.lessons.forEach(lesson => {
      const isOpt = Boolean(lesson.optional) || (useSprint && !SPRINT_CORE_IDS.has(lesson.id));
      const day = {
        day: numberFor(lesson.id), id: lesson.id, stageId: stage.id, sourceVersion: curriculum.version,
        title: lesson.title, kind: 'lesson', lesson, problems: lesson.problems || [],
        extra: lesson.apply, recall: [lesson.recall],
        ...(isOpt ? { optional: true } : {}),
      };
      (isOpt ? optionalDays : days).push(day);
    });
  });
  // Front-load the modern tools needed by later C++ exercises without changing legacy IDs.
  const supplements = days.filter(d => d.kind === 'lesson' && d.stageId === curriculum.stages[0].id);
  const ordered = days.filter(d => !supplements.includes(d));
  const after = {
    'cpp.stl': 4, 'cpp.files': 10, 'cpp.ownership': 25, 'cpp.multifile': 40,
    'cpp.move': 44, 'cpp.lambdas': 44, 'cpp.smartptr': 45, 'cpp.algorithms': 45, 'cpp.cmake': 45, 'cpp.debug': 45,
  };
  for (const lesson of supplements) {
    const anchor = ordered.findIndex(d => d.sourceVersion === 1 && d.day >= (after[lesson.id] || 40));
    // Lessons sharing an anchor keep their file order: skip past supplements already placed there.
    let at = anchor < 0 ? ordered.filter(d => d.sourceVersion === 1).length : anchor;
    while (supplements.includes(ordered[at])) at++;
    ordered.splice(at, 0, lesson);
  }
  const perWeek = useSprint ? 6 : 5;
  ordered.forEach((d, i) => { d.sequence = i + 1; d.week = Math.floor(i / perWeek) + 1; });
  return { ...archive, version: curriculum.version, days: ordered, optionalDays, curriculum };
}

const CORE = {
  1: ['4A', '617A'], 2: ['subtract-the-product-and-sum-of-digits-of-an-integer'],
  3: ['fizz-buzz', 'number-of-steps-to-reduce-a-number-to-zero'], 4: ['282A', '231A'],
  5: ['richest-customer-wealth', 'average-salary-excluding-the-minimum-and-maximum-salary'],
  8: ['fibonacci-number', 'find-numbers-with-even-number-of-digits'], 9: ['reverse-string', 'power-of-two'],
  11: ['design-parking-system'], 12: ['design-an-ordered-stream', 'shuffle-the-array'],
  19: ['valid-palindrome'], 22: ['110A'], 26: ['linked-list-cycle', 'remove-linked-list-elements'],
  29: ['41A'], 30: [], 32: [], 34: ['valid-parentheses'], 41: ['two-sum', 'group-anagrams'], 31: ['palindrome-linked-list'], 33: ['remove-all-adjacent-duplicates-in-string'],
  39: ['sort-array-by-increasing-frequency', 'group-anagrams'], 45: ['design-underground-system'],
  47: ['reverse-linked-list', 'two-sum', 'valid-parentheses'],
};
const LEGACY_TITLES = {
  1: 'First C++ Program: cout, cin & Variables',
  2: 'Types, Casts & Arithmetic Operations',
  3: 'Loops & Conditionals (if)',
  4: 'switch, Logic, break & continue',
  5: 'Structures & Enums',
  6: 'Week 1 Review',
  8: 'Functions: Declarations, Arguments & Return Values',
  9: 'References, Overloading & Recursion',
  10: 'Scope, static & const',
  11: 'Classes, Objects & Constructors',
  12: 'Copy Constructor, static Members & const',
  13: 'Week 2 Review',
  15: 'Arrays & 2D Arrays',
  16: 'C-Strings & std::string',
  17: 'Operator Overloading',
  18: 'Data Conversion & explicit',
  19: 'Inheritance: Basics',
  20: 'Week 3 Review',
  22: 'Inheritance: Levels, Multiple Inheritance & Composition',
  23: 'Pointers 1: Addresses, Arrays & Functions',
  24: 'Pointers 2: Strings & new/delete',
  25: 'Pointers 3: Linked List from Scratch',
  26: 'Pointers 4: Wrap-Up & Debugging',
  27: 'Pointers Week Review',
  29: 'Virtual Functions & Polymorphism',
  30: 'friend, static Functions, Assignment & Copy',
  31: 'this Pointer & RTTI',
  32: 'Templates',
  33: 'Exceptions',
  34: 'Week 5 Review',
  36: 'STL 1: Introduction & Algorithms',
  37: 'STL 2: vector, list, deque & Iterators',
  38: 'STL 3: set & map',
  39: 'STL 4: Function Objects & Comparators',
  40: 'Problem-Solving Marathon: STL',
  41: 'STL Review',
  43: 'Modern C++ 1: auto, range-for & constexpr',
  44: 'Modern C++ 2: Lambdas & Move Semantics',
  45: 'Modern C++ 3: Containers & Smart Pointers',
  46: 'Project Day: Library Management System',
  47: 'Stage 1 Checkpoint',
};
// The archive was written with Arabic-Indic digits; the app shows Latin 0-9 everywhere.
const latinDigits = v => typeof v === 'string' ? v.replace(/[\u0660-\u0669]/g, c => String(c.charCodeAt(0) - 0x660))
  : Array.isArray(v) ? v.map(latinDigits)
  : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, latinDigits(x)])) : v;
function auditLegacy(raw, stageId) {
  const d = latinDigits(raw);
  const original = d.problems || d.redo || [];
  const ids = CORE[d.day] || original.slice(0, 2).map(p => p[1]);
  const core = original.filter(p => ids.includes(p[1]));
  return { ...d, id: `cpp-v1-${d.day}`, stageId, sourceVersion: 1,
    title: LEGACY_TITLES[d.day] || d.title,
    problems: core, redo: undefined, optionalProblems: original.filter(p => !ids.includes(p[1])), video: undefined, videoOptional: true,
    extra: d.extra || (!core.length && d.kind !== 'project' ? 'اكتب مثالًا صغيرًا يطبق موضوع الدرس، اختبر الحالات الحدية واشرح اختياراتك بدون مساعد.' : undefined),
    ...(d.day === 47 ? { checklist: ['ابنِ مشروع المكتبة من ملفات مستقلة مع اختبارات وحدود ملكية واضحة.', 'اشرح التعقيد والـ stack والـ heap وRAII، وصحح خطأ ذاكرة بالـ sanitizer.'] } : {}),
  };
}

export const stageFor = (plan, day) => plan.curriculum.stages.find(s => s.id === day?.stageId);
export function stageProgress(plan, state, isDone) {
  return plan.curriculum.stages.map(s => {
    const days = plan.days.filter(d => d.stageId === s.id);
    const completed = days.filter(d => isDone(d, state.days?.[d.day], state.settings?.blocks)).length;
    const checks = state.assessments?.[s.id]?.checks || {};
    const passed = !!state.assessments?.[s.id]?.evidence?.trim() && s.gate.every((_, i) => checks[i]);
    return { ...s, days, completed, passed, percent: Math.round(completed / days.length * 100) };
  });
}
