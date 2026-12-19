// Today — 12-column editorial macOS Bento Grid.
import { useStore, setUi, update } from '../sync/store.js';
import { PLAN } from '../lib/game.js';
import { todaySummary, setCareerTargets, setCareerWeek, careerTaskLabel } from '../game/views.js';
import { dueReviews } from '../game/fsrs.js';
import { lessonDays } from '../data/plan.js';
import { AR, Bx, Icon, fmtDate, mins } from '../lib/ui.jsx';
import { dir, isAr, tr } from '../lib/i18n.js';
import { locDay, locStage } from '../data/i18n/localize.js';
import { Page, Button, EmptyState } from '../ui/index.js';
import { openAccount } from '../ui/router.js';
import { Heatmap } from '../ui/Heatmap.jsx';
import { today } from '../game/dates.js';
import '../ui/today.css';

const findBlockFor = day => {
  if (!day || !PLAN.blocks) return null;
  return PLAN.blocks.find(b => b.ids.includes(day.id)) || null;
};

export function Today() {
  const state = useStore();
  const t = todaySummary(PLAN, state);
  const cur = locDay(t.cur);
  const stage = locStage(t.stage);
  const gatePending = t.gatePending;
  const reviewDue = dueReviews(state, PLAN).length;
  const openStage = () => setUi({ screen: 'plan', stage: stage?.id });
  const start = (step = null) => cur && setUi({ screen: 'study', viewDay: cur.day, step });
  const goal = cur?.lesson?.goal || (cur?.focus || []).slice(0, 2).join(' — ');
  const cw = t.career;
  const cTask = cw?.thisWeekTask;
  const bumpWeek = (k, d) => update(st => setCareerWeek(st, cw.weekKey, { [k]: Math.max(0, (cw.week[k] || 0) + d) }));
  const editTarget = (k, v) => update(st => setCareerTargets(st, { [k]: Math.max(0, parseInt(v, 10) || 0) }));

  const block = findBlockFor(t.cur);
  const sessionIdx = t.cur ? PLAN.days.indexOf(t.cur) + 1 : 0;
  const totalSessions = PLAN.days.length;
  const coreMain = lessonDays(PLAN);
  const lastMain = coreMain.at(-1);
  const projectedFinish = lastMain ? t.dates[lastMain.day] : null;
  const stagePct = stage && stage.days.length ? Math.round((stage.completed / stage.days.length) * 100) : 0;

  return <Page title={tr('Today', 'اليوم')} full onAvatar={openAccount} data-testid="today">
    <div class="today-bento">
      {/* Row 1, Left (8 cols): Hero Session */}
      {cur && !gatePending ? (
        <section class="bento-card bento-hero" data-testid="current-session" aria-label={tr('Your next session', 'جلستك التالية')}>
          <div class="bento-hero-top">
            <p class="hero-kicker">
              <bdi dir={dir()}>
                <time>{fmtDate(t.dates[cur.day], { weekday: 'long', month: 'short', day: 'numeric' })}</time>
              </bdi>
              {block && <>
                <span class="dot-sep" aria-hidden="true">·</span>
                <bdi dir="ltr">{`${tr('BLOCK', 'بلوك')} ${block.id}: ${isAr() ? (block.labelAr || block.label) : block.label}`}</bdi>
              </>}
              {sessionIdx > 0 && <>
                <span class="dot-sep" aria-hidden="true">·</span>
                <span>{tr(`SESSION ${AR(sessionIdx)} OF ${AR(totalSessions)}`, `جلسة ${AR(sessionIdx)} من ${AR(totalSessions)}`)}</span>
              </>}
            </p>
            <span class="hero-progress-pill num" title={tr('Session checklist progress', 'تقدم خطوات الجلسة')}>
              <bdi dir="ltr">{`${AR(t.doneTasks)}/${AR(t.totalTasks)}`}</bdi>{' · '}<bdi dir={dir()}>{mins(t.totalMinutes)}</bdi>
            </span>
          </div>

          <h2 class="hero-title editorial"><Bx t={cur.title} /></h2>
          {goal && <p class="hero-goal"><Bx t={goal} /></p>}

          {t.steps.length > 0 && (
            <div class="hero-steps-strip" role="group" aria-label={tr('Session steps', 'خطوات الجلسة')}>
              {t.steps.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  class={'hero-step-btn' + (s.complete ? ' is-done' : '')}
                  onClick={() => start(s.id)}
                >
                  <span class="step-check" aria-hidden="true">
                    <Icon name={s.complete ? 'check' : 'circle'} size={14} />
                  </span>
                  <span class="step-name">{`${AR(idx + 1)}. ${s.label}`}</span>
                  <span class="step-meta num">
                    {s.total ? `${AR(s.done)}/${AR(s.total)}` : mins(s.min)}
                  </span>
                </button>
              ))}
            </div>
          )}

          <div class="hero-actions">
            <Button variant="primary" size="lg" onClick={() => start()}>
              <span>{t.started ? tr('Continue Session', 'كمّل الجلسة') : tr('Start Session', 'ابدأ الجلسة')}</span>
              <span aria-hidden="true">{isAr() ? '←' : '→'}</span>
            </Button>
            {stage && (
              <span class="hero-stage-link">
                <button type="button" class="link-quiet" onClick={openStage}>
                  <Bx t={stage.title} />
                </button>
              </span>
            )}
          </div>
        </section>
      ) : cur ? (
        <section class="bento-card bento-hero" data-testid="current-session">
          <p class="hero-kicker">{tr('STAGE MASTERY GATE', 'اختبار إتقان المرحلة')}</p>
          <h2 class="hero-title editorial">{tr('Stage mastery check ready', 'اختبار إتقان المرحلة جاهز')}</h2>
          <p class="hero-goal">
            {isAr()
              ? <>خلّصت جلسات «<Bx t={stage?.title} />». سجّل دليلك على معايير الإتقان عشان تعدّي للمرحلة اللي بعدها.</>
              : <>You finished the sessions for "<Bx t={stage?.title} />". Record your evidence against the mastery criteria to advance.</>}
          </p>
          <div class="hero-actions">
            <Button variant="primary" size="lg" onClick={openStage}>
              {tr('Open Mastery Check', 'افتح اختبار الإتقان')} {isAr() ? '←' : '→'}
            </Button>
          </div>
        </section>
      ) : (
        <section class="bento-card bento-hero" data-testid="current-session">
          <EmptyState
            icon="trophy"
            title={tr('Plan completed', 'أنهيت جلسات الخطة')}
            text={tr('Review mastery stages or continue practicing and solving problems.', 'راجع مراحل الإتقان أو كمّل تمرين وحل مسائل.')}
            action={<Button variant="secondary" onClick={openStage}>{tr('Review Stages', 'راجع المراحل')}</Button>}
          />
        </section>
      )}

      {/* Row 1, Right (4 cols): Agenda & Tasks */}
      <aside class="bento-card bento-agenda" aria-label={tr('Agenda & Tasks', 'الأجندة والمهام')}>
        <h3 class="bento-kicker">{tr('AGENDA & TASKS', 'الأجندة والمهام')}</h3>

        {cTask ? (
          <div class={'agenda-box' + (cTask.overdue ? ' is-overdue' : '')} data-testid="career-week-task">
            <div class="agenda-box-copy">
              <div class="agenda-sub">
                <span>{careerTaskLabel(cTask)}</span>
                {cTask.overdue && <span class="agenda-badge is-warn">{tr('Overdue', 'متأخرة')}</span>}
              </div>
              <div class="agenda-title"><Bx t={cTask.day.title} /></div>
              <div class="agenda-meta num">
                {fmtDate(cTask.targetDate, { weekday: 'short', month: 'short', day: 'numeric' })} · {`C${AR(cTask.day.careerIndex)}/${AR(cw.total)}`}
              </div>
            </div>
            <Button
              size="sm"
              variant="secondary"
              onClick={() => setUi({ screen: 'study', viewDay: cTask.day.day, step: null })}
            >
              {tr('Open', 'افتح')} {isAr() ? '←' : '→'}
            </Button>
          </div>
        ) : (
          <div class="agenda-box">
            <div class="agenda-box-copy">
              <div class="agenda-sub">{tr('Career track', 'المسار المهني')}</div>
              <div class="agenda-title">{tr('All career tasks completed', 'أنهيت كل مهام المسار المهني')}</div>
            </div>
            <Button size="sm" variant="secondary" onClick={() => setUi({ screen: 'interview' })}>
              {tr('Review', 'مراجعة')}
            </Button>
          </div>
        )}

        <button type="button" class="agenda-box is-btn" onClick={() => setUi({ screen: 'practice' })}>
          <div class="agenda-box-copy">
            <div class="agenda-sub">{tr('Due FSRS Reviews', 'مراجعات FSRS المستحقة')}</div>
            <div class="agenda-title num">
              {reviewDue === 0
                ? tr('0 due today', '0 مستحقة اليوم')
                : tr(`${AR(reviewDue)} due today`, `${AR(reviewDue)} مستحقة اليوم`)}
            </div>
          </div>
          <span class={'agenda-status-icon' + (reviewDue === 0 ? ' is-ok' : ' is-due')} aria-hidden="true">
            <Icon name={reviewDue === 0 ? 'check' : 'redo'} size={15} />
          </span>
        </button>

        <div
          class="agenda-metrics"
          data-testid={cw?.jobSearchActive ? 'career-weekly-checklist' : 'career-metrics-summary'}
          aria-label={tr('Weekly job-search metrics', 'مؤشرات التقديم الأسبوعية')}
        >
          {[
            ['apps', tr('Applications', 'التقديمات')],
            ['mocks', tr('Mocks', 'المقابلات')],
            ['followups', tr('Follow-ups', 'المتابعات')],
          ].map(([k, label]) => (
            <div key={k} class="agenda-metric">
              <span class="am-label">{label}</span>
              <div class="am-val-row">
                {cw?.jobSearchActive && (
                  <button
                    type="button"
                    class="am-step"
                    aria-label={`-1 ${label}`}
                    onClick={() => bumpWeek(k, -1)}
                  >−</button>
                )}
                <span class="am-val num" dir="ltr">
                  <b>{AR(cw?.week?.[k] || 0)}</b>
                  <span class="am-slash">/</span>
                  {cw?.jobSearchActive ? (
                    <input
                      class="am-target num"
                      type="number"
                      min="0"
                      max="99"
                      aria-label={tr(`Target ${label}`, `هدف ${label}`)}
                      value={cw.targets[k]}
                      onInput={e => editTarget(k, e.currentTarget.value)}
                    />
                  ) : (
                    <span>{AR(cw?.targets?.[k] ?? 0)}</span>
                  )}
                </span>
                {cw?.jobSearchActive && (
                  <button
                    type="button"
                    class="am-step"
                    aria-label={`+1 ${label}`}
                    onClick={() => bumpWeek(k, 1)}
                  >+</button>
                )}
              </div>
            </div>
          ))}
        </div>
      </aside>

      {/* Row 2, Left (7 cols): Study Consistency Heatmap */}
      <section class="bento-card bento-heatmap" aria-labelledby="hm-h" data-testid="heatmap-today">
        <div class="hm-head">
          <h2 id="hm-h">{tr(`Study Consistency · Last ${AR(12)} Weeks`, `انتظام المذاكرة · آخر ${AR(12)} أسبوع`)}</h2>
          <div class="hm-stats-inline num">
            <span>{tr('Streak', 'سلسلة')} <b>{AR(t.streak)}{tr('d', 'ي')}</b></span>
            <span class="dot-sep" aria-hidden="true">·</span>
            <span>{tr('7d Time', 'آخر ٧ أيام')} <b>{mins(t.minutes)}</b></span>
            <span class="dot-sep" aria-hidden="true">·</span>
            <button type="button" class="link-quiet" onClick={() => setUi({ screen: 'practice' })}>
              {tr('Mastered', 'متقنة')} <b>{AR(t.mastered)}</b>
            </button>
          </div>
        </div>
        <Heatmap
          state={state}
          now={today()}
          weeks={12}
          compact
          hideSummary
          label={tr('Study heatmap for the last 12 weeks', 'خريطة المذاكرة لآخر 12 أسبوع')}
        />
      </section>

      {/* Row 2, Right (5 cols): Current Stage */}
      <section class="bento-card bento-stage" aria-label={tr('Current stage', 'مرحلتك الحالية')}>
        {stage ? (
          <>
            <div class="stage-head">
              <h2 class="stage-title">
                <span>{tr('Current Stage:', 'المرحلة الحالية:')}</span>{' '}
                <Bx t={stage.title} />
              </h2>
              <span class="stage-ratio num">
                {`(${AR(stage.completed)} / ${AR(stage.days.length)} ${tr('sessions', 'جلسة')})`}
              </span>
            </div>

            <div class="stage-bar" role="progressbar" aria-valuenow={stagePct} aria-valuemin="0" aria-valuemax="100">
              <div class="stage-bar-fill" style={{ width: `${stagePct}%` }} />
            </div>

            <div class="stage-details">
              {t.next && !gatePending && (
                <button
                  type="button"
                  class="stage-next-btn"
                  onClick={() => setUi({ screen: 'study', viewDay: t.next.day, step: null })}
                >
                  <span class="stage-detail-lbl">{tr('Next up:', 'التالية:')}</span>
                  <span class="stage-detail-val"><Bx t={t.next.title} /></span>
                </button>
              )}
              {projectedFinish && (
                <div class="stage-finish-row">
                  <Icon name="plan" size={14} />
                  <span>{tr('Projected Finish:', 'الانتهاء المتوقع:')}</span>
                  <b class="num">{fmtDate(projectedFinish, { month: 'short', day: 'numeric', year: 'numeric' })}</b>
                </div>
              )}
              {t.doneToday.length > 0 && (
                <div class="stage-finish-row is-done">
                  <Icon name="check" size={14} />
                  <span>{tr(`Done today: ${AR(t.doneToday.length)} · ${mins(t.todayMinutes)}`, `أُنجز اليوم: ${AR(t.doneToday.length)} · ${mins(t.todayMinutes)}`)}</span>
                </div>
              )}
            </div>

            <div class="stage-foot">
              <button type="button" class="stage-plan-link" onClick={openStage}>
                {tr('Open stage in Plan', 'افتح المرحلة في الخطة')} {isAr() ? '←' : '→'}
              </button>
              <span class="stage-count-chip num">
                {tr(`${AR(t.completedSessions)}/${AR(coreMain.length)} core done`, `أنجزت ${AR(t.completedSessions)}/${AR(coreMain.length)} أساسية`)}
              </span>
            </div>
          </>
        ) : (
          <EmptyState icon="trophy" title={tr('All stages complete', 'جميع المراحل مكتملة')} />
        )}
      </section>
    </div>
  </Page>;
}
