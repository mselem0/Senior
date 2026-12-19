// First-run onboarding: welcome -> start date + study days -> appearance + confirm.
import { useState } from 'preact/hooks';
import { update, touch } from '../sync/store.js';
import { PLAN } from '../lib/game.js';
import { today } from '../game/dates.js';
import { studyWeekdays } from '../game/plan.js';
import { applySetting, setTheme, setLang, setWeekdays, toggleWeekday } from '../game/views.js';
import { AR, Icon, Bx } from '../lib/ui.jsx';
import { applyLang, tr } from '../lib/i18n.js';
import { Button, SegmentedControl } from '../ui/index.js';
import { Field, FieldGroup } from '../ui/extra.jsx';
import '../ui/setup.css';

export function Setup() {
  const [step, setStep] = useState(0), [d, setD] = useState(today()), [days, setDays] = useState(studyWeekdays({})), [theme, setThemeDraft] = useState('system'), [lang, setLangDraft] = useState('en');
  const finish = () => update(st => {
    applySetting(st, s => { s.start = d; });
    if (days.length >= 5 && days.length <= 6) setWeekdays(st, days);
    setTheme(st, theme); setLang(st, lang); touch(st.settings);
  });
  const dayNames = tr(['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت']);
  const steps = [
    <>
      <span class="su-seal" aria-hidden="true">{tr('S', 'س')}</span>
      <p class="su-kicker"><Bx t={tr('Senior — FAANG & Systems Roadmap', PLAN.title)} /></p>
      <h1>{tr('Before we begin…', 'قبل ما نمشي…')}</h1>
      <p class="su-text"><Bx t={tr('A 9-stage journey in C++, DSA, Software Engineering, OOD, Distributed Systems, LLD & Concurrency, Production Systems, and FAANG Interviews. 3 hrs · 6 days/week (you choose the days), gated by mastery rather than deadlines.', 'رحلة من 9 مراحل في C++ وDSA وهندسة البرمجيات والتصميم والأنظمة الموزعة وLLD والتزامن والإنتاج والمقابلات. 3 ساعات · 6 أيام في الأسبوع تختارها، والتقدم باختبارات الإتقان من غير موعد نهاية مفروض.')} /></p>
      <SegmentedControl label={tr('Language', 'اللغة')} items={[{ id: 'en', label: 'English' }, { id: 'ar', label: 'العربية' }]} value={lang} onChange={l => { setLangDraft(l); applyLang(l); }} />
    </>,
    <>
      <h1>{tr('When do you start?', 'هتبدأ إمتى؟')}</h1>
      <p class="su-text">{tr('Pick your start date and 5–6 study days per week (6 days × 3h = 18h core sessions + up to 6h/wk career track, reviews & catch-up). You can change them anytime.', 'اختار تاريخ البداية و5–6 أيام مذاكرة في الأسبوع (6 أيام × 3 ساعات = 18 ساعة جلسات أساسية + حتى 6 ساعات للمسار المهني والمراجعات). تقدر تغيّرهم بعدين.')}</p>
      <Field label={tr('Start date', 'تاريخ البداية')}><input type="date" value={d} onInput={e => setD(e.currentTarget.value)} /></Field>
      <FieldGroup label={tr('Study days', 'أيام المذاكرة')} hint={tr(`${AR(days.length)} days (5–6)`, `${AR(days.length)} أيام (5–6)`)}>
        <div class="su-days">{dayNames.map((n, i) => <button key={i} class="chip-btn" aria-pressed={days.includes(i)} onClick={() => setDays(x => toggleWeekday(x, i))}>{n}</button>)}</div>
      </FieldGroup>
    </>,
    <>
      <h1>{tr('Appearance', 'المظهر')}</h1>
      <p class="su-text">{tr('Follows your device theme automatically.', 'التطبيق بيتبع إعداد جهازك تلقائيًا.')}</p>
      <SegmentedControl label={tr('Appearance', 'المظهر')} items={[{ id: 'system', label: tr('System', 'تلقائي') }, { id: 'light', label: tr('Light', 'فاتح') }, { id: 'dark', label: tr('Dark', 'غامق') }]} value={theme} onChange={t => { setThemeDraft(t); document.documentElement.dataset.theme = t === 'system' ? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') : t; }} />
      <p class="su-text su-sum"><Icon name="calendar" size={16} /> {tr(`Starts ${d} · ${AR(days.length)} days/week`, `تبدأ ${d} · ${AR(days.length)} أيام في الأسبوع`)}</p>
    </>,
  ];
  const last = step === steps.length - 1, ok = step !== 1 || (d && days.length >= 5 && days.length <= 6);
  return <div class="setup-ui">
    <div class="su-card">
      <div class="su-dots" role="progressbar" aria-valuemin="1" aria-valuemax={steps.length} aria-valuenow={step + 1} aria-label={tr('Setup steps', 'خطوات البداية')}>{steps.map((_, i) => <i key={i} class={i <= step ? 'on' : ''} />)}</div>
      <div class="su-body" key={step}>{steps[step]}</div>
      <div class="su-nav">
        {step > 0 && <Button variant="plain" onClick={() => setStep(step - 1)}>{tr('Back', 'رجوع')}</Button>}
        <Button size="lg" class="su-next" disabled={!ok} onClick={() => (last ? finish() : setStep(step + 1))}>{last ? tr('Start Journey', 'ابدأ الرحلة') : tr('Next', 'التالي')}</Button>
      </div>
    </div>
  </div>;
}
