// System Design lab: a free simulator (palette, params, play/pause/step/speed, metrics, chaos, design check, save/load/export)
// and the scale ladder list. Route: #/practice/lab (+ /ladder/<caseId>). Loaded lazily from Practice.
import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { useStore, ui, setUi, update } from '../sync/store.js';
import { Page, Card, Button, ListSection, ListRow, Sheet, SegmentedControl, EmptyState, RouteView, Bx, Badge } from '../ui/index.js';
import { BackButton } from '../ui/components.jsx';
import { Field, FieldGroup, Menu } from '../ui/extra.jsx';
import { goBack, openAccount } from '../ui/router.js';
import { toast } from '../lib/ui.jsx';
import { isAr, tr } from '../lib/i18n.js';
import { NODE_TYPES, graphCost } from '../lab/sim/model.js';
import { autoLayout } from '../ai/diagram.js';
import { checkDesign } from '../lab/sim/rules.js';
import { Canvas, Glyph, useSimLoop } from '../lab/sim/Canvas.jsx';
import { CASES, TEMPLATES, sanitizeGraph, MAX_NODES } from '../lab/ladder/cases.js';
import { Ladder } from '../lab/ladder/Ladder.jsx';
import { Estimate } from '../lab/estimate/Estimate.jsx';
import '../ui/lab.css';

// The working design lives at module level so it survives opening a ladder case and coming back.
let draft = null, tabMem = 'sim';
const fresh = () => ({ graph: structuredClone(TEMPLATES[0].graph), chaos: {} });
/** Copy a graph into the free simulator (used by the ladder's "open in simulator"). */
export function openInSim(graph) { draft = { graph: structuredClone(graph), chaos: {} }; tabMem = 'sim'; }

const metaFor = k => ({
  qps: [tr('req/s', 'طلب/ثانية'), 0, 50000, 10],
  readRatio: [tr('Read ratio', 'نسبة القراءة'), 0, 1, 0.05],
  hitRatio: [tr('Hit ratio', 'نسبة الإصابة (hit)'), 0, 1, 0.05],
  ms: [tr('Latency (ms)', 'الزمن (ms)'), 0, 1000, 1],
  capacityRps: [tr('Capacity (req/s)', 'السعة (طلب/ثانية)'), 10, 50000, 10],
  instances: [tr('Instances', 'عدد النسخ'), 1, 50, 1],
  readMs: [tr('Read latency (ms)', 'زمن القراءة (ms)'), 0, 500, 1],
  writeMs: [tr('Write latency (ms)', 'زمن الكتابة (ms)'), 0, 500, 1],
  capacity: [tr('Queue capacity', 'سعة الطابور'), 100, 100000, 100],
  limitRps: [tr('Limit (req/s)', 'الحد (طلب/ثانية)'), 10, 50000, 10],
}[k]);
const enumFor = k => ({
  algo: [tr('Algorithm', 'الخوارزمية'), [['rr', tr('Round robin', 'بالتناوب (round robin)')], ['least', tr('Least connections', 'الأقل ازدحامًا')]]],
  role: [tr('Role', 'الدور'), [['primary', tr('Primary', 'رئيسية (primary)')], ['replica', tr('Read replica', 'نسخة قراءة (replica)')]]],
}[k]);
const LAYER = { client: 0, cdn: 1, ratelimiter: 1, lb: 2, app: 3, cache: 4, queue: 4, worker: 5, db: 6, store: 6 };
const nodeName = (g, id) => g.nodes.find(n => n.id === id)?.label || id;
const pct = v => Math.round((v || 0) * 100);

function freeSpot(graph, type, id) {
  const taken = (x, y) => graph.nodes.some(n => Math.abs(n.x - x) < 150 && Math.abs(n.y - y) < 64);
  const laid = autoLayout({ nodes: [...graph.nodes, { id, type, params: {}, x: 0, y: 0 }], edges: [] }).nodes.find(n => n.id === id); // compact: only the layers in use become columns
  if (laid && !taken(laid.x, laid.y)) return { x: laid.x, y: laid.y };
  for (let c = LAYER[type] ?? 0; c < 12; c++) for (let r = 0; r < 8; r++) { const x = 40 + c * 180, y = 40 + r * 90; if (!taken(x, y)) return { x, y }; }
  return { x: 40, y: 40 };
}
const newId = (graph, type) => { let i = 1; while (graph.nodes.some(n => n.id === type + i)) i++; return type + i; };

function useWide() {
  const q = () => typeof matchMedia === 'function' && matchMedia('(min-width:1000px)').matches, [w, setW] = useState(q);
  useEffect(() => { const m = matchMedia('(min-width:1000px)'), f = () => setW(q()); m.addEventListener('change', f); return () => m.removeEventListener('change', f); }, []);
  return w;
}

function Palette({ onPick, graph }) {
  const full = graph.nodes.length >= MAX_NODES;
  return <ul class="lab-pal" aria-label={tr('System components', 'مكوّنات النظام')}>{Object.entries(NODE_TYPES).filter(([t]) => t !== 'client' || !graph.nodes.some(n => n.type === 'client')).map(([t, d]) => <li key={t}>
    <button type="button" class="lab-pal-it" disabled={full} onClick={() => onPick(t)}><span class="lab-pal-g"><Glyph type={t} size={22} /></span><span class="lab-pal-t"><b>{tr(d.en, d.ar)}</b><small>{isAr() ? <><Bx t={d.en} /> · <Bx t={'$' + d.cost} /></> : <Bx t={`$${d.cost}/mo`} />}</small></span></button>
  </li>)}</ul>;
}

function ParamSheet({ node, graph, onChange, onClose, onKill, killed }) {
  const T = NODE_TYPES[node.type], vals = { ...T.params, ...node.params };
  const setP = (k, v) => onChange({ ...graph, nodes: graph.nodes.map(n => (n.id === node.id ? { ...n, params: { ...n.params, [k]: v } } : n)) });
  const outs = graph.edges.filter(e => e.from === node.id), ins = graph.edges.filter(e => e.to === node.id);
  const outArr = isAr() ? '← ' : '→ ', inArr = isAr() ? '→ ' : '← ';
  return <>
    <Field label={tr('Name', 'الاسم')}><input class="fld-input" value={node.label || ''} maxLength={40} onInput={e => onChange({ ...graph, nodes: graph.nodes.map(n => (n.id === node.id ? { ...n, label: e.currentTarget.value } : n)) })} /></Field>
    {Object.keys(T.params).map(k => {
      const enu = enumFor(k);
      if (enu) return <Field key={k} label={enu[0]}><select class="fld-input" value={vals[k]} onChange={e => setP(k, e.currentTarget.value)}>{enu[1].map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></Field>;
      const [lab, min, max, step] = metaFor(k) || [k, 0, 1e5, 1];
      return <Field key={k} label={<Bx t={lab} />}>
        <span class="lab-num"><input type="range" aria-label={lab} min={min} max={Math.max(max, vals[k])} step={step} value={vals[k]} onInput={e => setP(k, +e.currentTarget.value)} />
          <input type="number" class="fld-input" inputMode="decimal" aria-label={lab} min={min} step={step} value={vals[k]} onInput={e => { const v = parseFloat(e.currentTarget.value); if (Number.isFinite(v)) setP(k, Math.max(min, v)); }} /></span>
      </Field>;
    })}
    <FieldGroup label={tr('Connections', 'الوصلات')}>
      {!outs.length && !ins.length && <small class="fld-hint">{tr('No connections yet. Use "Connect" mode on the canvas.', 'مفيش وصلات. استخدم وضع "وصّل" على اللوحة.')}</small>}
      <ul class="lab-links">{outs.map(e => <li key={'o' + e.to}><span>{outArr}<Bx t={nodeName(graph, e.to)} /></span><button type="button" class="lab-x" aria-label={tr(`Delete connection to ${nodeName(graph, e.to)}`, `احذف الوصلة إلى ${nodeName(graph, e.to)}`)} onClick={() => onChange({ ...graph, edges: graph.edges.filter(x => x !== e) })}>{tr('Delete', 'حذف')}</button></li>)}
        {ins.map(e => <li key={'i' + e.from}><span>{inArr}<Bx t={nodeName(graph, e.from)} /></span><button type="button" class="lab-x" aria-label={tr(`Delete connection from ${nodeName(graph, e.from)}`, `احذف الوصلة من ${nodeName(graph, e.from)}`)} onClick={() => onChange({ ...graph, edges: graph.edges.filter(x => x !== e) })}>{tr('Delete', 'حذف')}</button></li>)}</ul>
    </FieldGroup>
    <div class="lab-bar">
      {node.type !== 'client' && <Button variant="tinted" icon="bolt" onClick={onKill}>{killed ? tr('Recover node', 'شغّل العقدة تاني') : tr('Kill node', 'وقّع العقدة')}</Button>}
      <Button variant="tinted" tone="red" icon="trash" onClick={() => { onChange({ nodes: graph.nodes.filter(n => n.id !== node.id), edges: graph.edges.filter(e => e.from !== node.id && e.to !== node.id) }); onClose(); }}>{tr('Delete node', 'احذف العقدة')}</Button>
    </div>
  </>;
}

function Metrics({ m, graph }) {
  const cost = graphCost(graph), tile = (k, v, tone) => <div class={'lab-tile' + (tone ? ' ' + tone : '')} key={k}><dt>{k}</dt><dd class="num">{v}</dd></div>;
  const err = pct(m?.errorRate), bn = m?.bottleneck;
  return <dl class="lab-metrics" aria-label={tr('System metrics', 'مقاييس النظام')}>
    {tile('p50', <Bx t={`${m ? Math.round(m.p50) : 0} ms`} />)}
    {tile('p99', <Bx t={`${m ? Math.round(m.p99) : 0} ms`} />, m && m.p99 > 500 ? 'warn' : '')}
    {tile('rps', <Bx t={`${m ? Math.round(m.throughput) : 0}/s`} />)}
    {tile(tr('Errors', 'الأخطاء'), <Bx t={`${err}%`} />, err >= 5 ? 'bad' : err > 0 ? 'warn' : '')}
    {tile(tr('Cost', 'التكلفة'), <><Bx t={'$' + cost} /> <small>{tr('/mo', '/شهر')}</small></>)}
    {tile(tr('Bottleneck', 'عنق الزجاجة'), bn ? <Bx t={nodeName(graph, bn)} /> : '—', bn && (m.nodes[bn]?.util || 0) > 0.9 ? 'bad' : '')}
  </dl>;
}

function SimTab() {
  const state = useStore(), wide = useWide();
  const [, bump] = useState(0), cur = (draft ||= fresh());
  const [running, setRunning] = useState(true), [speed, setSpeed] = useState(1), [selected, setSelected] = useState(null), [connect, setConnect] = useState(false);
  const [sheet, setSheet] = useState(null), [fitKey, setFitKey] = useState(0), [issues, setIssues] = useState(null), [name, setName] = useState(''), [importText, setImportText] = useState('');
  const graph = cur.graph, chaos = cur.chaos;
  const setGraph = g => { draft.graph = g; setIssues(null); bump(x => x + 1); };
  const setChaos = c => { draft.chaos = c; bump(x => x + 1); };
  const sim = useSimLoop(graph, { chaos, running, speed });
  const sel = graph.nodes.find(n => n.id === selected) || null, sig = useMemo(() => JSON.stringify([graph.nodes.map(n => [n.id, n.params]), graph.edges]), [graph]);
  const hl = issues && issues.sig === sig ? issues.list.filter(i => i.nodeId) : [];
  const load = g => { draft.graph = g; draft.chaos = {}; setSelected(null); setIssues(null); setFitKey(k => k + 1); bump(x => x + 1); };

  const add = type => {
    const id = newId(graph, type), p = freeSpot(graph, type, id);
    setGraph({ ...graph, nodes: [...graph.nodes, { id, type, label: tr(NODE_TYPES[type].en, NODE_TYPES[type].ar), params: {}, ...p }] }); setSelected(id); setSheet(null);
  };
  const killSel = () => {
    const id = sel?.id; if (!id) { toast('👆', tr('Select a node first', 'اختار عقدة الأول')); return; }
    const k = chaos.kill || []; setChaos({ ...chaos, kill: k.includes(id) ? k.filter(x => x !== id) : [...k, id] });
  };
  const spikeId = sel && sel.type !== 'client' ? sel.id : graph.nodes.find(n => n.type === 'db')?.id;
  const chaosItems = [
    { label: sel ? <>{tr('Kill ', 'وقّع ')}<Bx t={nodeName(graph, sel.id)} /></> : tr('Kill selected node', 'وقّع العقدة المختارة'), icon: 'bolt', checked: sel && (chaos.kill || []).includes(sel.id), onClick: killSel },
    { label: <>{tr('Add latency ', 'زيادة زمن الاستجابة ')}<Bx t="+200ms" /></>, icon: 'clock', checked: Boolean(chaos.spike), onClick: () => { if (chaos.spike) { const { spike, ...r } = chaos; setChaos(r); } else if (spikeId) setChaos({ ...chaos, spike: { id: spikeId, ms: 200 } }); else toast('👆', tr('No node to slow down', 'مفيش عقدة تتبطّأ')); } },
    { label: <>{tr('Traffic spike ', 'ذروة حمل ')}<Bx t="×10" /></>, icon: 'chart', checked: (chaos.surge || 1) > 1, onClick: () => { if ((chaos.surge || 1) > 1) { const { surge, ...r } = chaos; setChaos(r); } else setChaos({ ...chaos, surge: 10 }); } },
    { label: <><Bx t="DB" /> {tr('read-only', 'للقراءة فقط')}</>, icon: 'pen', checked: Boolean(chaos.dbReadOnly), onClick: () => { if (chaos.dbReadOnly) { const { dbReadOnly, ...r } = chaos; setChaos(r); } else setChaos({ ...chaos, dbReadOnly: true }); } },
    { sep: true }, { label: tr('Reset everything to normal', 'رجّع كل حاجة لطبيعتها'), icon: 'redo', onClick: () => setChaos({}) },
  ];
  const chaosOn = [
    ...(chaos.kill || []).map(id => tr('Down: ', 'واقع: ') + nodeName(graph, id)),
    chaos.spike && tr('+200ms latency', 'زمن +200ms'),
    (chaos.surge || 1) > 1 && tr('10x load', 'حمل ×10'),
    chaos.dbReadOnly && tr('DB read-only', 'DB للقراءة فقط'),
  ].filter(Boolean);

  const check = () => { const list = checkDesign(graph, sim.metrics, { surge: (chaos.surge || 1) > 1 }); setIssues({ sig, list }); };
  const save = () => {
    const nm = name.trim() || tr('Design ', 'تصميم ') + new Date().toLocaleDateString('en-GB'), id = 'd' + Date.now().toString(36);
    update(st => { (st.lab ||= { designs: {} }).designs[id] = { id, name: nm.slice(0, 60), graph: structuredClone(graph), u: Date.now() }; });
    setName(''); toast('💾', tr('Design saved', 'اتحفظ التصميم'), nm);
  };
  const designs = Object.values(state.lab?.designs || {}).filter(d => !d.deleted && d.graph).sort((a, b) => (b.u || 0) - (a.u || 0));
  const remove = d => update(st => { st.lab.designs[d.id] = { id: d.id, deleted: true, u: Date.now() }; });
  const doExport = () => {
    const blob = new Blob([JSON.stringify({ app: 'rehlti-lab', v: 1, graph }, null, 1)], { type: 'application/json' }), a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = 'system-design.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  };
  const doImport = () => {
    let g = null; try { const j = JSON.parse(importText); g = sanitizeGraph(j.graph || j); } catch { /* fall through */ }
    if (!g) { toast('⚠️', tr('Not a valid design file', 'الملف مش تصميم صالح')); return; }
    load(g); setSheet(null); setImportText(''); toast('✅', tr('Design opened', 'اتفتح التصميم'));
  };
  const pickFile = e => { const f = e.currentTarget.files?.[0]; if (f) f.text().then(setImportText); };

  return <div class="lab-grid">
    {wide && <aside class="lab-side"><h2 class="lab-h">{tr('Add Component', 'ضيف مكوّن')}</h2><Palette onPick={add} graph={graph} /></aside>}
    <div class="lab-main">
      <div class="lab-bar" role="toolbar" aria-label={tr('Simulator controls', 'تحكم المحاكي')}>
        <button type="button" class="lab-btn" aria-label={running ? tr('Pause', 'إيقاف مؤقت') : tr('Play', 'تشغيل')} onClick={() => setRunning(r => !r)} data-testid="lab-play">{running ? <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1.2" /><rect x="14" y="5" width="4" height="14" rx="1.2" /></svg> : <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" /></svg>}</button>
        <button type="button" class="lab-btn" aria-label={tr('Step (1 second)', 'خطوة (ثانية واحدة)')} disabled={running} onClick={sim.step}><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M7 5.5v13l8-6.5zM18 5v14" /></svg></button>
        <SegmentedControl label={tr('Speed', 'السرعة')} value={speed} onChange={setSpeed} items={[{ id: 1, label: <Bx t="1x" /> }, { id: 4, label: <Bx t="4x" /> }]} />
        {!wide && <Button variant="tinted" icon="plus" onClick={() => setSheet('palette')} data-testid="lab-add">{tr('Add', 'ضيف')}</Button>}
        <Menu label={tr('Chaos menu', 'قائمة الاكسر')} text={tr('Break', 'اكسر')} items={chaosItems} />
        <Button variant="filled" icon="check" onClick={check} data-testid="lab-check">{tr('Check Design', 'افحص التصميم')}</Button>
      </div>
      {chaosOn.length > 0 && <p class="lab-chaos" role="status">{chaosOn.map((t, i) => <Badge key={i} tone="red"><Bx t={t} /></Badge>)}<button type="button" class="lab-x" onClick={() => setChaos({})}>{tr('Reset', 'رجّع')}</button></p>}
      <div class="lab-stage">
        <Canvas graph={graph} onChange={setGraph} running={running} metrics={sim.metrics} samples={sim.samples} highlights={hl} selected={selected} onSelect={setSelected} killed={chaos.kill || []} speed={speed} fitKey={fitKey} connect={connect} onConnect={setConnect} label={tr('System Design Simulator', 'محاكي تصميم النظام')} />
      </div>
      {sel && <div class="lab-sel" role="group" aria-label={tr('Selected node', 'العقدة المختارة')}><Glyph type={sel.type} size={20} /><b><Bx t={sel.label || tr(NODE_TYPES[sel.type].en, NODE_TYPES[sel.type].ar)} /></b><span class="lab-sel-t">{tr(NODE_TYPES[sel.type].en, NODE_TYPES[sel.type].ar)}</span><Button variant="tinted" size="sm" icon="sliders" onClick={() => setSheet('params')} data-testid="lab-params">{tr('Configure', 'ضبط')}</Button></div>}
      <Metrics m={sim.metrics} graph={graph} />
      {issues && issues.sig === sig && <Card class="lab-issues" data-testid="lab-issues"><h2 class="lab-h">{tr('Check Results', 'نتيجة الفحص')}</h2>
        {issues.list.length ? <ul>{issues.list.map((i, k) => <li key={k}><Badge tone={i.kind === 'spof' || i.kind === 'bottleneck' ? 'red' : 'orange'}>{{ spof: 'SPOF', bottleneck: tr('Bottleneck', 'عنق زجاجة'), missing: tr('Missing', 'ناقص'), consistency: tr('Consistency', 'اتساق') }[i.kind]}</Badge>
          <p><Bx t={i.ar} /></p>{i.nodeId && <button type="button" class="lab-x" onClick={() => setSelected(i.nodeId)}>{tr('Show', 'اعرضها')}</button>}</li>)}</ul> : <p class="lab-ok">{tr('Your design passes these rules. Try raising traffic or breaking something.', 'تصميمك سليم على القواعد دي. جرّب ترفع الحمل أو تكسر حاجة.')}</p>}
      </Card>}
      <ListSection header={tr('Starter Templates', 'قوالب جاهزة')}><div class="lab-chips">{TEMPLATES.map(t => <button type="button" key={t.id} class="lab-chip" onClick={() => load(structuredClone(t.graph))}><b>{t.title}</b><small>{t.hint}</small></button>)}
        <button type="button" class="lab-chip" onClick={() => load({ nodes: [{ id: 'client1', type: 'client', label: tr(NODE_TYPES.client.en, NODE_TYPES.client.ar), params: {}, x: 40, y: 40 }], edges: [] })}><b>{tr('Blank Canvas', 'لوحة فاضية')}</b><small>{tr('Start from scratch', 'ابدأ من الصفر')}</small></button></div></ListSection>
      <ListSection header={tr('Your Saved Designs', 'تصاميمك المحفوظة')}>
        <div class="lab-save"><input class="fld-input" aria-label={tr('Design name', 'اسم التصميم')} placeholder={tr('Design name', 'اسم التصميم')} value={name} maxLength={60} onInput={e => setName(e.currentTarget.value)} /><Button variant="tinted" onClick={save} data-testid="lab-save">{tr('Save', 'حفظ')}</Button></div>
        {designs.map(d => <ListRow key={d.id} title={<Bx t={d.name} />} subtitle={tr(`${d.graph.nodes.length} nodes`, `${d.graph.nodes.length} عقدة`)} chevron onClick={() => load(structuredClone(d.graph))} trailing={<button type="button" class="lab-x" aria-label={tr(`Delete ${d.name}`, `احذف ${d.name}`)} onClick={e => { e.stopPropagation(); remove(d); }}>{tr('Delete', 'حذف')}</button>} />)}
        {!designs.length && <p class="lab-empty">{tr('No saved designs yet.', 'لسه مفيش تصاميم محفوظة.')}</p>}
        <div class="lab-bar"><Button variant="plain" icon="send" onClick={doExport}>{tr('Export JSON', 'تصدير JSON')}</Button><Button variant="plain" icon="copy" onClick={() => setSheet('import')}>{tr('Import JSON', 'استيراد JSON')}</Button></div>
      </ListSection>
    </div>
    {!wide && <Sheet open={sheet === 'palette'} onClose={() => setSheet(null)} title={tr('Add Component', 'ضيف مكوّن')} detents={['half', 'full']} initial="half"><Palette onPick={add} graph={graph} /></Sheet>}
    <Sheet open={sheet === 'params' && Boolean(sel)} onClose={() => setSheet(null)} title={sel ? `${tr('Configure:', 'ضبط:')} ${sel.label || tr(NODE_TYPES[sel.type].en, NODE_TYPES[sel.type].ar)}` : tr('Configure', 'ضبط')} detents={['half', 'full']} initial="half">{sel && <ParamSheet node={sel} graph={graph} onChange={setGraph} onClose={() => { setSheet(null); setSelected(null); }} onKill={killSel} killed={(chaos.kill || []).includes(sel.id)} />}</Sheet>
    <Sheet open={sheet === 'import'} onClose={() => setSheet(null)} title={tr('Import Design', 'استيراد تصميم')} detents={['half', 'full']} initial="half">
      <Field label={tr('Paste JSON here', 'الصق JSON هنا')}><textarea class="fld-input lab-ta" rows="8" dir="ltr" value={importText} onInput={e => setImportText(e.currentTarget.value)} /></Field>
      <Field label={tr('Or choose a file', 'أو اختار ملف')}><input type="file" accept="application/json,.json" onChange={pickFile} /></Field>
      <Button onClick={doImport} disabled={!importText.trim()}>{tr('Import', 'استيراد')}</Button>
    </Sheet>
  </div>;
}

function LadderList() {
  return <ListSection header={tr('6 systems, each scaling step by step', '6 أنظمة، كل واحد بيكبر خطوة خطوة')} footer={tr('Predict what breaks at each step before revealing the answer.', 'توقّع إيه اللي هيقع في كل خطوة قبل ما تشوف.')}>
    {CASES.map(c => <ListRow key={c.id} icon="target" title={<Bx t={c.en} />} subtitle={isAr() ? `${c.ar} · ${c.steps.length} خطوات. ${c.blurb}` : `${c.steps.length} steps · ${c.blurb}`} chevron onClick={() => setUi({ lab: true, labCase: c.id })} data-testid={'case-' + c.id} />)}
  </ListSection>;
}

function LabHome() {
  const [tab, setTab] = useState(tabMem);
  const pick = t => { tabMem = t; setTab(t); };
  const [est, setEst] = useState(false);
  return <Page title={tr('System Design Lab', 'معمل System Design')} wide onAvatar={openAccount} leading={<BackButton label={tr('Practice', 'تمرّن')} onClick={() => goBack({ lab: false, labCase: null })} />} data-testid="lab">
    <div class="lab-tabs"><SegmentedControl label={tr('Section', 'القسم')} value={tab} onChange={pick} items={[{ id: 'sim', label: tr('Free Simulator', 'محاكي حر') }, { id: 'ladder', label: tr('Scale Ladder', 'سلّم التوسّع') }]} /></div>
    {tab === 'sim' ? <SimTab /> : <LadderList />}
    <ListSection header={tr('Quick Estimation Drills', 'تمارين الحسابات السريعة')} footer={tr('5 estimation questions with fresh numbers every time, plus step-by-step solutions.', '5 أسئلة تقدير بأرقام جديدة كل مرة، مع الحل خطوة بخطوة.')}>
      <ListRow icon="ruler" title={tr('Estimation Drill', 'تمرين تقدير')} subtitle={tr('QPS, storage, bandwidth, cache, and servers', 'QPS، تخزين، bandwidth، كاش، وسيرفرات')} chevron onClick={() => setEst(true)} data-testid="lab-estimate" />
    </ListSection>
    <Sheet open={est} onClose={() => setEst(false)} title={tr('Quick Estimation Drills', 'تمارين الحسابات السريعة')}>{est && <Estimate onExit={() => setEst(false)} />}</Sheet>
  </Page>;
}

export function Lab() {
  useStore();
  return ui.labCase ? <RouteView k="ladder" depth={2}><Ladder id={ui.labCase} onOpenSim={openInSim} /></RouteView> : <LabHome />;
}
