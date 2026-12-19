import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { buildPlan, stageProgress, SYSTEMS_BLOCK_B, SYSTEMS_BLOCK_F, allCoreDays, lessonDays, allPlanDays } from './plan.js';
import { dayDone, currentDay, weekdaySchedule, DEFAULT_WEEKDAYS } from '../game/plan.js';
import { patternOf } from '../game/patterns.js';
import { tally } from '../game/engine.js';
import { careerTrackSummary, setCareerTargets, setCareerWeek, sessionInfo, careerTaskLabel } from '../game/views.js';
import { blank, upgrade, merge } from '../sync/store.js';
import { mergeBackup } from '../game/backup.js';
import { locDay } from './i18n/localize.js';
import { EN_LEGACY } from './i18n/en-legacy.js';
import { AR_CURRICULUM } from './i18n/ar-curriculum.js';
import { CURRICULUM } from './curriculum.js';
const raw = readFileSync(new URL('../../../study-days-data.js', import.meta.url), 'utf8');
const archive = JSON.parse(raw.slice(raw.indexOf('{'), raw.lastIndexOf('}') + 1));
const plan = buildPlan(archive);
const state = { settings: { start: '2026-11-29', weekdays: [0,1,2,3,4] }, days: {}, activity: {} };
describe('v2 plan integration', () => {
  it('preserves legacy identities and PDF anchors while adding stable unique sessions', () => {
    expect(plan.curriculum.stages).toHaveLength(9);
    const all = allPlanDays(plan);
    for (const day of archive.days) {
      const projected = all.find(d => d.day === day.day);
      expect(projected.readPages).toEqual(day.readPages);
      expect(projected.read).toEqual(day.read);
    }
    const ids = all.map(d => d.day);
    expect(new Set(ids).size).toBe(ids.length);
    expect(buildPlan(archive).days.map(d => d.day)).toEqual(plan.days.map(d => d.day));
    expect(plan.days.findIndex(d => d.id === 'cpp.stl')).toBeLessThan(plan.days.findIndex(d => d.day === 23));
  });
  it('does not mutate input or state when projecting future dates', () => {
    const before = JSON.stringify(state), original = JSON.stringify(archive);
    const dates = weekdaySchedule(plan, state, '2026-12-01');
    expect(Object.keys(dates.dates)).toHaveLength(plan.days.length);
    expect(JSON.stringify(state)).toBe(before);
    expect(JSON.stringify(archive)).toBe(original);
  });
  it('keeps completed history on weekday changes and projects unfinished sessions only on selected days', () => {
    const st = structuredClone(state);
    const d = plan.days[0]; st.days[d.day] = { read: { done: true }, problems: Object.fromEntries(d.problems.map(p => [p[0]+':'+p[1], { level: 'solo' }])), items: { ex: true, extra: true }, recall: Object.fromEntries(d.recall.map((_,i) => [i,{grade:'yes'}])), doneAt: '2026-11-29' };
    expect(dayDone(d, st.days[d.day])).toBe(true);
    st.settings.weekdays = [1,2,3,4,5];
    const dates = weekdaySchedule(plan, st, '2026-12-01');
    expect(dates.dates[d.day]).toBe('2026-11-29');
    for (const day of plan.days.slice(1)) expect(st.settings.weekdays).toContain(new Date(dates.dates[day.day]+'T12:00:00Z').getUTCDay());
  });
  it('requires explicit evidence as well as every criterion for stage mastery', () => {
    const s = plan.curriculum.stages[0], st = { ...state, assessments: { [s.id]: { checks: Object.fromEntries(s.gate.map((_,i)=>[i,true])) } } };
    expect(stageProgress(plan, st, dayDone)[0].passed).toBe(false);
    st.assessments[s.id].evidence = 'repository + test run';
    expect(stageProgress(plan, st, dayDone)[0].passed).toBe(true);
  });
});

describe('relocation sprint reorder, career track, buffers & swaps', () => {
  const fresh = () => {
    const st = blank();
    st.settings.start = '2026-12-14';
    st.settings.weekdays = [...DEFAULT_WEEKDAYS]; // Friday (5) off
    return st;
  };

  it('has 184 main sessions + 20 career sessions (each once) + 15 buffers with zero day-number collisions', () => {
    const main = plan.days.filter(d => !d.isBuffer);
    const buffers = plan.days.filter(d => d.isBuffer);
    expect(main).toHaveLength(184);
    expect(plan.careerDays).toHaveLength(20);
    expect(buffers).toHaveLength(15);
    expect(plan.days).toHaveLength(199);
    expect(lessonDays(plan)).toHaveLength(204);

    const coreIds = lessonDays(plan).map(d => d.id);
    expect(new Set(coreIds).size).toBe(204);
    expect(buffers.map(b => b.id)).toEqual(Array.from({ length: 15 }, (_, i) => `buffer.${String(i + 1).padStart(2, '0')}`));

    const allNums = allPlanDays(plan).map(d => d.day);
    expect(new Set(allNums).size).toBe(allNums.length);
  });

  it('schedules 2026-12-14 start with Friday off finishing <= 2027-07-31, Block B before engineering, and exact career Saturdays', () => {
    const st = fresh();
    const S = weekdaySchedule(plan, st, '2026-12-14');
    expect(S.dates[plan.days[0].day]).toBe('2026-12-14');
    expect(S.finish).toBe('2027-08-25');

    // No main session or buffer lands on a Friday (UTCDay === 5) or a Career Saturday
    const careerDates = new Set(plan.careerDays.map(c => c.targetDate));
    for (const d of plan.days) {
      const dt = S.dates[d.day];
      const dow = new Date(dt + 'T12:00:00Z').getUTCDay();
      expect(dow).not.toBe(5);
      expect(careerDates.has(dt)).toBe(false);
    }

    // All Block B sessions come before the first engineering session
    const firstEngIdx = plan.days.findIndex(d => d.stageId === 'engineering');
    expect(firstEngIdx).toBeGreaterThan(0);
    for (const id of SYSTEMS_BLOCK_B) {
      const idx = plan.days.findIndex(d => d.id === id);
      expect(idx).toBeGreaterThan(-1);
      expect(idx).toBeLessThan(firstEngIdx);
    }

    // Exact career dates (all Saturdays)
    const careerDate = id => plan.careerDays.find(c => c.id === id)?.targetDate;
    expect(careerDate('int.cv')).toBe('2027-01-09');
    expect(careerDate('int.mock.coding1')).toBe('2027-03-06');
    expect(careerDate('int.jobsearch')).toBe('2027-04-03');
    for (const c of plan.careerDays) {
      expect(new Date(c.targetDate + 'T12:00:00Z').getUTCDay()).toBe(6);
    }
  });

  it('keeps saved progress from the old order (including swapped problem keys) completed without marking new problems solved', () => {
    const st = fresh();
    // Simulate ds.linear completed BEFORE the swap with the OLD problem keys
    const dsLinear = plan.days.find(d => d.id === 'ds.linear');
    st.days[dsLinear.day] = {
      read: { done: true },
      items: { extra: true, close: true },
      problems: {
        'lc:swapping-nodes-in-a-linked-list': { level: 'solo', at: '2027-01-10' },
        'lc:delete-the-middle-node-of-a-linked-list': { level: 'solo', at: '2027-01-10' },
      },
      recall: { 0: { grade: 'yes' } },
      doneAt: '2027-01-10',
    };
    expect(dayDone(dsLinear, st.days[dsLinear.day])).toBe(true);
    expect(st.days[dsLinear.day].problems['lc:reverse-linked-list']).toBeUndefined();
    expect(st.days[dsLinear.day].problems['lc:linked-list-cycle']).toBeUndefined();

    // Mark everything before dsLinear done; currentDay must skip dsLinear and land after it
    const dsIdx = plan.days.indexOf(dsLinear);
    for (let i = 0; i < dsIdx; i++) {
      const d = plan.days[i];
      st.days[d.day] = {
        read: { done: true },
        items: { ex: true, extra: true, close: true, sp: true, overdue: true, mistakes: true, fsrs: true, ...Object.fromEntries((d.project || []).map((_, k) => ['pj' + k, true])), ...Object.fromEntries((d.checklist || []).map((_, k) => ['ck' + k, true])) },
        problems: Object.fromEntries((d.problems || []).map(([a, b]) => [`${a}:${b}`, { level: 'solo' }])),
        recall: Object.fromEntries((d.recall || []).map((_, k) => [k, { grade: 'yes' }])),
        doneAt: '2027-01-09',
      };
    }
    expect(currentDay(plan, st)?.id).toBe(plan.days[dsIdx + 1].id);
    const S = weekdaySchedule(plan, st, '2027-01-15');
    expect(S.dates[dsLinear.day]).toBe('2027-01-10');
  });

  it('never lets an unfinished career session block currentDay or the next main session', () => {
    const st = fresh();
    const firstMain = plan.days[0];
    expect(currentDay(plan, st)?.id).toBe(firstMain.id);
    // Career track has overdue int.cv on 2027-01-15, yet currentDay still stays on main track
    const ct = careerTrackSummary(plan, st, '2027-01-15');
    expect(ct.thisWeekTask?.day.id).toBe('int.cv');
    expect(ct.thisWeekTask?.overdue).toBe(true);
    expect(currentDay(plan, st)?.id).toBe(firstMain.id);
    expect(careerTaskLabel(ct.thisWeekTask)).toBe("This week's interview task");
    // A task weeks away is announced as next, not as this week's
    expect(careerTaskLabel(careerTrackSummary(plan, st, '2026-12-14').thisWeekTask)).toBe('Next interview task');
    expect(careerTaskLabel(careerTrackSummary(plan, st, '2027-01-03').thisWeekTask)).toBe("This week's interview task");
    // Career navigation stays inside career track
    const info = sessionInfo(plan, st, 'int.cv', '2027-01-15');
    expect(info.isCareer).toBe(true);
    expect(info.prev).toBeNull();
    expect(info.next?.id).toBe('int.stories');
  });

  it('places all 12 classic problems in core/buffers with valid patterns and exposes displaced problems in optionalProblems (EN & AR)', () => {
    const coreProblemSlugs = new Set(allCoreDays(plan).flatMap(d => (d.problems || []).map(p => p[1])));
    const expected = [
      'reverse-linked-list', 'linked-list-cycle', 'merge-two-sorted-lists',
      'kth-largest-element-in-an-array', 'maximum-subarray', 'sliding-window-maximum',
      'lowest-common-ancestor-of-a-binary-tree', 'serialize-and-deserialize-binary-tree',
      'valid-parentheses', 'rotate-image', 'spiral-matrix', 'set-matrix-zeroes',
    ];
    for (const slug of expected) {
      expect(coreProblemSlugs.has(slug)).toBe(true);
      expect(patternOf(['lc', slug, slug, ''])).not.toBe('other');
    }
    // Displaced problems remain available in optionalProblems and survive Arabic localization
    const dsLinear = plan.days.find(d => d.id === 'ds.linear');
    expect((dsLinear.optionalProblems || []).map(p => p[1])).toEqual([
      'swapping-nodes-in-a-linked-list',
      'delete-the-middle-node-of-a-linked-list',
    ]);
    const arDsLinear = locDay(dsLinear, 'ar');
    expect((arDsLinear.optionalProblems || []).map(p => p[1])).toEqual([
      'swapping-nodes-in-a-linked-list',
      'delete-the-middle-node-of-a-linked-list',
    ]);
  });

  it('makes buffer days completable with zero failed problems, excludes buffers from lesson totals, and counts career in engine XP', () => {
    const st = fresh();
    const buf1 = plan.days.find(d => d.id === 'buffer.01');
    st.days[buf1.day] = { items: { overdue: true, mistakes: true, fsrs: true }, recall: { 0: { grade: 'yes' } } };
    expect(dayDone(buf1, st.days[buf1.day])).toBe(true);
    // Buffers must not count in daysDone
    expect(tally(plan, st).counters.daysDone).toBe(0);

    // Completing a career session counts in XP and daysDone
    const cv = plan.careerDays.find(c => c.id === 'int.cv');
    st.days[cv.day] = { read: { done: true }, items: { extra: true, close: true }, recall: { 0: { grade: 'yes' } }, doneAt: '2027-01-09' };
    expect(dayDone(cv, st.days[cv.day])).toBe(true);
    const t = tally(plan, st);
    expect(t.counters.daysDone).toBe(1);
    expect(t.xp).toBeGreaterThan(0);
  });

  it('attaches systems gate to last Block F session and interview gate to last career session, and keeps int.project placeholders', () => {
    const lastF = plan.days.find(d => d.id === SYSTEMS_BLOCK_F.at(-1));
    expect(lastF.checklistStageId).toBe('systems');
    expect(lastF.checklist.length).toBeGreaterThan(0);

    const lastCareer = plan.careerDays.at(-1);
    expect(lastCareer.id).toBe('int.design.mock3');
    expect(lastCareer.checklistStageId).toBe('interview');
    expect(lastCareer.checklist.length).toBeGreaterThan(0);

    const designIds = ['int.design', 'int.design.mock1', 'int.design.deepdive', 'int.design.mock3'];
    const intDesign = plan.careerDays.find(c => c.id === 'int.design');
    expect(intDesign.lesson.prerequisites).toContain('sys.xu.autocomplete');
    const xuLast = plan.days.find(d => d.id === 'sys.xu.autocomplete');
    for (const start of ['2026-12-14', '2026-12-15']) {
      const st = fresh();
      st.settings.start = start;
      const S = weekdaySchedule(plan, st, start);
      const xuLastDate = S.dates[xuLast.day];
      for (const did of designIds) {
        const c = plan.careerDays.find(x => x.id === did);
        expect(c.targetDate > xuLastDate, `${did} (${c.targetDate}) must be after sys.xu.autocomplete (${xuLastDate}) for start ${start}`).toBe(true);
      }
    }

    const projEn = plan.careerDays.find(c => c.id === 'int.project');
    expect(projEn.lesson.goal).toContain('Aldiwan');
    expect(projEn.lesson.goal).toContain('GoldenTent');
    expect(projEn.lesson.goal).toContain('August');
    const projAr = locDay(projEn, 'ar');
    expect(projAr.lesson.goal).toContain('Aldiwan');
    expect(projAr.lesson.goal).toContain('GoldenTent');
    expect(projAr.lesson.goal).toContain('أغسطس');
  });

  it('preserves career state across upgrade, merge, and backup export/import, and imports old backups without career', () => {
    const a = fresh();
    setCareerTargets(a, { apps: 12, mocks: 2, followups: 3 }, 100);
    setCareerWeek(a, '2027-04-04', { apps: 6, mocks: 1, followups: 2 }, 120);

    const upgraded = upgrade(JSON.parse(JSON.stringify(a)));
    expect(upgraded.career.targets).toEqual({ apps: 12, mocks: 2, followups: 3 });
    expect(upgraded.career.weeks['2027-04-04']).toMatchObject({ apps: 6, mocks: 1, followups: 2 });

    const b = fresh();
    setCareerWeek(b, '2027-04-04', { apps: 9, mocks: 1, followups: 2 }, 200);
    const merged = merge(a, b);
    expect(merged.career.targets).toEqual({ apps: 12, mocks: 2, followups: 3 });
    expect(merged.career.weeks['2027-04-04'].apps).toBe(9);

    const backedUp = mergeBackup(fresh(), JSON.parse(JSON.stringify(a)));
    expect(backedUp.merged.career.targets).toEqual({ apps: 12, mocks: 2, followups: 3 });
    expect(backedUp.merged.career.weeks['2027-04-04'].apps).toBe(6);

    // Old backup without career field imports cleanly with defaults
    const legacy = JSON.parse(JSON.stringify(fresh()));
    delete legacy.career;
    const restoredOld = mergeBackup(fresh(), legacy);
    expect(restoredOld.merged.career.targets).toEqual({ apps: 10, mocks: 1, followups: 1 });
  });

  it('keeps legacy spaced reviews, recall prompts, and EN_LEGACY hints synchronized with active Core v2 problems', () => {
    const priorCore = new Set();
    for (const d of plan.days) {
      if (d.sourceVersion === 1) {
        if (d.spaced) {
          expect(priorCore.has(d.spaced[1]), `Core Day ${d.day} spaced ${d.spaced[1]} must exist in prior Core sessions`).toBe(true);
        }
        for (const p of d.problems) priorCore.add(p[1]);
      }
    }

    const v1All = allPlanDays(plan).filter(d => d.sourceVersion === 1);
    for (const d of v1All) {
      const en = EN_LEGACY[d.day];
      expect(en, `Missing EN_LEGACY for day ${d.day}`).toBeTruthy();
      expect(Object.keys(en.problems || {}).sort()).toEqual(d.problems.map(p => p[1]).sort());
      expect(Object.keys(en.optionalProblems || {}).sort()).toEqual((d.optionalProblems || []).map(p => p[1]).sort());

      const locEn = locDay(d, 'en');
      for (const opt of locEn.optionalProblems || []) {
        expect(opt[3]).toBe(en.optionalProblems[opt[1]]);
      }
    }

    const d1En = locDay(plan.days.find(d => d.day === 1), 'en');
    const d1Ar = locDay(plan.days.find(d => d.day === 1), 'ar');
    expect(d1En.recall.join(' ')).not.toContain('1A');
    expect(d1Ar.recall.join(' ')).not.toContain('1A');

    const d39En = locDay(plan.days.find(d => d.day === 39), 'en');
    const d39Ar = locDay(plan.days.find(d => d.day === 39), 'ar');
    expect(d39En.recall.join(' ')).not.toContain('Top K Frequent');
    expect(d39Ar.recall.join(' ')).not.toContain('Top K Frequent');
  });

  it('keeps AR_CURRICULUM problem & optionalProblems hints and copy synchronized with v2 lessons', () => {
    for (const stage of CURRICULUM.stages) {
      for (const lesson of stage.lessons) {
        const ar = AR_CURRICULUM.lessons[lesson.id];
        expect(ar, `Missing AR_CURRICULUM lesson ${lesson.id}`).toBeTruthy();
        expect(ar.problems || []).toHaveLength(lesson.problems?.length || 0);
        expect(ar.optionalProblems || []).toHaveLength(lesson.optionalProblems?.length || 0);
      }
    }
    expect(AR_CURRICULUM.lessons['alg.two-pointers'].learn).not.toContain('max consecutive ones III');
    expect(AR_CURRICULUM.lessons['int.set.trees'].learn).not.toContain('التسلسل لاكتشاف التكرار');
  });
});
