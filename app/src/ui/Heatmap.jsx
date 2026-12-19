// Study heatmap as an SVG: 7 rows (Sun..Sat) x N week columns.
import { heatmap, cellLabel } from '../game/heatmap.js';
import { AR } from '../lib/ui.jsx';
import { isAr, tr } from '../lib/i18n.js';
import './heatmap.css';

const EN_DAYS = ['', 'M', '', 'W', '', 'F', ''];
const AR_DAYS = ['', 'ن', '', 'ر', '', 'خ', ''];

export function Heatmap({ state, now, weeks = 53, compact = false, hideSummary = false, label }) {
  const lbl = label || tr('Study heatmap', 'خريطة المذاكرة');
  const h = heatmap(state, now, weeks);
  const ar = isAr();
  const cellW = compact ? 34 : 10;
  const cellH = compact ? 15 : 10;
  const gap = compact ? 5 : 3;
  const top = compact ? 18 : 16;
  const left = compact ? (ar ? 6 : 20) : 0;
  const right = compact ? (ar ? 20 : 6) : 0;
  const stepX = cellW + gap;
  const stepY = cellH + gap;
  const width = left + weeks * stepX - gap + right;
  const height = top + 7 * stepY - gap;
  const x = col => left + (ar ? (weeks - 1 - col) : col) * stepX;
  const dayLabels = ar ? AR_DAYS : EN_DAYS;

  return <figure class={'hm' + (compact ? ' compact' : '')}>
    <svg
      class="hm-svg"
      viewBox={`0 0 ${width} ${height}`}
      style={compact ? { width: '100%' } : { width: width + 'px' }}
      role="group"
      aria-label={lbl}
      focusable="false"
    >
      {compact
        ? Array.from({ length: weeks }, (_, c) => (
            <text
              key={c}
              class={'hm-month' + (c === weeks - 1 ? ' now' : '')}
              x={x(c) + cellW / 2}
              y={11}
              text-anchor="middle"
            >
              {`W${c + 1}`}
            </text>
          ))
        : h.months.map(m => (
            <text
              key={m.month}
              class={'hm-month' + (m.month === h.current.month ? ' now' : '')}
              x={Math.min(width - 14, Math.max(14, x(m.col) + cellW / 2))}
              y={10}
              text-anchor="middle"
            >
              {m.name}
            </text>
          ))}

      {compact && dayLabels.map((dl, r) => dl && (
        <text
          key={r}
          class="hm-day"
          x={ar ? width - 5 : 4}
          y={top + r * stepY + cellH / 2 + 3.5}
          text-anchor={ar ? 'end' : 'start'}
        >
          {dl}
        </text>
      ))}

      {h.weeks.flat().filter(c => !c.future).map(c => (
        <rect
          key={c.date}
          role="img"
          aria-label={cellLabel(c)}
          class={`hm-c hm-${c.frozen && !c.active ? 'ice' : c.level}${c.today ? ' today' : ''}${c.rest ? ' rest' : ''}`}
          x={x(c.col)}
          y={top + c.row * stepY}
          width={cellW}
          height={cellH}
          rx={compact ? 3 : 2.5}
        >
          <title>{cellLabel(c)}</title>
        </rect>
      ))}
    </svg>

    <figcaption class="hm-legend">
      {!hideSummary ? (
        <span class="hm-sum">
          <b class="num">{AR(h.activeDays)}</b> {tr('active days', 'يوم نشاط')} · <b class="num">{AR(Math.round(h.totalMinutes / 60))}</b> {tr('hrs', 'ساعة')}
        </span>
      ) : (
        <span class="hm-sum" />
      )}
      <span class="hm-scale" aria-hidden="true">
        <span class="hm-scale-lbl">{tr('Less', 'أقل')}</span>
        <i class="hm-sw hm-0" />
        <i class="hm-sw hm-1" />
        <i class="hm-sw hm-2" />
        <i class="hm-sw hm-3" />
        <i class="hm-sw hm-4" />
        <span class="hm-scale-lbl">{tr('More', 'أكثر')}</span>
      </span>
      <span class="hm-ice-key">
        <i class="hm-sw hm-ice" aria-hidden="true" /> {tr('Freeze', 'تجميد')}
      </span>
    </figcaption>
  </figure>;
}
