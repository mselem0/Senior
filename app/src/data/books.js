// Local PDF book registry & chapter-to-page resolver.
// Every range is 1-indexed PDF page numbers verified against each book's outline.

export const LOCAL_BOOKS = {
  lafore: {
    title: 'Lafore, Object-Oriented Programming in C++ 4e',
    path: '1-C++/2-ObjectOrientedProgramminginC4thEdition.pdf',
    pages: 1038,
  },
  'modern-cpp': {
    title: 'Modern C++ Tutorial (C++11/14/17/20)',
    path: '1-C++/Modern_CPP_Tutorial_C++11_14_17_20.pdf',
    pages: 111,
  },
  'ds-weiss': {
    title: 'Weiss, Data Structures and Algorithm Analysis in C++ 4e',
    path: '2-Data Structure/1-DataStructures.pdf',
    pages: 654,
  },
  cph: {
    title: "Competitive Programmer's Handbook",
    path: '3-Algorithms/Competitive_Programmers_Handbook_Antti_Laaksonen.pdf',
    pages: 296,
  },
  ctci: {
    title: 'Cracking the Coding Interview 6e',
    path: '3-Algorithms/Cracking_the_Coding_Interview_6th_Edition.pdf',
    pages: 708,
  },
  hfdp: {
    title: 'Head First Design Patterns',
    path: '4-Design Pattern/Head_First_Design_Patterns.pdf',
    pages: 681,
  },
  'clean-code': {
    title: 'Clean Code',
    path: 'Extra/Clean.Code.A.Handbook.of.Agile.Software.Craftsmanship.pdf',
    pages: 462,
  },
  'alex-xu': {
    title: 'Alex Xu, System Design Interview Vol. 1',
    path: 'Extra/System_Design_Interview_Alex_Xu.pdf',
    pages: 269,
  },
  'ostep-26': { title: 'OSTEP Ch. 26: Concurrency Intro', path: 'Extra/OSTEP/threads-intro.pdf', pages: 16, optional: true },
  'ostep-27': { title: 'OSTEP Ch. 27: Thread API', path: 'Extra/OSTEP/threads-api.pdf', pages: 12, optional: true },
  'ostep-28': { title: 'OSTEP Ch. 28: Locks', path: 'Extra/OSTEP/threads-locks.pdf', pages: 22, optional: true },
  'ostep-29': { title: 'OSTEP Ch. 29: Lock-based Data Structures', path: 'Extra/OSTEP/threads-locks-usage.pdf', pages: 16, optional: true },
  'ostep-30': { title: 'OSTEP Ch. 30: Condition Variables', path: 'Extra/OSTEP/threads-cv.pdf', pages: 19, optional: true },
  'ostep-31': { title: 'OSTEP Ch. 31: Semaphores', path: 'Extra/OSTEP/threads-sema.pdf', pages: 20, optional: true },
  'ostep-32': { title: 'OSTEP Ch. 32: Common Concurrency Problems', path: 'Extra/OSTEP/threads-bugs.pdf', pages: 16, optional: true },
  'ostep-33': { title: 'OSTEP Ch. 33: Event-based Concurrency', path: 'Extra/OSTEP/threads-events.pdf', pages: 12, optional: true },
  ddia: {
    title: 'Designing Data-Intensive Applications',
    path: 'Extra/DDIA.pdf',
    pages: 491,
    optional: true,
  },
  'ai-engineering': {
    title: 'Chip Huyen, AI Engineering',
    path: 'Extra/AI_Engineering.pdf',
    pages: 991,
    optional: true,
  },
};

// Ranges are arrays of [startPage, endPage] pairs (1-indexed, inclusive).
// Keys are chapter / section numbers exactly as cited in lesson titles. A section runs from its own
// heading page to the page before the next section heading (verified with tools/book-sections.py).
// Composite citations ("3.3-3.5", "4.1-4.2 & 4.6", "2-4, 12") are composed from these atomic keys.
export const CHAPTER_PAGES = {
  lafore: {
    '12-14': [[593, 750]],
    '15': [[751, 826]],
    default: [[751, 826]],
  },
  'modern-cpp': {
    '2': [[15, 43]],
    '3': [[44, 58]],
    '4': [[58, 68]],
    '5': [[68, 74]],
    default: [[15, 43]],
  },
  'ds-weiss': {
    '1.3': [[27, 30]],
    '2': [[70, 89]],
    '2.1': [[70, 72]],
    '2.2': [[73, 73]],
    '2.3': [[73, 75]],
    '2.4': [[76, 89]],
    '2.4.4': [[85, 88]],
    '2.4.5': [[89, 89]],
    '3': [[96, 135]],
    '3.1': [[96, 96]],
    '3.2': [[97, 98]],
    '3.3': [[99, 104]],
    '3.4': [[105, 109]],
    '3.5': [[110, 121]],
    '3.6': [[122, 131]],
    '3.7': [[132, 135]],
    '4': [[140, 200]],
    '4.1': [[140, 144]],
    '4.2': [[145, 150]],
    '4.3': [[151, 162]],
    '4.3.1': [[153, 153]],
    '4.3.4': [[158, 159]],
    '4.3.6': [[160, 162]],
    '4.4': [[163, 176]],
    '4.5': [[177, 184]],
    '4.6': [[185, 186]],
    '4.7': [[187, 191]],
    '4.8': [[192, 200]],
    '5': [[212, 255]],
    '5.1': [[212, 212]],
    '5.4': [[220, 226]],
    '5.5': [[227, 228]],
    '5.8': [[249, 251]],
    '6': [[264, 301]],
    '6.1': [[264, 264]],
    '6.3': [[266, 275]],
    '6.3.4': [[271, 275]],
    '6.5': [[279, 279]],
    '7': [[310, 359]],
    '7.1': [[310, 310]],
    '7.3': [[314, 314]],
    '7.4': [[315, 318]],
    '7.6': [[323, 327]],
    '7.7': [[328, 341]],
    '7.7.6': [[340, 341]],
    '7.8': [[342, 343]],
    '7.11': [[350, 354]],
    '8': [[370, 393]],
    '8.1': [[370, 370]],
    '8.4': [[376, 378]],
    '8.5': [[379, 379]],
    '8.6': [[380, 390]],
  },
  cph: {
    '2': [[27, 34]],
    '3': [[35, 44]],
    '4': [[45, 56]],
    '5': [[57, 66]],
    '5.1': [[57, 58]],
    '5.2': [[59, 59]],
    '5.3': [[60, 60]],
    '5.4': [[61, 63]],
    '5.5': [[64, 66]],
    '6': [[67, 74]],
    '6.1': [[67, 67]],
    '6.2': [[68, 69]],
    '6.3': [[70, 71]],
    '7': [[75, 86]],
    '7.1': [[75, 79]],
    '7.2': [[80, 80]],
    '7.3': [[81, 82]],
    '7.4': [[82, 83]],
    '7.5': [[84, 85]],
    '7.6': [[85, 86]],
    '8': [[87, 92]],
    '8.1': [[87, 88]],
    '8.3': [[91, 92]],
    '9': [[93, 104]],
    '9.1': [[93, 95]],
    '9.2': [[96, 98]],
    '9.3': [[99, 102]],
    '9.4': [[103, 104]],
    '10': [[105, 118]],
    '11': [[119, 126]],
    '12': [[127, 132]],
    '13': [[133, 142]],
    '13.1': [[133, 136]],
    '13.2': [[136, 139]],
    '13.3': [[139, 142]],
    '14': [[143, 150]],
    '15': [[151, 158]],
    '16': [[159, 166]],
    '21': [[207, 216]],
    '22': [[217, 226]],
    '24': [[235, 244]],
  },
  hfdp: {
    '1': [[39, 74]],
    '2': [[75, 116]],
    '3': [[117, 146]],
    '4': [[147, 206]],
    '5': [[207, 228]],
    '6': [[229, 272]],
    '7': [[273, 312]],
    '8': [[313, 352]],
    '9': [[353, 422]],
    '10': [[423, 466]],
    '11': [[467, 536]],
    '12': [[537, 614]],
    '13': [[615, 648]],
  },
  'clean-code': {
    '1': [[32, 47]],
    '2': [[48, 61]],
    '3': [[62, 83]],
    '4': [[84, 105]],
    '5': [[106, 123]],
    '6': [[124, 133]],
    '7': [[134, 143]],
    '8': [[144, 151]],
    '9': [[152, 165]],
    '10': [[166, 183]],
    '11': [[184, 201]],
    '12': [[202, 207]],
  },
  'alex-xu': {
    '1': [[5, 33]],
    '2': [[34, 41]],
    '3': [[42, 50]],
    '4': [[51, 70]],
    '5': [[71, 86]],
    '6': [[87, 109]],
    '7': [[110, 118]],
    '8': [[119, 131]],
    '9': [[132, 150]],
    '10': [[151, 165]],
    '11': [[166, 177]],
    '12': [[178, 199]],
    '13': [[200, 219]],
    '14': [[220, 243]],
    '15': [[244, 263]],
    '16': [[264, 269]],
  },
  'ai-engineering': {
    '10': [[852, 929]],
    default: [[852, 929]],
  },
};

export const expandRanges = ranges =>
  (ranges || []).flatMap(([a, b]) => Array.from({ length: b - a + 1 }, (_, i) => a + i));

export const formatRanges = ranges => {
  if (!ranges?.length) return '';
  return ranges.map(([a, b]) => (a === b ? `${a}` : `${a}–${b}`)).join(', ');
};

const normDash = s => String(s || '').replace(/[–—−]/g, '-').trim();

export const ytId = url =>
  (url || '').match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/))([\w-]{11})/)?.[1] || null;

export const isLeetCodeUrl = url => {
  try {
    const h = new URL(url).hostname.toLowerCase();
    return h === 'leetcode.com' || h.endsWith('.leetcode.com');
  } catch {
    return false;
  }
};

export const externalBadge = url => {
  try {
    const h = new URL(url).hostname.toLowerCase();
    if (h === 'leetcode.com' || h.endsWith('.leetcode.com')) return 'LeetCode';
    if (h === 'neetcode.io' || h.endsWith('.neetcode.io')) return 'NeetCode';
    if (h === 'coderpad.io' || h.endsWith('.coderpad.io')) return 'External';
    if (h === 'metacareers.com' || h.endsWith('.metacareers.com')) return 'External';
    return null;
  } catch {
    return null;
  }
};

// ---------------------------------------------------------------------------------------------
// DDIA: Extra/DDIA.pdf is the FIRST edition (O'Reilly 2017, 11 chapters present, 491 pages).
// Lessons cite 2nd-edition chapter numbers, so map by number (2e -> 1e) and refine by topic.
// 2e: 1 Trade-offs, 2 Nonfunctional reqs, 3 Data models, 4 Storage, 5 Encoding, 6 Replication,
//     7 Sharding, 8 Transactions, 9 Trouble w/ distributed systems, 10 Consistency & consensus,
//     11 Batch, 12 Stream.   1e: same order minus "Trade-offs" (merged with ch1).
const DDIA_1E = {
  1: [23, 46], 2: [47, 88], 3: [89, 128], 4: [129, 166], 5: [167, 212], 6: [213, 234],
  7: [235, 286], 8: [287, 332], 9: [333, 398], 10: [399, 446], 11: [447, 491],
};
const DDIA_2E_TO_1E = { 1: 1, 2: 1, 3: 2, 4: 3, 5: 4, 6: 5, 7: 6, 8: 7, 9: 8, 10: 9, 11: 10, 12: 11 };
// Topic -> 1e chapter (used when a title has no chapter number).
const DDIA_TOPICS = [
  [/trade-?offs|nonfunctional|performance numbers|reliab|scalab|maintainab/, 1],
  [/data models?|query languages/, 2],
  [/storage and retrieval|lsm|b-tree/, 3],
  [/encoding|evolvab|rolling upgrade|dataflow/, 4],
  [/replicat/, 5],
  [/shard|partition|rebalanc/, 6],
  [/transaction|isolation|lost update|write skew|serializab/, 7],
  [/trouble with distributed|unreliable|clocks/, 8],
  [/consistency and consensus|linearizab|consensus/, 9],
  [/batch|mapreduce/, 10],
  [/stream/, 11],
];
// Sub-chapter refinements by 1e chapter (first heading page of each subsection).
const DDIA_SUB = {
  1: [[/performance/, [30, 37]]],
  5: [
    [/leaderless/, [193, 212]],
    [/multi-?leader/, [183, 212]],
    [/single-?leader|lag/, [167, 182]],
  ],
  6: [
    [/rebalanc/, [223, 226]],
    [/routing|secondary index/, [219, 234]],
    [/partitioning keys|key-value/, [213, 218]],
  ],
  7: [
    [/slippery|concept of a transaction/, [235, 245]],
    [/weak isolation|lost update|write skew/, [246, 263]],
    [/serializab/, [264, 286]],
  ],
  8: [
    [/knowledge|truth/, [313, 332]],
    [/faults|networks|clocks/, [287, 312]],
  ],
  9: [
    [/linearizab|logical clock|ordering/, [333, 364]],
    [/consensus/, [365, 398]],
  ],
  11: [
    [/databases and streams/, [458, 469]],
  ],
};

function ddiaRefine(ch, t) {
  const subs = (DDIA_SUB[ch] || []).filter(([re]) => re.test(t)).map(x => x[1]);
  return subs.length ? subs : [DDIA_1E[ch]];
}

function matchDdiaRanges(title) {
  const t = normDash(title).toLowerCase();
  const out = [];
  const chap = /\bchapters?\s+(\d+)(?:\s*-\s*(\d+))?/.exec(t);
  if (chap) {
    const a = Number(chap[1]), b = Number(chap[2] || chap[1]);
    const chs = [...new Set(Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => DDIA_2E_TO_1E[a + i]).filter(Boolean))];
    if (chs.length === 1) {
      out.push(...ddiaRefine(chs[0], t));
    } else for (const c of chs) out.push(DDIA_1E[c]);
  } else {
    const hit = DDIA_TOPICS.find(([re]) => re.test(t));
    if (hit) {
      out.push(...ddiaRefine(hit[1], t));
    }
  }
  if (!out.length) return [[23, 491]]; // generic "DDIA (optional)": whole book body, never null
  return mergeRanges(out);
}

function mergeRanges(ranges) {
  const sorted = ranges.map(([a, b]) => [a, b]).sort((x, y) => x[0] - y[0]);
  const merged = [];
  for (const r of sorted) {
    const last = merged[merged.length - 1];
    if (last && r[0] <= last[1] + 1) last[1] = Math.max(last[1], r[1]);
    else merged.push(r);
  }
  return merged;
}

const wholeBook = bookId => [[1, LOCAL_BOOKS[bookId]?.pages || 1]];

// Look up an atomic chapter/section key; "2.4.1" falls back to "2.4" then "2".
function lookupSection(table, num) {
  let k = num;
  while (k) {
    if (table[k]) return table[k];
    const i = k.lastIndexOf('.');
    k = i > 0 ? k.slice(0, i) : '';
  }
  return null;
}

function parseSpec(title) {
  const t = normDash(title);
  const m = /(?:\bchapters?\s+|\bclean code\s+)(?=\d)/i.exec(t);
  if (!m) return [];
  let rest = t.slice(m.index + m[0].length).replace(/\([^)]*\)/g, ' ');
  rest = rest.split(':')[0];
  const tok = /\s*(\d+(?:\.\d+)*)(?:\s*-\s*(\d+(?:\.\d+)*))?/y;
  const sep = /\s*(?:,|&|\band\b)\s*/y;
  const out = [];
  let pos = 0;
  for (;;) {
    tok.lastIndex = pos;
    const x = tok.exec(rest);
    if (!x) break;
    out.push([x[1], x[2] || null]);
    pos = tok.lastIndex;
    sep.lastIndex = pos;
    if (!sep.exec(rest)) break;
    pos = sep.lastIndex;
  }
  return out;
}

const LEGACY_BOOKS = new Set(['lafore', 'modern-cpp']);

function matchRanges(bookId, title) {
  if (bookId === 'ddia') return matchDdiaRanges(title);
  const table = CHAPTER_PAGES[bookId];
  if (!table) return LOCAL_BOOKS[bookId] ? wholeBook(bookId) : null;
  const t = normDash(title);
  if (LEGACY_BOOKS.has(bookId)) {
    const keys = Object.keys(table).filter(k => k !== 'default').sort((a, b) => b.length - a.length);
    for (const k of keys) {
      const escaped = k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const re = new RegExp(`(?:chapter[s]?\\s+|lafore\\s+)?(?<![\\d.])${escaped}(?![\\d.])`, 'i');
      if (re.test(t)) return table[k];
    }
    return table.default || wholeBook(bookId);
  }
  const ranges = [];
  for (const [a, b] of parseSpec(t)) {
    const ra = lookupSection(table, a);
    const rb = b ? lookupSection(table, b) : ra;
    if (!ra || !rb) continue;
    const start = ra[0][0], end = rb[rb.length - 1][1];
    if (end >= start) ranges.push([start, end]);
  }
  if (ranges.length) return mergeRanges(ranges);
  return table.default || wholeBook(bookId);
}

function matchOstepChapters(title) {
  const t = normDash(title);
  const found = new Set();
  for (const m of t.matchAll(/(\d{2})\s*-\s*(\d{2})/g)) {
    const a = Number(m[1]), b = Number(m[2]);
    if (a >= 26 && b <= 33 && a <= b) {
      for (let c = a; c <= b; c++) found.add(c);
    }
  }
  for (const m of t.matchAll(/\b(26|27|28|29|30|31|32|33)\b/g)) {
    found.add(Number(m[1]));
  }
  return [...found].sort((a, b) => a - b);
}

/**
 * Resolve any curriculum resource object into an in-app viewing mode.
 * `availableBooks` is an optional Set<string> of repo-relative PDF paths returned by /api/books.
 */
export function resolveLocalResource(resource, availableBooks = null) {
  if (!resource) return null;
  const title = resource.title || '';
  const url = resource.url || '';
  const hasFile = path => (!availableBooks ? true : availableBooks.has(path));

  // 1. Explicit bookId/pages annotation (if provided on a resource).
  if (resource.bookId && LOCAL_BOOKS[resource.bookId]) {
    const book = LOCAL_BOOKS[resource.bookId];
    if (hasFile(book.path)) {
      const ranges = resource.pages || matchRanges(resource.bookId, title) || wholeBook(resource.bookId);
      return {
        mode: 'pdf',
        bookId: resource.bookId,
        bookTitle: book.title,
        pdf: book.path,
        ranges,
        pages: ranges ? expandRanges(ranges) : null,
        title,
        url,
        why: resource.why,
        minutes: resource.minutes,
      };
    }
  }

  // 2. YouTube video → inline player.
  const v = ytId(url);
  if (v) {
    return { mode: 'video', videoId: v, url, title, why: resource.why, minutes: resource.minutes };
  }

  // 3. LeetCode / NeetCode / interactive JS-only apps → external browser link.
  const extBadge = externalBadge(url);
  if (extBadge) {
    return { mode: 'external', url, title, why: resource.why, minutes: resource.minutes, badge: extBadge };
  }

  // 4. Local PDF detection by URL/host & title.
  let host = '';
  try { host = new URL(url).hostname.toLowerCase(); } catch { host = ''; }

  const makePdf = (bookId, rangesOverride = undefined) => {
    const book = LOCAL_BOOKS[bookId];
    if (!book || !hasFile(book.path)) return null;
    const ranges = (rangesOverride === undefined ? matchRanges(bookId, title) : rangesOverride) || wholeBook(bookId);
    return {
      mode: 'pdf',
      bookId,
      bookTitle: book.title,
      pdf: book.path,
      ranges,
      pages: ranges ? expandRanges(ranges) : null,
      title,
      url,
      why: resource.why,
      minutes: resource.minutes,
    };
  };

  if (host.includes('cses.fi') && /cph/i.test(title)) {
    const hit = makePdf('cph');
    if (hit) return hit;
  }

  if (host.includes('bytebytego.com') && /alex xu|system design interview/i.test(title)) {
    const hit = makePdf('alex-xu');
    if (hit) return hit;
  }

  if (host.includes('pearson.com')) {
    if (/weiss/i.test(title)) {
      const hit = makePdf('ds-weiss');
      if (hit) return hit;
    }
    if (/clean code/i.test(title)) {
      const hit = makePdf('clean-code');
      if (hit) return hit;
    }
  }

  if (host.includes('oreilly.com')) {
    if (/head first/i.test(title)) {
      const hit = makePdf('hfdp');
      if (hit) return hit;
    }
    if (/ai engineering|chip huyen/i.test(title)) {
      const hit = makePdf('ai-engineering');
      if (hit) return hit;
      return { mode: 'brief', bookId: 'ai-engineering', title, url, why: resource.why, minutes: resource.minutes };
    }
  }

  if (host.includes('informit.com') && /lafore/i.test(title)) {
    const hit = makePdf('lafore');
    if (hit) return hit;
  }

  if (host.includes('pages.cs.wisc.edu') && /ostep/i.test(title)) {
    const chs = matchOstepChapters(title);
    if (chs.length) {
      const primary = `ostep-${chs[0]}`;
      const hit = makePdf(primary, wholeBook(primary));
      if (hit) {
        return {
          ...hit,
          ostepChapters: chs
            .map(c => ({ ch: c, bookId: `ostep-${c}`, pdf: LOCAL_BOOKS[`ostep-${c}`]?.path, ranges: wholeBook(`ostep-${c}`) }))
            .filter(x => x.pdf && hasFile(x.pdf)),
        };
      }
    }
  }

  if (host.includes('dataintensive.net') || /\bddia\b/i.test(title)) {
    const hit = makePdf('ddia', matchDdiaRanges(title));
    if (hit) return hit;
    return { mode: 'brief', bookId: 'ddia', title, url, why: resource.why, minutes: resource.minutes };
  }

  // 5. Everything else → built-in ArticleReader with offline cache.
  if (url && /^https?:\/\//i.test(url)) {
    return { mode: 'article', url, title, why: resource.why, minutes: resource.minutes };
  }

  return { mode: 'external', url, title, why: resource.why, minutes: resource.minutes };
}
