import { CURRICULUM } from './curriculum.js';

// Relocation Sprint: explicit main-track order (184 non-interview core sessions + 15 buffers = 199 study days)
// plus 19 parallel Saturday career-track sessions (total 197 core lessons).
export const CAREER_START_DATE = '2027-04-03';

const SPRINT_CORE_LEGACY = new Set([1, 2, 3, 4, 5, 8, 9, 10, 11, 15, 16, 19, 23, 24, 29, 32, 36, 37, 38, 39, 43, 46]);

export const CAREER_SCHEDULE = [
  { id: 'int.cv', targetDate: '2027-01-09' },
  { id: 'int.stories', targetDate: '2027-01-23' },
  { id: 'int.stories.refine', targetDate: '2027-02-06' },
  { id: 'int.formats', targetDate: '2027-02-20' },
  { id: 'int.coding', targetDate: '2027-02-27' },
  { id: 'int.mock.coding1', targetDate: '2027-03-06' },
  { id: 'int.set.arrays', targetDate: '2027-03-13' },
  { id: 'int.set.trees', targetDate: '2027-03-20' },
  { id: 'int.project', targetDate: '2027-03-27' },
  { id: 'int.jobsearch', targetDate: '2027-04-03' },
  { id: 'int.set.dp', targetDate: '2027-04-10' },
  { id: 'int.set.graphs', targetDate: '2027-04-24' },
  { id: 'int.mock.coding2', targetDate: '2027-05-01' },
  { id: 'int.behavioral.mock', targetDate: '2027-05-08' },
  { id: 'int.ai.coding', targetDate: '2027-05-15' },
  { id: 'int.mock.coding3', targetDate: '2027-05-22' },
  { id: 'int.design', targetDate: '2027-06-05' },
  { id: 'int.design.mock1', targetDate: '2027-06-12' },
  { id: 'int.design.deepdive', targetDate: '2027-06-19' },
  { id: 'int.design.mock3', targetDate: '2027-06-26' },
];
const CAREER_MAP = new Map(CAREER_SCHEDULE.map((c, i) => [c.id, { ...c, index: i + 1 }]));

export const SYSTEMS_BLOCK_B = [
  'sys.sql', 'sys.sql.agg', 'sys.index.btree', 'sys.index.composite', 'sys.index.explain',
  'sys.index.pagination', 'sys.transactions', 'sys.tx.isolation', 'sys.concurrency',
  'sys.tx.deadlock', 'sys.net.tcp', 'sys.net.web', 'sys.net.scale', 'sys.ddia.tradeoffs',
  'sys.ddia.requirements', 'sys.replication', 'sys.ddia.sharding', 'sys.cachequeue',
  'sys.xu.estimation', 'sys.xu.ratelimit', 'sys.xu.hashing', 'sys.xu.kv', 'sys.xu.idurl',
  'sys.xu.notify', 'sys.xu.feed', 'sys.xu.chat', 'sys.xu.autocomplete',
];

export const SYSTEMS_BLOCK_D = ['sys.os.threads', 'sys.os.locks', 'sys.os.cv'];

export const SYSTEMS_BLOCK_F = [
  'sys.ddia.models', 'sys.ddia.storage', 'sys.ddia.encoding', 'sys.ddia.evolution',
  'sys.ddia.multileader', 'sys.ddia.routing', 'sys.ddia.tx', 'sys.ddia.serial', 'sys.ddia.faults', 'sys.ddia.time', 'sys.ddia.linear',
  'sys.ddia.consensus', 'sys.ddia.stream',
];

// Explicit ordered list of all non-cpp main-track core lesson IDs (A2..F).
// C++ (Block A1) preserves its exact legacy+supplement interleaved order.
const MAIN_NON_CPP_BLOCKS = [
  {
    id: 'A2', label: 'Data Structures', labelAr: 'هياكل البيانات',
    ids: [
      'ds.analysis', 'ds.analysis.arrays-hashing', 'ds.linear', 'ds.linear.stack', 'ds.linear.queue',
      'ds.linear.lists-practice', 'ds.linear.lru', 'ds.linear.monotonic-stack', 'ds.recursion',
      'ds.trees', 'ds.trees.traversal', 'ds.trees.bst', 'ds.trees.practice', 'ds.trees.practice2',
      'ds.trees.tries', 'ds.hashheap', 'ds.hash.practice', 'ds.heap', 'ds.heap.practice',
      'ds.heap.twoheaps', 'ds.sorting.merge', 'ds.sorting.quickselect', 'ds.practice.two-pointers',
      'ds.practice.sliding-window', 'ds.practice.binary-search', 'ds.disjoint', 'ds.disjoint.practice',
      'ds.graphs', 'ds.graphs.traversal',
    ],
  },
  {
    id: 'A3', label: 'Algorithm Patterns', labelAr: 'أنماط الخوارزميات',
    ids: [
      'alg.complexity', 'alg.sorting', 'alg.search', 'alg.backtrack', 'alg.backtrack.permutations',
      'alg.backtrack.partition', 'alg.greedy', 'alg.greedy.intervals', 'alg.greedy.neetcode',
      'alg.dp', 'alg.dp.coins', 'alg.dp.lis', 'alg.dp.knapsack', 'alg.dp.strings', 'alg.dp.grid',
      'alg.dp.1d-patterns', 'alg.dp.2d-patterns', 'alg.prefix', 'alg.bits', 'alg.two-pointers',
      'alg.binary', 'alg.graph', 'alg.graph.bfs', 'alg.graph.dfs', 'alg.graph.neetcode',
      'alg.graph.dijkstra', 'alg.graph.advanced', 'alg.graph.trees', 'alg.graph.directed', 'alg.mock',
    ],
  },
  { id: 'B', label: 'Systems: Interview-Critical', labelAr: 'الأنظمة: الأساسي للمقابلات', ids: SYSTEMS_BLOCK_B },
  {
    id: 'C1', label: 'Engineering Essentials', labelAr: 'أساسيات الهندسة',
    ids: [
      'eng.git.rebase', 'eng.tests.integration', 'eng.http.rest', 'eng.http.auth',
      'eng.debug', 'eng.cli', 'eng.docker', 'eng.docker.compose', 'eng.ci',
    ],
  },
  {
    id: 'C2', label: 'OOP & Clean Design', labelAr: 'التصميم الموجه للكائنات',
    ids: [
      'design.domain', 'design.strategy', 'design.observer', 'design.decorator', 'design.creation',
      'design.adapters', 'design.state', 'design.solid.srp', 'design.solid.lsp',
    ],
  },
  {
    id: 'D', label: 'OS Concurrency & LLD', labelAr: 'التزامن وتصميم الأنظمة (LLD)',
    ids: [
      ...SYSTEMS_BLOCK_D,
      'lld.framework', 'lld.ratelimiter', 'lld.cache', 'lld.pubsub', 'lld.parking',
      'lld.booking', 'lld.scheduler', 'lld.conc.mutex', 'lld.conc.queue', 'lld.conc.pool',
      'lld.conc.rwlock', 'lld.conc.deadlock', 'lld.conc.async', 'lld.conc.sharded', 'lld.gate',
    ],
  },
  {
    id: 'E', label: 'Production Distributed Service', labelAr: 'مشروع الإنتاج الموزّع',
    ids: [
      'prod.spec', 'prod.schema', 'prod.concurrency', 'prod.idempotency', 'prod.outbox',
      'prod.workers', 'prod.cache', 'prod.ratelimit', 'prod.resilience', 'prod.security',
      'prod.metrics', 'prod.tracing', 'prod.loadtest', 'prod.deploy', 'prod.ai.arch',
      'prod.ai.guardrails', 'prod.ai.evals',
    ],
  },
  { id: 'F', label: 'Systems: DDIA Deep Reading', labelAr: 'الأنظمة: قراءة DDIA العميقة', ids: SYSTEMS_BLOCK_F },
];

const CPP_CORE_V2_IDS = new Set([
  'cpp.files', 'cpp.multifile', 'cpp.ownership', 'cpp.stl', 'cpp.move',
  'cpp.smartptr', 'cpp.lambdas', 'cpp.algorithms', 'cpp.cmake', 'cpp.debug',
]);

const SPRINT_CORE_IDS = new Set([
  ...CPP_CORE_V2_IDS,
  ...MAIN_NON_CPP_BLOCKS.flatMap(b => b.ids),
  ...CAREER_SCHEDULE.map(c => c.id),
]);

const BUFFER_MATRIX_PROBLEMS = [
  ['lc', 'rotate-image', 'Rotate Image', 'In-place 90-degree matrix rotation (transpose + reverse).'],
  ['lc', 'spiral-matrix', 'Spiral Matrix', 'Shrinking 4-boundary matrix traversal.'],
  ['lc', 'set-matrix-zeroes', 'Set Matrix Zeroes', 'O(1)-space in-place matrix marker flags.'],
];

const BUFFER_EVERY = 12;

export const numberFor = id => 1000 + [...id].reduce((h, c) => (Math.imul(h, 31) + c.charCodeAt(0)) >>> 0, 0);

/** Main + buffer + career days (everything counted in core/active study). */
export const allCoreDays = plan => [...(plan?.days || []), ...(plan?.careerDays || [])];
/** Core lessons only (main + career, excluding buffer days). */
export const lessonDays = plan => [...(plan?.days || []).filter(d => !d.isBuffer), ...(plan?.careerDays || [])];
/** Every day in the plan (main + buffer + career + optional) for ID/day-number lookup. */
export const allPlanDays = plan => [...(plan?.days || []), ...(plan?.careerDays || []), ...(plan?.optionalDays || [])];

function makeBufferDay(bufIndex, windowDays, endedStageObjs, matrixProblem, usedNums) {
  const numStr = String(bufIndex).padStart(2, '0');
  const id = `buffer.${numStr}`;
  let dayNum = numberFor(id);
  while (usedNums.has(dayNum)) dayNum++;
  usedNums.add(dayNum);

  const last = windowDays.at(-1);
  const first = windowDays[0];
  const endedIds = endedStageObjs.map(s => s.id);
  const endedTitles = endedStageObjs.map(s => s.title);
  const gateChecklist = endedStageObjs.flatMap(s => s.gate || []);
  const windowLabel = `${first.title} → ${last.title}`;

  return {
    day: dayNum,
    id,
    stageId: last.stageId,
    blockId: last.blockId,
    sourceVersion: 2,
    kind: 'buffer',
    isBuffer: true,
    bufferIndex: bufIndex,
    title: endedTitles.length
      ? `Buffer & Review #${bufIndex} · ${endedTitles.join(' & ')} Gate`
      : `Buffer & Review #${bufIndex}`,
    titleAr: endedTitles.length
      ? `يوم مراجعة وتعويض #${bufIndex} · بوابة ${endedTitles.join(' و')}`
      : `يوم مراجعة وتعويض #${bufIndex}`,
    focus: [
      `Finish anything overdue from the last ${windowDays.length} sessions (${windowLabel}).`,
      'Redo failed problems from your mistake log (or check off if none).',
      'Clear due FSRS review cards.',
      '20-minute closed-book check on the last 12 sessions.',
    ],
    focusAr: [
      `خلّص أي متأخرات من آخر ${windowDays.length} جلسة (${windowLabel}).`,
      'أعد حل المسائل اللي وقعت فيها من سجل الأخطاء (أو علّمها تم لو مفيش).',
      'صفّي مراجعات FSRS المستحقة النهارده.',
      'اختبار 20 دقيقة بكتاب مقفول على آخر 12 جلسة.',
    ],
    problems: matrixProblem ? [matrixProblem] : [],
    recall: [
      `20-minute closed-book check: summarize the core invariants, edge cases, and failure modes from your last ${windowDays.length} sessions without looking at notes.`,
    ],
    recallAr: [
      `اختبار 20 دقيقة بكتاب مقفول: لخّص أهم القواعد والـ edge cases ونقاط الفشل من آخر ${windowDays.length} جلسة من ذاكرتك بدون الرجوع للملاحظات.`,
    ],
    endedStages: endedIds,
    checklist: gateChecklist,
  };
}

// The v1 PDF and its numeric day IDs are immutable: existing notes and ink keep their anchors.
// v2 lessons are projected onto the same study interface, never into the archived PDF.
export function buildPlan(archive, curriculum = CURRICULUM) {
  const rawMain = [], careerRaw = [], optionalDays = [];
  const useSprint = curriculum === CURRICULUM;

  curriculum.stages.forEach((stage, index) => {
    if (index === 0) {
      archive.days.forEach(raw => {
        const d = auditLegacy(raw, stage.id);
        if (useSprint && !SPRINT_CORE_LEGACY.has(d.day)) optionalDays.push({ ...d, optional: true });
        else rawMain.push(d);
      });
    }
    stage.lessons.forEach(lesson => {
      const isOpt = Boolean(lesson.optional) || (useSprint && !SPRINT_CORE_IDS.has(lesson.id));
      const day = {
        day: numberFor(lesson.id), id: lesson.id, stageId: stage.id, sourceVersion: curriculum.version,
        title: lesson.title, kind: 'lesson', lesson, problems: lesson.problems || [],
        ...(lesson.optionalProblems?.length ? { optionalProblems: lesson.optionalProblems } : {}),
        extra: lesson.apply, recall: [lesson.recall],
        ...(isOpt ? { optional: true } : {}),
      };
      if (isOpt) optionalDays.push(day);
      else if (useSprint && CAREER_MAP.has(lesson.id)) careerRaw.push(day);
      else rawMain.push(day);
    });
  });

  // Preserve exact C++ legacy + modern-supplement order (Block A1).
  const cppSupplements = rawMain.filter(d => d.kind === 'lesson' && d.stageId === curriculum.stages[0].id);
  const cppLegacy = rawMain.filter(d => d.sourceVersion === 1);
  const cppOrdered = [...cppLegacy];
  // Move Modern C++ 1 (auto, range-for & constexpr; day 43) before STL chapters (day 36).
  const modIdx = cppOrdered.findIndex(d => d.sourceVersion === 1 && d.day === 43);
  const stlIdx = cppOrdered.findIndex(d => d.sourceVersion === 1 && d.day === 36);
  if (modIdx > -1 && stlIdx > -1 && modIdx > stlIdx) {
    const [modDay] = cppOrdered.splice(modIdx, 1);
    cppOrdered.splice(stlIdx, 0, modDay);
  }
  const after = {
    'cpp.stl': 4, 'cpp.files': 10, 'cpp.ownership': 25, 'cpp.multifile': 40,
    'cpp.move': 44, 'cpp.lambdas': 44, 'cpp.smartptr': 45, 'cpp.algorithms': 45, 'cpp.cmake': 45, 'cpp.debug': 45,
  };
  for (const lesson of cppSupplements) {
    const anchor = cppOrdered.findIndex(d => d.sourceVersion === 1 && d.day >= (after[lesson.id] || 40));
    let at = anchor < 0 ? cppOrdered.filter(d => d.sourceVersion === 1).length : anchor;
    while (cppSupplements.includes(cppOrdered[at])) at++;
    cppOrdered.splice(at, 0, lesson);
  }

  let ordered;
  let careerDays = [];
  let mainCount = 0;
  let bufferCount = 0;
  let blocksMeta = [];

  if (!useSprint) {
    const rest = rawMain.filter(d => d.stageId !== curriculum.stages[0].id);
    ordered = [...cppOrdered, ...rest];
    mainCount = ordered.length;
    ordered.forEach((d, i) => { d.sequence = i + 1; d.week = Math.floor(i / 5) + 1; });
  } else {
    const byId = new Map(rawMain.map(d => [d.id, d]));
    const stageById = new Map(curriculum.stages.map(s => [s.id, s]));

    // Build explicit ordered list of 181 main sessions across blocks A1..F.
    const mainOrdered = [];
    cppOrdered.forEach(d => { d.blockId = 'A1'; mainOrdered.push(d); });
    blocksMeta.push({ id: 'A1', label: 'C++ & STL', labelAr: 'C++ وSTL', ids: cppOrdered.map(d => d.id) });

    for (const blk of MAIN_NON_CPP_BLOCKS) {
      blocksMeta.push({ id: blk.id, label: blk.label, labelAr: blk.labelAr, ids: [...blk.ids] });
      for (const id of blk.ids) {
        const d = byId.get(id);
        if (!d) throw new Error(`Missing core session in MAIN_ORDER: ${id}`);
        d.blockId = blk.id;
        mainOrdered.push(d);
      }
    }

    // Attach the systems mastery gate checklist onto the last Block F session (no new study day).
    const lastBlockF = byId.get(SYSTEMS_BLOCK_F.at(-1));
    const sysStage = stageById.get('systems');
    if (lastBlockF && sysStage?.gate?.length) {
      lastBlockF.checklist = [...sysStage.gate];
      lastBlockF.checklistStageId = 'systems';
    }

    // Build parallel career track (19 interview sessions on Saturdays).
    const careerById = new Map(careerRaw.map(d => [d.id, d]));
    const intStage = stageById.get('interview');
    careerDays = CAREER_SCHEDULE.map((entry, idx) => {
      const d = careerById.get(entry.id);
      if (!d) throw new Error(`Missing career session: ${entry.id}`);
      const out = { ...d, track: 'career', targetDate: entry.targetDate, careerIndex: idx + 1 };
      if (idx === CAREER_SCHEDULE.length - 1 && intStage?.gate?.length) {
        out.checklist = [...intStage.gate];
        out.checklistStageId = 'interview';
      }
      return out;
    });

    // Determine which main index finishes each stage (systems finishes at the end of Block F).
    const stageLastIdx = new Map();
    mainOrdered.forEach((d, idx) => { stageLastIdx.set(d.stageId, idx); });
    const dsEndIdx = stageLastIdx.get('ds') ?? -1;

    const usedNums = new Set([
      ...mainOrdered.map(d => d.day),
      ...careerDays.map(d => d.day),
      ...optionalDays.map(d => d.day),
    ]);

    // Interleave one buffer after every 12 main sessions (none after the last).
    ordered = [];
    let bufIndex = 0;
    let matrixIdx = 0;
    let prevBufEndIdx = -1;
    for (let i = 0; i < mainOrdered.length; i++) {
      ordered.push(mainOrdered[i]);
      const count = i + 1;
      if (count % BUFFER_EVERY === 0 && count < mainOrdered.length) {
        bufIndex++;
        const windowDays = mainOrdered.slice(i - BUFFER_EVERY + 1, i + 1);
        const endedObjs = [];
        for (const [stId, lastIdx] of stageLastIdx.entries()) {
          if (lastIdx > prevBufEndIdx && lastIdx <= i) {
            const st = stageById.get(stId);
            if (st) endedObjs.push(st);
          }
        }
        const matrixProb = i >= dsEndIdx && matrixIdx < BUFFER_MATRIX_PROBLEMS.length
          ? BUFFER_MATRIX_PROBLEMS[matrixIdx++]
          : null;
        ordered.push(makeBufferDay(bufIndex, windowDays, endedObjs, matrixProb, usedNums));
        prevBufEndIdx = i;
      }
    }

    mainCount = mainOrdered.length;
    bufferCount = bufIndex;
    ordered.forEach((d, i) => { d.sequence = i + 1; d.week = Math.floor(i / 6) + 1; });
  }

  return {
    ...archive,
    version: curriculum.version,
    days: ordered,
    careerDays,
    optionalDays,
    mainCount,
    bufferCount,
    blocks: blocksMeta,
    curriculum,
  };
}

const CORE = {
  1: ['4A', '617A'], 2: ['subtract-the-product-and-sum-of-digits-of-an-integer'],
  3: ['fizz-buzz', 'number-of-steps-to-reduce-a-number-to-zero'], 4: ['282A', '231A'],
  5: ['rectangle-overlap', 'average-salary-excluding-the-minimum-and-maximum-salary'],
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
// v2 overrides for immutable v1 archive days: aligns stale recall questions & spaced reviews with active Core problems.
const LEGACY_RECALL_FIX = {
  1: {
    index: 1,
    ar: 'إزاي تحسب القسمة لفوق (زي 617A: ceil(x / 5)) بالأعداد الصحيحة فقط من غير double؟',
  },
  34: {
    index: 2,
    ar: 'Valid Parentheses والـ Stack: تتبّع حالات عدم تطابق الأقواس وstack فاضي قبل التسليم.',
  },
  39: {
    index: 1,
    ar: 'Group Anagrams: إيه الـ key اللي بيوحد كل مجموعة anagrams، والتعقيد الزمني كام؟',
  },
  45: {
    index: 2,
    ar: 'ليه نختار unordered_map هنا بدل map، وإيه المطلوب لتصميم composite key أو pair؟',
  },
};

// Day 5 (structs) must not use 2D arrays (taught on day 15): swap in a struct-friendly problem with 1D input.
const LEGACY_NEW_PROBLEMS = { 5: [['lc', 'rectangle-overlap', 'Rectangle Overlap', 'struct Rect + شرط التقاطع']] };
const LEGACY_DROP_PROBLEMS = { 5: ['richest-customer-wealth'] };
const LEGACY_NEW_OPTIONAL = { 15: [['lc', 'richest-customer-wealth', 'Richest Customer Wealth', '2D array']] };

const LEGACY_SPACED_FIX = {
  5: ['lc', 'subtract-the-product-and-sum-of-digits-of-an-integer', 'Subtract Product and Sum of Digits'],
  8: ['cf', '282A', 'Bit++'],
  9: ['lc', 'number-of-steps-to-reduce-a-number-to-zero', 'Steps to Reduce a Number to Zero'],
  10: ['lc', 'fibonacci-number', 'Fibonacci Number'],
  15: ['lc', 'design-parking-system', 'Design Parking System'],
  16: ['lc', 'running-sum-of-1d-array', 'Running Sum of 1d Array'],
  23: ['lc', 'valid-palindrome', 'Valid Palindrome'],
  24: ['lc', 'transpose-matrix', 'Transpose Matrix'],
  29: ['lc', 'move-zeroes', 'Move Zeroes'],
  32: ['lc', 'reverse-vowels-of-a-string', 'Reverse Vowels of a String'],
  36: ['lc', 'remove-duplicates-from-sorted-array', 'Remove Duplicates from Sorted Array'],
  37: ['lc', 'third-maximum-number', 'Third Maximum Number'],
  38: ['cf', '41A', 'Translation'],
  43: ['lc', 'reverse-vowels-of-a-string', 'Reverse Vowels of a String'],
};

// The archive was written with Arabic-Indic digits; the app shows Latin 0-9 everywhere.
const latinDigits = v => typeof v === 'string' ? v.replace(/[\u0660-\u0669]/g, c => String(c.charCodeAt(0) - 0x660))
  : Array.isArray(v) ? v.map(latinDigits)
  : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, latinDigits(x)])) : v;
function auditLegacy(raw, stageId) {
  const d = latinDigits(raw);
  const extraProblems = LEGACY_NEW_PROBLEMS[d.day] || [];
  const dropped = LEGACY_DROP_PROBLEMS[d.day] || [];
  const original = d.problems || d.redo || [];
  const ids = CORE[d.day] || original.slice(0, 2).map(p => p[1]);
  const core = [...original, ...extraProblems].filter(p => ids.includes(p[1]));
  const rf = LEGACY_RECALL_FIX[d.day];
  const recall = rf && Array.isArray(d.recall)
    ? d.recall.map((q, idx) => (idx === rf.index ? rf.ar : q))
    : d.recall;
  const spaced = LEGACY_SPACED_FIX[d.day] ?? d.spaced;
  return { ...d, id: `cpp-v1-${d.day}`, stageId, sourceVersion: 1,
    title: LEGACY_TITLES[d.day] || d.title,
    recall, spaced,
    problems: core, redo: undefined, optionalProblems: [...original.filter(p => !ids.includes(p[1]) && !dropped.includes(p[1])), ...(LEGACY_NEW_OPTIONAL[d.day] || [])], video: undefined, videoOptional: true,
    extra: d.extra || (!core.length && d.kind !== 'project' ? 'اكتب مثالًا صغيرًا يطبق موضوع الدرس، اختبر الحالات الحدية واشرح اختياراتك بدون مساعد.' : undefined),
    ...(d.day === 47 ? { checklist: ['ابنِ مشروع المكتبة من ملفات مستقلة مع اختبارات وحدود ملكية واضحة.', 'اشرح التعقيد والـ stack والـ heap وRAII، وصحح خطأ ذاكرة بالـ sanitizer.'] } : {}),
  };
}

export const stageFor = (plan, day) => plan.curriculum.stages.find(s => s.id === day?.stageId);
export function stageProgress(plan, state, isDone) {
  const coreLessons = lessonDays(plan);
  return plan.curriculum.stages.map(s => {
    const days = coreLessons.filter(d => d.stageId === s.id);
    const completed = days.filter(d => isDone(d, state.days?.[d.day], state.settings?.blocks)).length;
    const checks = state.assessments?.[s.id]?.checks || {};
    const passed = !!state.assessments?.[s.id]?.evidence?.trim() && s.gate.every((_, i) => checks[i]);
    return { ...s, days, completed, passed, percent: days.length ? Math.round(completed / days.length * 100) : 0 };
  });
}
