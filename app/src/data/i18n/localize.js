import { getLang } from '../../lib/i18n.js';
import { AR_CURRICULUM } from './ar-curriculum.js';
import { AR_COMPANIES } from './ar-companies.js';
import { EN_LEGACY } from './en-legacy.js';

export function locStage(stage, lang = getLang()) {
  if (!stage || lang !== 'ar') return stage;
  const ov = AR_CURRICULUM.stages[stage.id];
  if (!ov) return stage;
  return {
    ...stage,
    goal: ov.goal ?? stage.goal,
    gate: ov.gate ?? stage.gate,
    sources: (stage.sources || []).map((s, i) => ({
      ...s,
      scope: ov.sources?.[i]?.scope ?? s.scope,
      why: ov.sources?.[i]?.why ?? s.why,
      skip: ov.sources?.[i]?.skip ?? s.skip,
    })),
  };
}

export function locDay(day, lang = getLang()) {
  if (!day) return day;
  if (day.sourceVersion === 1) {
    if (lang === 'ar') return day;
    const en = EN_LEGACY[day.day];
    if (!en) return day;
    const mapProblems = (list, dict = en.problems) => (list || []).map(p => [p[0], p[1], p[2], dict?.[p[1]] ?? p[3]]);
    return {
      ...day,
      read: (day.read || []).map((r, i) => ({ ...r, start: en.read?.[i]?.[0] ?? r.start, stop: en.read?.[i]?.[1] ?? r.stop })),
      focus: en.focus ?? day.focus,
      skim: en.skim ?? day.skim,
      exercises: en.exercises ?? day.exercises,
      extra: en.extra ?? day.extra,
      note: en.note ?? day.note,
      video: en.video ?? day.video,
      project: en.project ?? day.project,
      checklist: en.checklist ?? day.checklist,
      recall: en.recall ?? day.recall,
      problems: mapProblems(day.problems, en.problems),
      optionalProblems: mapProblems(day.optionalProblems, en.optionalProblems || en.problems),
    };
  }
  if (day.kind === 'buffer') {
    if (lang !== 'ar') return day;
    const gateAr = (day.endedStages || []).flatMap(id => AR_CURRICULUM.stages[id]?.gate || []);
    return {
      ...day,
      title: day.titleAr || day.title,
      focus: day.focusAr || day.focus,
      recall: day.recallAr || day.recall,
      checklist: gateAr.length ? gateAr : day.checklist,
    };
  }
  if (lang !== 'ar' || !day.lesson) return day;
  const ov = AR_CURRICULUM.lessons[day.id];
  if (!ov) return day;
  const l = day.lesson;
  const localizedProblems = (day.problems || []).map((p, i) => [p[0], p[1], p[2], ov.problems?.[i] ?? p[3]]);
  const localizedOptional = (day.optionalProblems || []).map((p, i) => [p[0], p[1], p[2], ov.optionalProblems?.[i] ?? p[3]]);
  const gateAr = day.checklistStageId ? AR_CURRICULUM.stages[day.checklistStageId]?.gate : null;
  return {
    ...day,
    extra: ov.apply ?? day.extra,
    recall: ov.recall ? [ov.recall] : day.recall,
    problems: localizedProblems,
    ...(day.optionalProblems ? { optionalProblems: localizedOptional } : {}),
    ...(gateAr?.length ? { checklist: gateAr } : {}),
    lesson: {
      ...l,
      goal: ov.goal ?? l.goal,
      learn: ov.learn ?? l.learn,
      apply: ov.apply ?? l.apply,
      recall: ov.recall ?? l.recall,
      evidence: ov.evidence ?? l.evidence,
      sessionScope: ov.sessionScope ?? l.sessionScope,
      resources: (l.resources || []).map((r, i) => ({ ...r, why: ov.resources?.[i] ?? r.why })),
      problems: localizedProblems,
      ...(l.optionalProblems ? { optionalProblems: localizedOptional } : {}),
    },
  };
}

export function locCompany(company, lang = getLang()) {
  if (!company || lang !== 'ar') return company;
  const ov = AR_COMPANIES[company.id];
  if (!ov) return company;
  return {
    ...company,
    note: ov.note ?? company.note,
    loop: ov.loop ?? company.loop,
    tips: ov.tips ?? company.tips,
    sources: (company.sources || []).map((s, i) => ({ ...s, why: ov.sources?.[i] ?? s.why })),
    values: (company.values || []).map(v => {
      const vo = ov.values?.[v.id];
      return vo ? { ...v, ar: vo.ar ?? v.ar, what: vo.what ?? v.what, signals: vo.signals ?? v.signals, redFlags: vo.redFlags ?? v.redFlags, sampleQs: vo.sampleQs ?? v.sampleQs } : v;
    }),
  };
}
