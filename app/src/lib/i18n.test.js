import { afterEach, describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { DEFAULT_LANG, dir, getLang, isAr, setLangCache, tr } from './i18n.js';
import { fmtDate, mins } from './ui.jsx';
import { blank } from '../sync/store.js';
import { setLang } from '../game/views.js';
import { buildPlan } from '../data/plan.js';
import { companyById } from '../data/companies.js';
import { locCompany, locDay, locStage } from '../data/i18n/localize.js';

const raw = readFileSync(new URL('../../../study-days-data.js', import.meta.url), 'utf8');
const archive = JSON.parse(raw.slice(raw.indexOf('{'), raw.lastIndexOf('}') + 1));
const plan = buildPlan(archive);

afterEach(() => {
  setLangCache(DEFAULT_LANG);
});

describe('i18n defaults and switching', () => {
  it('defaults to English (en, LTR) and switches cleanly to Arabic (ar, RTL)', () => {
    expect(DEFAULT_LANG).toBe('en');
    expect(getLang()).toBe('en');
    expect(isAr()).toBe(false);
    expect(dir()).toBe('ltr');
    expect(tr('Plan', 'الخطة')).toBe('Plan');
    expect(mins(90)).toBe('1h 30m');
    expect(fmtDate('2026-12-09', { month: 'short', day: 'numeric' })).toMatch(/Dec/);

    setLangCache('ar');
    expect(getLang()).toBe('ar');
    expect(isAr()).toBe(true);
    expect(dir()).toBe('rtl');
    expect(tr('Plan', 'الخطة')).toBe('الخطة');
    expect(mins(90)).toBe('1 س 30 د');
    expect(fmtDate('2026-12-09', { month: 'long', day: 'numeric' })).toMatch(/[\u0600-\u06FF]/);
  });

  it('persists lang in settings via setLang and defaults blank state to en', () => {
    const st = blank();
    expect(st.settings.lang).toBe('en');
    setLang(st, 'ar', 100);
    expect(st.settings.lang).toBe('ar');
    setLang(st, 'invalid', 200);
    expect(st.settings.lang).toBe('en');
  });

  it('localizes stages, v2 lessons, legacy v1 days, and companies in both EN and AR', () => {
    const arRe = /[\u0600-\u06FF]/;
    const dsStage = plan.curriculum.stages.find(s => s.id === 'ds');
    const enStage = locStage(dsStage, 'en');
    const arStage = locStage(dsStage, 'ar');
    expect(enStage.goal).not.toMatch(arRe);
    expect(arStage.goal).toMatch(arRe);

    const v2Day = plan.days.find(d => d.id === 'ds.analysis');
    expect(locDay(v2Day, 'en').lesson.goal).not.toMatch(arRe);
    expect(locDay(v2Day, 'ar').lesson.goal).toMatch(arRe);

    const v1Day = plan.days.find(d => d.day === 1);
    expect(locDay(v1Day, 'en').focus.join(' ')).not.toMatch(arRe);
    expect(locDay(v1Day, 'ar').focus.join(' ')).toMatch(arRe);

    const amazon = companyById('amazon');
    expect(locCompany(amazon, 'en').values[0].what).not.toMatch(arRe);
    expect(locCompany(amazon, 'ar').values[0].what).toMatch(arRe);
  });
});
