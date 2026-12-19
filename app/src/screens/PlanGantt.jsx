// PlanGantt — horizontal block & parallel career track timeline matching the macOS redesign.
import { AR, Bx, fmtDate } from '../lib/ui.jsx';
import { isAr, tr } from '../lib/i18n.js';
import { addDays, diffDays, parse } from '../game/dates.js';
import { CAREER_START_DATE } from '../data/plan.js';

const MONTHS_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MONTHS_AR = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

export function PlanGantt({
  plan,
  dates,
  doneFn,
  current,
  career,
  now,
  selectedBlockId,
  selectedDayId,
  onSelectBlock,
  onSelectDay,
  onSelectCareer,
}) {
  const ar = isAr();
  const mainAndBuffers = plan.days || [];
  const timedDays = mainAndBuffers.filter(d => dates[d.day]);
  const allTimes = [
    ...timedDays.map(d => dates[d.day]),
    ...((career?.items || []).map(it => it.targetDate).filter(Boolean)),
  ].sort();

  const rawStart = allTimes[0] || now;
  const rawEnd = allTimes.at(-1) || now;
  // Align axis start to Sunday of first week and pad to end of last week
  const startDow = parse(rawStart).getDay();
  const axisStart = addDays(rawStart, -startDow);
  const totalSpanDays = Math.max(28, diffDays(axisStart, rawEnd) + 7);
  const weekCount = Math.max(1, Math.ceil(totalSpanDays / 7));
  const axisDays = weekCount * 7;

  const pctAt = iso => {
    if (!iso) return 0;
    return clamp((diffDays(axisStart, iso) / axisDays) * 100, 0, 100);
  };

  // Build week columns + month labels
  const weeks = [];
  let prevMonthKey = '';
  for (let w = 0; w < weekCount; w++) {
    const wDate = addDays(axisStart, w * 7);
    const mKey = wDate.slice(0, 7);
    const mIdx = Number(wDate.slice(5, 7)) - 1;
    const showMonth = mKey !== prevMonthKey;
    prevMonthKey = mKey;
    weeks.push({
      w: w + 1,
      date: wDate,
      leftPct: (w / weekCount) * 100,
      widthPct: (1 / weekCount) * 100,
      monthLabel: showMonth ? (ar ? MONTHS_AR[mIdx] : MONTHS_EN[mIdx]) : null,
    });
  }

  // Group main blocks A1..F from plan.blocks
  const dayById = new Map(mainAndBuffers.map(d => [d.id, d]));
  const blocks = (plan.blocks || []).map(blk => {
    const items = blk.ids.map(id => dayById.get(id)).filter(Boolean);
    const ds = items.map(d => dates[d.day]).filter(Boolean).sort();
    const from = ds[0] || rawStart;
    const to = ds.at(-1) || from;
    const leftPct = pctAt(from);
    const rightPct = pctAt(addDays(to, 1));
    const widthPct = Math.max(100 / weekCount * 0.9, rightPct - leftPct);
    const completed = items.filter(doneFn).length;
    const isCurrent = Boolean(current && items.some(d => d.id === current.id));
    const stageId = items[0]?.stageId || null;
    return {
      ...blk,
      items,
      from,
      to,
      leftPct,
      widthPct: Math.min(100 - leftPct, widthPct),
      completed,
      total: items.length,
      isCurrent,
      stageId,
    };
  });

  // Buffer days B1..B14
  const buffers = mainAndBuffers.filter(d => d.isBuffer).map(b => {
    const iso = dates[b.day];
    return {
      day: b,
      date: iso,
      pct: pctAt(iso),
      done: doneFn(b),
      isCurrent: current?.id === b.id,
      isSelected: selectedDayId === b.id,
    };
  });

  // Vertical Today marker (if within range)
  const todayInBounds = now >= axisStart && now <= addDays(axisStart, axisDays);
  const todayPct = pctAt(now);

  // Career track items C1..C19
  const careerItems = (career?.items || []).map(it => ({
    ...it,
    pct: pctAt(it.targetDate),
    isSelected: selectedDayId === it.day.id,
  }));
  const appsStartPct = pctAt(CAREER_START_DATE);

  const spanFmt = iso => {
    const m = fmtDate(iso, { month: 'short' });
    const yr = String(iso || '').slice(2, 4);
    return yr ? `${m} '${yr}` : m;
  };
  const spanText = `${spanFmt(rawStart)} ${ar ? 'إلى' : '–'} ${spanFmt(rawEnd)}`;

  return (
    <div class="gantt-wrap" data-testid="plan-gantt">
      <div class="gantt-title-row">
        <h2 class="gantt-range"><bdi dir={ar ? 'rtl' : 'ltr'}>{spanText}</bdi></h2>
        <div class="gantt-legend">
          <span class="gl-item"><i class="gl-dot is-current" />{tr('Active Block', 'البلوك الحالي')}</span>
          <span class="gl-item"><i class="gl-dia" />{tr('Buffer (B1–B14)', 'مراجعة وتعويض')}</span>
          <span class="gl-item"><i class="gl-dot is-career" />{tr('Career Track (Sats)', 'المسار المهني (السبت)')}</span>
        </div>
      </div>

      <div class="gantt-scroll">
        <div class="gantt-board">
          {/* Month + Week Header */}
          <div class="gantt-header">
            <div class="gantt-months">
              {weeks.map(wk => (
                <div
                  key={wk.w}
                  class="gantt-col-head"
                  style={{ width: `${wk.widthPct}%` }}
                >
                  <span class="gantt-m">{wk.monthLabel || '\u00A0'}</span>
                  <span class="gantt-w num">{`W${AR(wk.w)}`}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Gridlines + Today line + Bars */}
          <div class="gantt-rows">
            {/* Vertical gridlines */}
            <div class="gantt-gridlines" aria-hidden="true">
              {weeks.map(wk => (
                <div key={wk.w} class="gantt-gridline" style={{ width: `${wk.widthPct}%` }} />
              ))}
              {todayInBounds && (
                <div class="gantt-today-line" style={{ insetInlineStart: `${todayPct}%` }}>
                  <span class="gantt-today-lbl">{tr('Today', 'اليوم')}</span>
                </div>
              )}
            </div>

            {/* Block Swimlanes A1..F */}
            <div class="gantt-lanes">
              {blocks.map(blk => {
                const isSel = selectedBlockId === blk.id;
                return (
                  <div key={blk.id} class="gantt-lane">
                    <button
                      type="button"
                      data-block={blk.id}
                      class={
                        'gantt-bar' +
                        (isSel ? ' is-selected' : '') +
                        (blk.isCurrent ? ' is-current' : '') +
                        (blk.completed === blk.total && blk.total > 0 ? ' is-done' : '')
                      }
                      style={{
                        insetInlineStart: `${blk.leftPct}%`,
                        width: `${blk.widthPct}%`,
                      }}
                      onClick={() => onSelectBlock(blk)}
                      title={`${blk.id}: ${ar ? (blk.labelAr || blk.label) : blk.label} (${blk.completed}/${blk.total})`}
                    >
                      <span class="gantt-bar-lbl">
                        <bdi dir="ltr">{`${blk.id}: ${ar ? (blk.labelAr || blk.label) : blk.label}`}</bdi>
                      </span>
                      {blk.widthPct >= 10 && (
                        <span class="gantt-bar-count num">{`${AR(blk.completed)}/${AR(blk.total)}`}</span>
                      )}
                    </button>
                  </div>
                );
              })}

              {buffers.length > 0 && (
                <div class="gantt-lane is-buffers">
                  <div class="gantt-buffer-row" aria-label={tr('Buffer checkpoints', 'أيام المراجعة والتعويض')}>
                    <div class="gantt-buffer-rail" aria-hidden="true" />
                    {buffers.map(bf => (
                      <button
                        key={bf.day.id}
                        type="button"
                        class={
                          'gantt-buf-node' +
                          (bf.done ? ' is-done' : '') +
                          (bf.isCurrent ? ' is-current' : '') +
                          (bf.isSelected ? ' is-selected' : '')
                        }
                        style={{ insetInlineStart: `${bf.pct}%` }}
                        onClick={() => onSelectDay(bf.day)}
                        title={`${bf.day.title} · ${bf.date ? fmtDate(bf.date, { month: 'short', day: 'numeric' }) : ''}`}
                      >
                        <span class="gantt-buf-diamond" aria-hidden="true" />
                        <span class="gantt-buf-txt num">{`B${AR(bf.day.bufferIndex)}`}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Parallel Career Track Swimlane */}
            {careerItems.length > 0 && (
              <div class="gantt-career-lane" data-testid="plan-career-track">
                <div class="gantt-career-head">
                  <button type="button" class="gantt-career-title" onClick={onSelectCareer}>
                    {tr('Parallel Career Track (Saturdays)', 'المسار المهني الموازي (أيام السبت)')}
                    <span class="gantt-career-count num">{`${AR(career.completed)}/${AR(career.total)}`}</span>
                  </button>
                </div>
                <div class="gantt-career-track">
                  <div class="gantt-career-rail" aria-hidden="true" />
                  {careerItems.map(it => (
                    <button
                      key={it.day.id}
                      type="button"
                      data-career-id={it.day.id}
                      class={
                        'gantt-career-node' +
                        (it.done ? ' is-done' : '') +
                        (it.overdue ? ' is-overdue' : '') +
                        (it.isSelected ? ' is-selected' : '')
                      }
                      style={{ insetInlineStart: `${it.pct}%` }}
                      onClick={() => onSelectDay(it.day)}
                      title={`C${it.day.careerIndex}: ${it.day.title} (${fmtDate(it.targetDate, { month: 'short', day: 'numeric' })})`}
                    >
                      <span class="gantt-career-dot" aria-hidden="true" />
                      <span class="gantt-career-lbl num">{`C${AR(it.day.careerIndex)}`}</span>
                    </button>
                  ))}
                  <div class="gantt-milestone-flag" style={{ insetInlineStart: `${appsStartPct}%` }}>
                    <span aria-hidden="true">⚑</span>{' '}
                    <span>{tr('Apr 3: Applications Start', '٣ أبريل: بداية التقديم')}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
