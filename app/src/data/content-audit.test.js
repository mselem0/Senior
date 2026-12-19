// Structural invariants for the study plan and curriculum content.
// Regenerate fixture: python3 tools/book-pages.py
import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import {
  loadAudit, loadBookPages, isBuffer, isLegacy, resourcesOf, arOf, isPracticeDay,
  tuples, pkey, allStrings, resolveLocalResource,
} from './content-audit-lib.js';

const { plan, entries, dateOf, AR_CURRICULUM } = loadAudit();
const pages = loadBookPages();
const main = plan.days, career = plan.careerDays, optional = plan.optionalDays;
const mainSched = entries.filter(e => e.track === 'main');
const report = (title, list) => list.length ? `${title} (${list.length}):\n  ${list.slice(0, 400).join('\n  ')}` : '';
const none = (title, list) => expect(list, report(title, list)).toEqual([]);

describe('content audit', () => {
  it('a. no duplicate lesson ids or day numbers across main+career+optional', () => {
    const all = [...main, ...career, ...optional];
    const seen = new Map(), dups = [];
    for (const d of all) { if (seen.has(d.id)) dups.push(`id ${d.id}`); seen.set(d.id, 1); }
    const nums = new Map();
    for (const d of all) { if (nums.has(d.day)) dups.push(`day# ${d.day} (${nums.get(d.day)} / ${d.id})`); nums.set(d.day, d.id); }
    none('duplicate ids', dups);
  });

  it('b. every prerequisite is scheduled strictly earlier (main and career)', () => {
    const bad = [], optIds = new Set(optional.map(d => d.id));
    for (const e of entries) {
      for (const p of e.d.lesson?.prerequisites || []) {
        const pd = dateOf.get(p);
        if (!pd) bad.push(`${e.d.id} (${e.date}) -> prerequisite ${p} ${optIds.has(p) ? 'is an OPTIONAL (unscheduled) lesson' : 'DOES NOT EXIST'}`);
        else if (pd >= e.date) bad.push(`${e.d.id} (${e.date}) -> ${p} is on ${pd}`);
      }
    }
    none('prerequisite order', bad);
  });

  it('c. every non-buffer main lesson has reading/video or is a practice day', () => {
    const bad = [];
    for (const d of main) {
      if (isBuffer(d)) continue;
      if (isLegacy(d)) { if (!(d.readPages?.length || d.read?.length || d.video)) bad.push(`${d.id} legacy day without reading`); continue; }
      const ok = resourcesOf(d).some(r => ['pdf', 'video', 'article'].includes(resolveLocalResource(r)?.mode));
      if (!ok && !isPracticeDay(d)) bad.push(`${d.id} "${d.title}" (resources: ${resourcesOf(d).length})`);
    }
    none('lessons without reading', bad);
  });

  it('d. every pdf resource resolves to page ranges inside the book', () => {
    const bad = [];
    for (const d of [...main, ...career, ...optional]) {
      for (const r of resourcesOf(d)) {
        const m = resolveLocalResource(r);
        if (m?.mode !== 'pdf') continue;
        const n = pages[m.bookId]?.pages;
        if (!m.ranges?.length) { bad.push(`${d.id}: "${r.title}" -> ${m.bookId} has NO page range`); continue; }
        for (const [a, b] of m.ranges) if (!(a >= 1 && b >= a && (!n || b <= n))) bad.push(`${d.id}: "${r.title}" range ${a}-${b} outside 1..${n}`);
      }
      for (const rd of d.read || []) {
        const n = pages[rd.book]?.pages;
        if (n && (rd.from < 1 || rd.to > n || rd.to < rd.from)) bad.push(`${d.id}: legacy read ${rd.book} ${rd.from}-${rd.to} outside 1..${n}`);
      }
    }
    none('pdf ranges', bad);
  });

  it('e. new problems are not repeated across main lessons; spaced/redo refer to earlier problems', () => {
    const intro = new Map(), bad = [];
    for (const e of mainSched) {
      const d = e.d;
      for (const key of [...new Set((d.problems || []).map(pkey))]) {
        if (intro.has(key)) bad.push(`${d.id} re-introduces ${key} (first in ${intro.get(key)})`);
      }
      for (const [field, list] of [['spaced', d.spaced], ['redo', d.redo]]) {
        for (const p of tuples(list)) if (!intro.has(pkey(p))) bad.push(`${d.id} ${field} ${pkey(p)} was not introduced earlier`);
      }
      for (const p of d.problems || []) if (!intro.has(pkey(p))) intro.set(pkey(p), d.id);
    }
    none('problem duplicates', bad);
  });

  it('f. LeetCode slugs are well formed and match their titles', () => {
    const norm = s => s.toLowerCase().replace(/['`\u2019]/g, '').replace(/[^a-z0-9]+/g, ' ').trim().split(' ').filter(Boolean);
    const loose = (t, s) => t.startsWith(s) || s.startsWith(t);
    const roughly = (slugTokens, titleTokens) => slugTokens.join('') === titleTokens.join('')
      || titleTokens.every(t => slugTokens.some(s => loose(t, s)))
      || slugTokens.every(s => titleTokens.some(t => loose(t, s)));
    const bad = [];
    for (const d of [...main, ...career, ...optional]) {
      const lists = [['problems', d.problems], ['optional', d.optionalProblems], ['spaced', tuples(d.spaced)], ['redo', tuples(d.redo)],
        ['lesson.problems', d.lesson?.problems], ['lesson.optional', d.lesson?.optionalProblems]];
      for (const [f, list] of lists) for (const p of list || []) {
        if (p[0] !== 'lc') continue;
        if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(p[1])) { bad.push(`${d.id} ${f}: bad slug "${p[1]}"`); continue; }
        if (!roughly(p[1].split('-'), norm(p[2] || ''))) bad.push(`${d.id} ${f}: slug "${p[1]}" vs title "${p[2]}"`);
      }
    }
    none('slug/title', bad);
  });

  it('g. no placeholders except the int.project metric slots', () => {
    const ALLOW = ['[USERS / DAU]', '[DATASET SIZE / POEMS]', '[SEARCH LATENCY p95]', '[MAIN BOTTLENECK / FAILURE MODE]', '[TENANT COUNT]', '[WEBHOOK VOLUME]'];
    const re = /\[YOUR[^\]]*\]|\bTODO\b|\bTBD\b|\bFIXME\b|\[[A-Z][A-Z0-9 /_%-]{2,}[a-z0-9]*\]|\bLorem ipsum\b/g;
    const bad = [];
    const scan = (id, obj) => {
      for (const [path, s] of allStrings(obj)) for (const m of s.match(re) || []) {
        if ((id === 'int.project' || id === 'ar:int.project') && ALLOW.includes(m)) continue;
        bad.push(`${id} ${path}: ${m}`);
      }
    };
    for (const d of [...main, ...career, ...optional]) scan(d.id, d);
    for (const [id, o] of Object.entries(AR_CURRICULUM.lessons)) scan(`ar:${id}`, o);
    none('placeholders', bad);
  });

  it('h1. every core lesson has a complete Arabic entry', () => {
    const bad = [];
    for (const d of [...main, ...career]) {
      if (isBuffer(d)) { if (!d.titleAr || !d.focusAr?.length) bad.push(`${d.id} buffer missing titleAr/focusAr`); continue; }
      if (isLegacy(d)) continue;
      const ov = arOf(d.id);
      if (!ov) { bad.push(`${d.id} no Arabic entry`); continue; }
      for (const k of ['goal', 'learn', 'apply', 'recall', 'evidence']) if (!ov[k]) bad.push(`${d.id} Arabic missing ${k}`);
      const n = (d.lesson?.resources || []).length;
      if (n && (ov.resources?.length || 0) !== n) bad.push(`${d.id} Arabic resources ${ov.resources?.length || 0}/${n}`);
      const np = (d.problems || []).length;
      if (np && (ov.problems?.length || 0) !== np) bad.push(`${d.id} Arabic problems ${ov.problems?.length || 0}/${np}`);
    }
    none('Arabic coverage', bad);
  });

  it('h2. no Arabic-Indic digits in data files', () => {
    const bad = [], re = /[\u0660-\u0669\u06F0-\u06F9]/;
    const walk = dir => {
      for (const f of readdirSync(dir)) {
        const p = join(dir, f);
        if (statSync(p).isDirectory()) { if (f !== '__fixtures__') walk(p); continue; }
        if (!/\.(js|json)$/.test(f) || /\.test\.js$/.test(f)) continue;
        readFileSync(p, 'utf8').split('\n').forEach((line, i) => { if (re.test(line)) bad.push(`${p.split('app/')[1]}:${i + 1}`); });
      }
    };
    walk(new URL('.', import.meta.url).pathname);
    none('Arabic-Indic digits', bad);
  });

  it('i. career design sessions follow Alex Xu; topic sets follow their prerequisites', () => {
    const idsMatching = re => entries.filter(e => re.test(e.d.id));
    const lastXu = idsMatching(/^sys\.xu\./).map(e => e.date).sort().at(-1);
    expect(lastXu, 'no sys.xu.* lessons found').toBeTruthy();
    const bad = [];
    for (const e of entries.filter(e => e.track === 'career' && /^int\.design/.test(e.d.id))) {
      if (e.date <= lastXu) bad.push(`${e.d.id} (${e.date}) is not after last sys.xu.* (${lastXu})`);
    }
    const topic = [['int.set.trees', /^ds\.trees/], ['int.set.graphs', /^alg\.graph/], ['int.set.dp', /^alg\.dp/], ['int.set.arrays', /^ds\.analysis\.arrays-hashing/]];
    for (const [cid, re] of topic) {
      const c = entries.find(e => e.d.id === cid);
      const reqs = idsMatching(re);
      if (!c) { bad.push(`${cid} missing`); continue; }
      if (!reqs.length) bad.push(`no lessons match ${re} for ${cid}`);
      for (const r of reqs) if (r.date >= c.date) bad.push(`${cid} (${c.date}) is not after ${r.d.id} (${r.date})`);
    }
    none('career ordering', bad);
  });

  it('j1. no two lessons share a date', () => {
    const by = new Map(), bad = [];
    for (const e of entries) { if (!by.has(e.date)) by.set(e.date, []); by.get(e.date).push(e.d.id); }
    for (const [date, ids] of by) if (ids.length > 1) bad.push(`${date}: ${ids.join(', ')}`);
    none('same-date lessons', bad);
  });

  it('j2. no career session on a date that also has a main lesson', () => {
    const mainDates = new Map(mainSched.map(e => [e.date, e.d.id]));
    const bad = career.filter(c => mainDates.has(c.targetDate)).map(c => `${c.id} (${c.targetDate}) vs ${mainDates.get(c.targetDate)}`);
    none('career/main clash', bad);
  });
});
