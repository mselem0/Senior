// جاهز لشركات FAANG: company list (readiness), company page (loop, values, coverage, tips, sources, mocks), story bank + mock sheets.
import { useState } from 'preact/hooks';
import { useStore, setUi, ui } from '../sync/store.js';
import { PLAN } from '../lib/game.js';
import { COMPANIES, companyById } from '../data/companies.js';
import { readiness, coverage, storyList } from '../game/stories.js';
import { careerTrackSummary } from '../game/views.js';
import { mockEntries } from '../game/practice.js';
import { AR, Bx, fmtDate } from '../lib/ui.jsx';
import { isAr, tr } from '../lib/i18n.js';
import { locCompany } from '../data/i18n/localize.js';
import { Page, Card, Button, ListSection, ListRow, ProgressRing, Badge, Sheet, EmptyState, BackButton, RouteView } from '../ui/index.js';
import { goBack, openAccount } from '../ui/router.js';
import { interviewDepth } from '../ui/routes.js';
import { StoryBank } from './StoryBank.jsx';
import { MockInterview, kindLabel, SCORE_LABELS } from './MockInterview.jsx';
import '../ui/interview.css';

const PARTS = [['coding', 'Coding'], ['design', 'Design'], ['behavioral', 'Behavioral'], ['mocks', 'Mocks']];
const ringTone = n => (n >= 70 ? 'green' : n >= 40 ? 'orange' : undefined);

function PartBars({ parts }) {
  return <div class="iv-parts" role="list">{PARTS.map(([k, label]) => <div key={k} class="iv-part" role="listitem" aria-label={`${label} ${parts[k]}%`}>
    <span class="iv-part-l" dir="ltr">{label}</span><span class="iv-part-bar"><i style={{ width: parts[k] + '%' }} /></span><span class="iv-part-n num">{AR(parts[k])}</span></div>)}</div>;
}

/* ---------- list ---------- */
function CompanyList({ onBank }) {
  const state = useStore(), stories = storyList(state), cw = careerTrackSummary(PLAN, state);
  return <Page title={tr('Career & Stories', 'المسار المهني والقصص')} onAvatar={openAccount} data-testid="interview-list">
    <p class="pz-sub iv-intro"><Bx t={tr('Your readiness for L4 / SDE II interviews at target companies, parallel Saturday career tasks, Story Bank (STAR), and AI mock interviews.', 'جاهزيتك لمقابلات L4 / SDE II، مهام المسار المهني أيام السبت، بنك قصص STAR، ومقابلات AI التجريبية.')} /></p>

    {cw && cw.total > 0 && <Card class="iv-hero iv-career-bar">
      <div class="iv-hero-main">
        <p class="iv-kicker">{tr('Parallel Career Track · Saturdays', 'المسار المهني الموازي · أيام السبت')}</p>
        <p class="iv-level num">{tr(`${AR(cw.completed)} / ${AR(cw.total)} career tasks completed`, `أنجزت ${AR(cw.completed)} / ${AR(cw.total)} مهمة مهنية`)}</p>
        {cw.thisWeekTask && <p class="pz-sub">{tr('Next up:', 'التالية:')} <Bx t={cw.thisWeekTask.day.title} /> · {fmtDate(cw.thisWeekTask.targetDate, { month: 'short', day: 'numeric' })}</p>}
      </div>
      <div class="iv-career-btns">
        {cw.thisWeekTask && <Button size="sm" variant="primary" onClick={() => setUi({ screen: 'study', viewDay: cw.thisWeekTask.day.day, step: null })}>{tr('Open Task', 'افتح المهمة')}</Button>}
        <Button size="sm" variant="secondary" onClick={() => setUi({ screen: 'plan', stage: 'interview', planDay: null })}>{tr('View Schedule', 'اعرض الجدول')}</Button>
      </div>
    </Card>}

    <ListSection header={tr('Prepare your stories', 'جهّز قصصك')}>
      <ListRow icon="user" tone="orange" title={tr('Story Bank (STAR)', 'بنك القصص (STAR)')} subtitle={stories.length ? tr(`${AR(stories.length)} ${stories.length === 1 ? 'story' : 'stories'} · map to company leadership values`, `${AR(stories.length)} قصة · ربط بقيم الشركات`) : tr('Start with your first STAR story', 'ابدأ بقصتك الأولى')} chevron onClick={onBank} data-testid="open-bank" />
    </ListSection>

    <ListSection header={tr('Companies (L4 / SDE II)', 'الشركات المستهدفة')}>
      {COMPANIES.map(c => { const r = readiness(state, PLAN, c.id);
        return <li key={c.id} class="row"><button type="button" class="row-hit iv-company" onClick={() => setUi({ company: c.id })} data-testid={`company-${c.id}`} aria-label={tr(`${c.name}, readiness ${r.score}%`, `${c.name}، جاهزية ${r.score}%`)}>
          <ProgressRing value={r.score / 100} size={64} stroke={7} tone={ringTone(r.score)} label={tr(`${c.name} readiness`, `جاهزية ${c.name}`)}><span class="num iv-ring">{AR(r.score)}</span></ProgressRing>
          <span class="iv-company-main"><b class="iv-company-name" dir="ltr">{c.name}</b><span class="iv-company-level" dir="ltr">{c.levelName}</span><PartBars parts={r.parts} /></span>
        </button></li>; })}
    </ListSection>
  </Page>;
}

/* ---------- company page ---------- */
function ValueRow({ v }) {
  const [open, setOpen] = useState(false);
  return <li class="iv-value">
    <button type="button" class="iv-value-head" aria-expanded={open} onClick={() => setOpen(!open)} data-testid="value-toggle">
      <span class="iv-value-t"><b dir="ltr">{v.en}</b>{isAr() && <span>{v.ar}</span>}</span><span class="iv-caret" aria-hidden="true">{open ? '▾' : '▸'}</span></button>
    {open && <div class="iv-value-body">
      <p dir="auto"><Bx t={v.what} /></p>
      <h5>{tr('Strong signals', 'إشارات قوية')}</h5><ul dir="auto">{v.signals.map(x => <li key={x}><Bx t={x} /></li>)}</ul>
      <h5>{tr('Sample questions', 'أسئلة نموذجية')}</h5><ul class="ltr" dir="ltr">{v.sampleQs.map(x => <li key={x}>{x}</li>)}</ul>
      <h5>Red flags</h5><ul class="bad" dir="auto">{v.redFlags.map(x => <li key={x}><Bx t={x} /></li>)}</ul>
    </div>}
  </li>;
}

function Coverage({ company, state, onLink, onEdit }) {
  const cov = coverage(state, company.id), byId = Object.fromEntries(storyList(state).map(s => [s.id, s]));
  return <>
    <ListSection header={<>{tr('Coverage matrix', 'مصفوفة التغطية')} <Badge tone={cov.gaps.length ? 'orange' : 'green'}>{cov.gaps.length ? tr(`${cov.gaps.length} ${cov.gaps.length === 1 ? 'gap' : 'gaps'}`, `${cov.gaps.length} فجوة`) : tr('All covered', 'كله مغطّى')}</Badge></>}
      footer={cov.overused.length ? tr('A story is linked to more than 4 values; spread your stories out.', 'فيه قصة مربوطة بأكتر من 4 قيم؛ وزّع قصصك أكتر.') : null}>
      {cov.rows.map(({ value, stories }) => <li key={value.id} class={'iv-cov' + (stories.length ? '' : ' gap')} data-testid={stories.length ? 'cov-row' : 'cov-gap'}>
        <div class="iv-cov-top"><span class="iv-cov-v"><b dir="ltr">{value.en}</b>{isAr() && <small>{value.ar}</small>}</span>
          <Button variant={stories.length ? 'plain' : 'tinted'} size="sm" onClick={() => onLink(`${company.id}:${value.id}`)} data-testid="link-story-btn">{stories.length ? tr('Edit links', 'عدّل الربط') : tr('Link a story', 'اربط قصة')}</Button></div>
        {stories.length > 0 ? <div class="iv-chips wrap">{stories.map(id => <button key={id} type="button" class="chip-btn iv-storychip" dir="ltr" aria-pressed="true" onClick={() => onEdit(id)}>{byId[id]?.title || tr('Untitled', 'Untitled')}</button>)}</div>
          : <span class="iv-gap-note">{tr('No story answers this value yet.', 'مفيش قصة تجاوب على القيمة دي.')}</span>}
      </li>)}
    </ListSection>
  </>;
}

function CompanyPage({ id }) {
  const state = useStore(), company = locCompany(companyById(id));
  const [sheet, setSheet] = useState(null); // { mock: {kind, question?} } | { bank: initial }
  if (!company) return <Page title={tr('Company', 'الشركة')} large={false} leading={<BackButton label={tr('Companies', 'الشركات')} onClick={() => goBack({ company: null })} />}>
    <EmptyState icon="target" title={tr('Company not found', 'الشركة مش موجودة')} action={<Button onClick={() => setUi({ company: null })}>{tr('Back to companies', 'رجوع للشركات')}</Button>} /></Page>;
  const r = readiness(state, PLAN, id), mocks = mockEntries(state).filter(m => m.company === id).slice(0, 5), close = () => setSheet(null);
  return <Page title={company.name} large leading={<BackButton label={tr('Companies', 'الشركات')} onClick={() => goBack({ company: null })} />} onAvatar={null} data-testid="company-page">
    <Card class="iv-hero">
      <ProgressRing value={r.score / 100} size={92} stroke={10} tone={ringTone(r.score)} label={tr(`${company.name} readiness`, `جاهزية ${company.name}`)}><span class="num iv-ring big" data-testid="company-score">{AR(r.score)}<small>%</small></span></ProgressRing>
      <div class="iv-hero-main"><p class="iv-kicker">{tr('Target level', 'المستوى المستهدف')}</p><p class="iv-level" dir="ltr">{company.levelName}</p><PartBars parts={r.parts} /></div>
    </Card>
    <div class="iv-startgrid" role="group" aria-label={tr('Start mock interview', 'ابدأ مقابلة تجريبية')}>
      <Button icon="mic" onClick={() => setSheet({ mock: { kind: 'behavioral' } })} data-testid="start-behavioral">{tr('Behavioral', 'مقابلة سلوكية')}</Button>
      <Button icon="mic" variant="tinted" onClick={() => setSheet({ mock: { kind: 'design' } })} data-testid="start-design">System design</Button>
      <Button icon="mic" variant="tinted" onClick={() => setSheet({ mock: { kind: 'coding' } })} data-testid="start-coding">Coding</Button>
    </div>

    <ListSection header={tr('Interview loop', 'مراحل المقابلة')} footer={company.note}>
      {company.loop.map((x, i) => <li key={i} class="iv-step"><span class="iv-step-n num" aria-hidden="true">{AR(i + 1)}</span>
        <span class="iv-step-main"><b dir="ltr">{x.round}</b><span dir="auto"><Bx t={x.focus} /></span></span><Badge><span class="num">{AR(x.minutes)}</span> {tr('m', 'د')}</Badge></li>)}
    </ListSection>

    <ListSection header={tr('Values evaluated', 'القيم اللي هتتسأل عنها')}>{company.values.map(v => <ValueRow key={v.id} v={v} />)}</ListSection>

    <Coverage company={company} state={state} onLink={tag => setSheet({ bank: { link: tag } })} onEdit={sid => setSheet({ bank: { edit: sid } })} />

    <ListSection header={tr('Tips', 'نصايح')}>{company.tips.map((t, i) => <li key={i} class="iv-tip" dir="auto"><Bx t={t} /></li>)}</ListSection>

    <ListSection header={tr('Your interviews with this company', 'مقابلاتك مع الشركة دي')}>
      {mocks.length === 0 ? <li class="row"><EmptyState icon="mic" title={tr('No interviews here yet', 'لسه ما عملتش مقابلة هنا')} text={tr('Start a mock interview from the buttons above and your score will be saved here.', 'ابدأ مقابلة تجريبية من الأزرار فوق وهتتسجل درجتها.')} /></li>
        : mocks.map(m => <ListRow key={m.id} leading={<span class="pz-res" aria-hidden="true">🎤</span>} title={kindLabel(m.type)}
          subtitle={<>{fmtDate(m.at, { day: 'numeric', month: 'long' })}{m.feedback?.question ? <span class="pz-note" dir="ltr">{m.feedback.question}</span> : null}</>}
          value={m.score ? <Badge tone={m.score >= 3 ? 'green' : m.score === 2 ? 'orange' : 'red'}><span class="num">{AR(m.score)}</span>/4 · {SCORE_LABELS[m.score]}</Badge> : null} data-testid="company-mock" />)}
    </ListSection>

    <ListSection header={tr('Sources', 'مصادر')} footer={isAr() ? <>اتراجعت في <span class="num">{company.verifiedOn}</span>. <span dir="ltr">Approximate:</span> تفاصيل الجولات تقريبية وبتتغير حسب الفريق؛ اتأكد من الريكروتر.</> : <>Verified <span class="num">{company.verifiedOn}</span>. Approximate: loop details vary by team; confirm with your recruiter.</>}>
      {company.sources.map(s => <ListRow key={s.url} icon="read" title={<span dir="ltr">{s.title}</span>} subtitle={<span dir="ltr">{new URL(s.url).host}</span>} href={s.url} chevron />)}
    </ListSection>

    <Sheet open={Boolean(sheet?.mock)} onClose={close} title={sheet?.mock ? `${company.name} — ${kindLabel(sheet.mock.kind)}` : tr('Interview', 'مقابلة')}>
      {sheet?.mock && <MockInterview companyId={id} kind={sheet.mock.kind} onExit={close} />}</Sheet>
    <Sheet open={Boolean(sheet?.bank)} onClose={close} title={tr('Story Bank', 'بنك القصص')}>{sheet?.bank && <StoryBank initial={sheet.bank} />}</Sheet>
  </Page>;
}

/* ---------- screen ---------- */
export function Interview() {
  const [bank, setBankOpen] = useState(false);
  useStore();
  const depth = interviewDepth(ui);
  return <>
    <RouteView k={`iv/${ui.company || ''}`} depth={depth}>{ui.company ? <CompanyPage id={ui.company} /> : <CompanyList onBank={() => setBankOpen(true)} />}</RouteView>
    <Sheet open={bank} onClose={() => setBankOpen(false)} title={tr('Story Bank', 'بنك القصص')}>{bank && <StoryBank />}</Sheet>
  </>;
}
