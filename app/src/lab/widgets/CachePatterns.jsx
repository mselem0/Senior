import { useMemo, useState } from 'preact/hooks';
import { AR } from '../../lib/ui.jsx';
import { tr } from '../../lib/i18n.js';
import { Widget, Slider, Btn, useTicks, pct } from './Shell.jsx';
import { compare, simulate, STRATEGIES } from './cache.js';

const NAMES = { aside: 'Cache-aside', through: 'Write-through', back: 'Write-back' };
const W = 340, BX = 78, BW = 200;

export function CachePatterns() {
  const [strategy, setStrategy] = useState('aside');
  const [writePct, setWritePct] = useState(30);
  const [ttl, setTtl] = useState(30);
  const [invalidate, setInvalidate] = useState(false);
  const [crash, setCrash] = useState(null);
  const p = { writePct, ttl, invalidate };
  const c = useMemo(() => compare(p), [writePct, ttl, invalidate]);
  const cur = c[strategy];
  const longTtl = useMemo(() => simulate({ ...p, strategy: 'aside', ttl: 60 }), [writePct, invalidate]);
  const change = fn => v => { fn(v); setCrash(null); };
  const ticks = useTicks({
    a: strategy === 'back' && writePct >= 20 && c.back.dbWrites < c.through.dbWrites,
    b: !!crash && crash.strategy === 'back' && crash.lost > 0,
    c: strategy === 'aside' && !invalidate && ttl <= 10 && longTtl.staleReads > 0 && c.aside.staleReads < longTtl.staleReads,
  });
  const summary = tr(
    `${NAMES[strategy]}: ${AR(pct(cur.hitRatio))}% hit ratio, ${AR(cur.dbWrites)} DB writes out of ${AR(cur.writes)} writes, and ${AR(pct(cur.staleRate))}% stale reads.`
    + (strategy === 'aside' && cur.staleReads > 0 ? ' Writes only update the DB, so the cache keeps returning stale data until TTL expires.' : '')
    + (strategy === 'back' ? ` Writes are buffered: ${AR(cur.lostWrites)} writes still live only in the cache.` : '')
    + (crash ? ` If the cache crashes now: ${crash.lost > 0 ? `${AR(crash.lost)} acknowledged writes would be lost` : 'no data is lost'}.` : ''),
    `${NAMES[strategy]}: hit ratio ${AR(pct(cur.hitRatio))}%، ${AR(cur.dbWrites)} كتابة على الـ DB من ${AR(cur.writes)} كتابة، وقراءات قديمة ${AR(pct(cur.staleRate))}%.`
    + (strategy === 'aside' && cur.staleReads > 0 ? ' الكتابة بتحدّث الـ DB بس، فالـ cache بيفضل يرجّع القديم لحد ما الـ TTL ينتهي.' : '')
    + (strategy === 'back' ? ` الكتابات متأجلة: ${AR(cur.lostWrites)} كتابة لسه في الـ cache بس.` : '')
    + (crash ? ` لو الـ cache وقع الآن: ${crash.lost > 0 ? `هتضيع ${AR(crash.lost)} كتابة اتأكدت للمستخدم` : 'مفيش بيانات بتضيع'}.` : '')
  );
  const rows = [
    { k: 'hitRatio', label: 'Hit ratio %', max: 1, fmt: v => pct(v) + '%' },
    { k: 'dbWrites', label: tr('DB writes', 'كتابات الـ DB'), max: Math.max(1, ...STRATEGIES.map(s => c[s].dbWrites)), fmt: v => v },
    { k: 'staleRate', label: tr('Stale reads %', 'قراءات قديمة %'), max: Math.max(.05, ...STRATEGIES.map(s => c[s].staleRate)), fmt: v => pct(v) + '%' },
    { k: 'lostWrites', label: tr('Lost writes on crash', 'كتابات ضايعة عند crash'), max: Math.max(1, ...STRATEGIES.map(s => c[s].lostWrites)), fmt: v => v },
  ];
  const GH = 72;

  return <Widget kind="cache"
    title={tr('Cache patterns: aside, write-through, and write-back', 'Cache patterns: aside وwrite-through وwrite-back')}
    intro={tr('The exact same workload on all three patterns (300 ops with reads on popular keys). The selected pattern is highlighted.', 'نفس الطلبات بالظبط على الأنماط التلاتة (300 عملية بقراءات على مفاتيح شائعة). النمط المختار بلون كامل.')}
    summary={summary} ticks={ticks} challenges={[
      { id: 'a', text: tr('Pick write-back with 20%+ writes and compare DB writes vs write-through: fewer due to write batching.', 'اختار write-back بنسبة كتابة 20% أو أكتر وقارن كتابات الـ DB بـ write-through: أقل بسبب تجميع الكتابات.') },
      { id: 'b', text: tr('On write-back, click "Crash cache" and see which writes are lost.', 'على write-back اضغط "وقّع الـ cache" وشوف الكتابات اللي ضاعت.') },
      { id: 'c', text: tr('On cache-aside, lower TTL to 10 or below: stale reads drop.', 'على cache-aside قلّل الـ TTL إلى 10 أو أقل: القراءات القديمة تقل.') }]}
    controls={<>
      <div class="wgt-sliders" style="width:100%">
        <Slider label={tr('Write %', 'نسبة الكتابة')} value={writePct} min={0} max={100} suffix="%" onChange={change(setWritePct)} />
        <Slider label={tr('TTL (ops)', 'TTL (عمليات)')} value={ttl} min={2} max={100} onChange={change(setTtl)} />
      </div>
      {STRATEGIES.map(s => <Btn key={s} pressed={strategy === s} onClick={() => { setStrategy(s); setCrash(null); }}>{NAMES[s]}</Btn>)}
      {strategy === 'aside' && <Btn pressed={invalidate} role="switch" aria-checked={String(invalidate)} onClick={() => { setInvalidate(v => !v); setCrash(null); }}>{tr('Invalidate on write', 'امسح عند الكتابة')}</Btn>}
      <Btn class="danger" onClick={() => setCrash({ strategy, lost: cur.lostWrites })}>{tr('Crash cache', 'وقّع الـ cache')}</Btn>
    </>}>
    <svg class="wgt-svg" viewBox={`0 0 ${W} ${rows.length * GH + 4}`} role="img" aria-label={tr('Comparison of the three patterns: hit ratio, DB writes, stale reads, and lost writes', 'مقارنة الأنماط التلاتة: hit ratio وكتابات DB وقراءات قديمة وكتابات ضايعة')} focusable="false">
      <title>{tr('Cache patterns comparison', 'مقارنة أنماط الـ cache')}</title>
      {rows.map((r, ri) => <g key={r.k} transform={`translate(0 ${ri * GH})`}>
        <text x={W - 2} y="12" text-anchor="end" class="tb">{r.label}</text>
        {STRATEGIES.map((s, i) => {
          const v = c[s][r.k], w = Math.max(v ? 3 : 0, v / r.max * BW);
          return <g key={s}>
            <text x="2" y={32 + i * 19} class="t2" style="font-size:10px">{NAMES[s]}</text>
            <rect class={'ch-bar c-' + s + (s === strategy ? ' sel' : '')} x={BX} y={22 + i * 19} width={w} height="13" rx="3" />
            <text x={BX + w + 5} y={32 + i * 19} class="num" style="font-size:10px">{r.fmt(v)}</text>
          </g>;
        })}
      </g>)}
    </svg>
  </Widget>;
}
