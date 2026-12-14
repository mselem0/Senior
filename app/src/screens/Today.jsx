// اليوم: next session hero, today's checklist, quick stats, current stage.
import { useStore, setUi } from '../sync/store.js';
import { PLAN } from '../lib/game.js';
import { todaySummary } from '../game/views.js';
import { dueReviews } from '../game/fsrs.js';
import { AR, Bx, Icon, fmtDate, mins } from '../lib/ui.jsx';
import { dir, isAr, tr } from '../lib/i18n.js';
import { locDay, locStage } from '../data/i18n/localize.js';
import { Page, Card, Button, ListSection, ListRow, ProgressRing, Badge, EmptyState, Frac } from '../ui/index.js';
import { openAccount } from '../ui/router.js';
import { Heatmap } from '../ui/Heatmap.jsx';
import { today } from '../game/dates.js';
import '../ui/today.css';

const Stat = ({ icon, tone, value, label, onClick }) => {
  const Tag = onClick ? 'button' : 'div';
  return <Tag class={'stat ' + (tone || '')} onClick={onClick}><span class="stat-icon"><Icon name={icon} size={18} /></span><b class="num">{value}</b><small>{label}</small></Tag>;
};

export function Today() {
  const state = useStore(), t = todaySummary(PLAN, state);
  const cur = locDay(t.cur), stage = locStage(t.stage), gatePending = t.gatePending;
  const reviewDue = dueReviews(state, PLAN).length; // plan + logged problems and recall cards
  const openStage = () => setUi({ screen: 'plan', stage: stage?.id });
  const start = (step = null) => setUi({ screen: 'study', viewDay: cur.day, step });
  const goal = cur?.lesson?.goal || (cur?.focus || []).slice(0, 2).join(' — ');
  return <Page title={tr('Today', 'اليوم')} onAvatar={openAccount} data-testid="today">
    {cur && !gatePending ? <Card class="hero" data-testid="current-session" aria-label={tr('Your next session', 'جلستك التالية')}>
      <div class="hero-top">
        <div class="hero-copy">
          <p class="hero-kicker"><bdi dir={dir()}>{tr('Your next session', 'جلستك التالية')}</bdi> · <bdi dir={dir()}><time>{fmtDate(t.dates[cur.day], { weekday: 'long', day: 'numeric', month: 'long' })}</time></bdi></p>
          <h2 class="hero-title"><Bx t={cur.title} /></h2>
          {stage && <p class="hero-stage"><Bx t={stage.title} /></p>}
        </div>
        <ProgressRing value={t.taskFraction} size={84} stroke={9} label={tr('Session tasks', 'مهام الجلسة')}>
          <span class="ring-num num"><Frac a={AR(t.doneTasks)} b={AR(t.totalTasks)} /></span>
        </ProgressRing>
      </div>
      {goal && <p class="hero-goal"><Bx t={goal} /></p>}
      <p class="hero-meta"><Icon name="clock" size={15} /> <bdi dir={dir()}>{tr(`About ${mins(t.totalMinutes)}`, `حوالي ${mins(t.totalMinutes)}`)}</bdi></p>
      <Button size="lg" block icon="play" onClick={() => start()}>{t.started ? tr('Continue studying', 'كمّل مذاكرتك') : tr('Start session', 'ابدأ الجلسة')}</Button>
    </Card> : cur ? <Card class="hero" data-testid="current-session">
      <p class="hero-kicker">{tr('Next step', 'الخطوة التالية')}</p>
      <h2 class="hero-title">{tr('Stage mastery check', 'اختبر إتقان المرحلة')}</h2>
      <p class="hero-goal">{isAr() ? <>خلّصت جلسات «<Bx t={stage?.title} />». سجّل دليلك على معايير الإتقان عشان تعدّي للمرحلة اللي بعدها.</> : <>You finished the sessions for "<Bx t={stage?.title} />". Record your evidence against the mastery criteria to advance to the next stage.</>}</p>
      <Button size="lg" block onClick={openStage}>{tr('Open mastery check', 'افتح اختبار الإتقان')}</Button>
    </Card> : <Card class="hero" data-testid="current-session"><EmptyState icon="trophy" title={tr('Plan completed', 'أنهيت جلسات الخطة')} text={tr('Review mastery stages or continue practicing and solving problems.', 'راجع مراحل الإتقان أو كمّل تمرين وحل مسائل.')} action={<Button variant="tinted" onClick={openStage}>{tr('Review stages', 'راجع المراحل')}</Button>} /></Card>}

    {cur && !gatePending && t.steps.length > 0 && <ListSection header={tr('Session tasks', 'مهام الجلسة')}>
      {t.steps.map(s => <ListRow key={s.id} icon={s.complete ? 'check' : s.icon} tone={s.complete ? 'green' : 'plain'} title={s.label} subtitle={[s.total ? <Frac a={AR(s.done)} b={AR(s.total)} /> : null, s.complete ? tr('Done', 'تم') : mins(s.min)]} chevron onClick={() => start(s.id)} />)}
    </ListSection>}

    <section class="stats" aria-label={tr('Quick overview', 'نظرة سريعة')}>
      <Stat icon="clock" value={mins(t.minutes)} label={tr('Last 7 days', 'آخر 7 أيام')} />
      <Stat icon="flame" tone="orange" value={AR(t.streak)} label={tr('Day streak', t.streak === 1 ? 'يوم متتالي' : 'أيام متتالية')} />
      <Stat icon="redo" tone={reviewDue ? 'tint' : ''} value={AR(reviewDue)} label={tr('Due reviews', 'مراجعات مستحقة')} onClick={() => setUi({ screen: 'practice' })} />
    </section>

    <section class="hm-card" aria-labelledby="hm-h" data-testid="heatmap-today"><h2 id="hm-h">{tr(`Last ${AR(12)} weeks`, `آخر ${AR(12)} أسبوع`)}</h2><Heatmap state={state} now={today()} weeks={12} compact label={tr('Study heatmap for the last 12 weeks', 'خريطة المذاكرة لآخر 12 أسبوع')} /></section>

    {stage && <ListSection header={tr('Current stage', 'مرحلتك الحالية')}>
      <ListRow leading={<ProgressRing value={stage.percent / 100} size={38} stroke={5} label={tr('Stage progress', 'تقدم المرحلة')}><span class="ring-mini num">{AR(stage.percent)}</span></ProgressRing>} title={<Bx t={stage.title} />}
        subtitle={[tr(`${AR(stage.completed)} of ${AR(stage.days.length)} sessions`, `${AR(stage.completed)} من ${AR(stage.days.length)} جلسة`)]} value={stage.passed ? <Badge tone="green">{tr('Passed', 'اجتزتها')}</Badge> : gatePending ? <Badge tone="orange">{tr('Mastery', 'الإتقان')}</Badge> : null} chevron onClick={openStage} />
      {t.next && !gatePending && <ListRow icon="plan" tone="plain" title={<Bx t={t.next.title} />} subtitle={[tr('Next up', 'الجلسة بعدها'), t.nextDate ? fmtDate(t.nextDate) : null]} chevron onClick={() => setUi({ screen: 'study', viewDay: t.next.day, step: null })} />}
    </ListSection>}

    {t.doneToday.length > 0 && <ListSection header={tr(`Done today · ${mins(t.todayMinutes)}`, `خلّصت النهارده · ${mins(t.todayMinutes)}`)}>
      {t.doneToday.map(d => <ListRow key={d.id} icon="check" tone="green" title={<Bx t={d.title} />} />)}
    </ListSection>}
  </Page>;
}
