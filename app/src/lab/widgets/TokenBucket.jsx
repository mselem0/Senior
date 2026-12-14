import { useMemo, useState } from 'preact/hooks';
import { AR } from '../../lib/ui.jsx';
import { tr } from '../../lib/i18n.js';
import { Widget, Slider, Btn, Meter, useTicks } from './Shell.jsx';
import { simulate } from './bucket.js';

const W = 340, ROW = 96, PAD = 12, TOP = 18;

function Row({ y, title, rows, max, cols }) {
  const bw = W / cols;
  return <g transform={`translate(0 ${y})`}>
    <text x="2" y="10" class="tb">{title}</text>
    {rows.map((r, t) => {
      const ha = r.allowed / max * (ROW - TOP - PAD), hb = r.blocked / max * (ROW - TOP - PAD), base = ROW - PAD;
      return <g key={t}>
        {r.allowed > 0 && <rect class="bk-ok" x={t * bw + 1} y={base - ha} width={bw - 2} height={ha} rx="1.5" />}
        {r.blocked > 0 && <rect class="bk-no" x={t * bw + 1} y={base - ha - hb} width={bw - 2} height={hb} rx="1.5" />}
      </g>;
    })}
    <line class="bk-axis" x1="0" x2={W} y1={ROW - PAD + .5} y2={ROW - PAD + .5} />
  </g>;
}

export function TokenBucket() {
  const [capacity, setCapacity] = useState(10);
  const [rate, setRate] = useState(2);
  const [pattern, setPattern] = useState('steady');
  const [load, setLoad] = useState(2);
  const s = useMemo(() => simulate({ capacity, rate, pattern, load }), [capacity, rate, pattern, load]);
  const max = Math.max(1, ...s.arrivals);
  const tail = s.tb.slice(15).reduce((a, r) => a + r.allowed, 0) / 15;
  const burst = pattern === 'burst';
  const ticks = useTicks({
    a: burst && load > capacity && s.tbFirst === capacity,
    b: !burst && load > rate && tail === rate,
    c: burst && load > s.tbFirst && s.swFirst > s.tbFirst,
  });
  const summary = burst
    ? tr(
      `Burst of ${AR(load)} reqs in 1s: token bucket allowed ${AR(s.tbFirst)} (capacity = ${AR(capacity)}), while sliding window allowed ${AR(s.swFirst)} (limit ${AR(s.limit)} per ${AR(s.window)}s). Total allowed over 30s: ${AR(s.tbAllowed)} vs ${AR(s.swAllowed)}.`,
      `burst من ${AR(load)} طلب في ثانية واحدة: token bucket سمح بـ ${AR(s.tbFirst)} (الـ capacity = ${AR(capacity)})، وsliding window سمح بـ ${AR(s.swFirst)} (حد ${AR(s.limit)} طلب لكل ${AR(s.window)} ث). الإجمالي المسموح خلال 30 ث: ${AR(s.tbAllowed)} مقابل ${AR(s.swAllowed)}.`
    )
    : tr(
      `Steady load ${AR(load)} req/s: once empty, token bucket averages ${AR(+tail.toFixed(1))} req/s${load > rate ? ' (= rate)' : ' (all pass)'}. Total allowed over 30s: ${AR(s.tbAllowed)}/${AR(s.total)} vs ${AR(s.swAllowed)} for sliding window.`,
      `حمل ثابت ${AR(load)} طلب/ث: token bucket بعد ما يفضى بيسمح بمتوسط ${AR(+tail.toFixed(1))} طلب/ث${load > rate ? ' (= rate)' : ' (الكل بيعدّي)'}. الإجمالي المسموح خلال 30 ث: ${AR(s.tbAllowed)} من ${AR(s.total)} مقابل ${AR(s.swAllowed)} للـ sliding window.`
    );
  return <Widget kind="bucket"
    title={tr('Token bucket vs. Sliding window log', 'Token bucket مقابل Sliding window log')}
    intro={tr('Green is allowed, red is blocked; each column is 1 second. Sliding window limit = rate × 10 seconds.', 'الأخضر مسموح والأحمر مرفوض، كل عمود ثانية. الـ sliding window ليه حد = rate × 10 ثواني.')}
    summary={summary} ticks={ticks} challenges={[
      { id: 'a', text: tr('Pick a burst larger than capacity: first-second allowed equals capacity.', 'اختار burst بحجم أكبر من الـ capacity: المسموح في أول ثانية = الـ capacity بالظبط.') },
      { id: 'b', text: tr('Pick steady load above rate: once the bucket drains, allowed settles at rate.', 'اختار steady بحمل أكبر من الـ rate: بعد ما الـ bucket يفضى المسموح بيثبت على الـ rate.') },
      { id: 'c', text: tr('In a large burst, compare both: sliding window allows a larger burst than token bucket.', 'في burst كبير قارن الاتنين: الـ sliding window بيسمح بـ burst أكبر من token bucket.') }]}
    controls={<>
      <div class="wgt-sliders" style="width:100%">
        <Slider label="Capacity" value={capacity} min={1} max={20} onChange={setCapacity} />
        <Slider label={tr('Refill rate (req/s)', 'Refill rate (طلب/ث)')} value={rate} min={1} max={10} onChange={setRate} />
        <Slider label={burst ? tr('Burst size', 'حجم الـ burst') : tr('Requests/sec', 'الطلبات كل ثانية')} value={load} min={1} max={burst ? 60 : 20} onChange={setLoad} />
      </div>
      <Btn pressed={burst} onClick={() => { setPattern('burst'); setLoad(25); }}>Burst</Btn>
      <Btn pressed={!burst} onClick={() => { setPattern('steady'); setLoad(Math.min(load, 6)); }}>Steady</Btn>
    </>}>
    <svg class="wgt-svg" viewBox={`0 0 ${W} ${ROW * 2 + 14}`} role="img" aria-label={tr('Timeline of allowed and blocked requests for token bucket and sliding window', 'خط زمني للطلبات المسموحة والمرفوضة في الـ token bucket والـ sliding window')} focusable="false">
      <title>{tr('Allowed vs. blocked requests timeline', 'خط زمني للطلبات المسموحة والمرفوضة')}</title>
      <Row y={0} title="Token bucket" rows={s.tb} max={max} cols={30} />
      <Row y={ROW + 6} title="Sliding window" rows={s.sw} max={max} cols={30} />
      <text x="2" y={ROW * 2 + 12} class="t2">0s</text><text x={W - 2} y={ROW * 2 + 12} text-anchor="end" class="t2">30s</text>
    </svg>
    <div class="wgt-legend"><span><i class="wgt-dot" style="background:var(--green)" />{tr('Allowed', 'مسموح')}</span><span><i class="wgt-dot" style="background:var(--red)" />{tr('Blocked', 'مرفوض')}</span></div>
    <Meter label="Token bucket" value={s.tbAllowed} max={s.total} text={`${s.tbAllowed}/${s.total}`} tone="tint" />
    <Meter label="Sliding window" value={s.swAllowed} max={s.total} text={`${s.swAllowed}/${s.total}`} tone="blue" />
  </Widget>;
}
