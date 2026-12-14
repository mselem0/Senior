import { useState } from 'preact/hooks';
import { AR } from '../../lib/ui.jsx';
import { tr } from '../../lib/i18n.js';
import { Widget, Btn, useTicks } from './Shell.jsx';
import { create, put, flush, compact, get, fileCount, KEYS, ABSENT } from './lsm.js';

const FW = 76, FH = 46, GAP = 8, PER = 4, MAX = 8;

function Files({ files, y, read, label }) {
  const shown = files.slice(0, MAX), hit = read?.files || [];
  return <g>
    <text x="2" y={y - 6} class="tb">{label} <tspan class="t2 num">({files.length})</tspan></text>
    {files.length === 0 && <text x="2" y={y + 22} class="t2">{tr('Empty', 'فاضي')}</text>}
    {shown.map((f, i) => {
      const x = (i % PER) * (FW + GAP), yy = y + Math.floor(i / PER) * (FH + GAP), h = hit.find(r => r.id === f.id);
      return <g key={f.id}>
        <rect class={'ls-file' + (h ? (h.hit ? ' hit' : ' seen') : '')} x={x} y={yy} width={FW} height={FH} rx="8" />
        <text x={x + 6} y={yy + 16} class="tb num">#{f.id}</text>
        <text x={x + 6} y={yy + 30} class="t2 num" style="font-size:10px">{f.min}–{f.max}</text>
        <text x={x + 6} y={yy + 41} class="t2 num" style="font-size:9px">{f.entries.length} keys</text>
      </g>;
    })}
    {files.length > MAX && <text x={W - 2} y={y - 6} text-anchor="end" class="t2 num">+{files.length - MAX}</text>}
  </g>;
}
const W = 340;
const rows = n => Math.max(1, Math.ceil(Math.min(n, MAX) / PER));

export function LsmTree() {
  const [st, setSt] = useState(() => create(4));
  const [n, setN] = useState(0);
  const [bloom, setBloom] = useState(false);
  const [key, setKey] = useState('k01');
  const [didRead, setDidRead] = useState(false);
  const [compacted, setCompacted] = useState(null);
  const write = c => { let s = st, i = n; for (let j = 0; j < c; j++, i++) s = put(s, KEYS[(i * 5) % 12], 'v' + (i + 1)); setSt(s); setN(i); };
  const read = didRead ? get(st, key, { bloom }) : null;
  const doCompact = () => { const next = compact(st); if (next !== st) { setCompacted({ before: fileCount(st), after: fileCount(next) }); setSt(next); } };
  const ticks = useTicks({
    a: st.l0.length >= 3 && !!read && read.checked >= 3,
    b: bloom && !!read && read.checked < read.checkedNoBloom,
    c: !!compacted && compacted.after < compacted.before,
  });
  const m = Object.keys(st.mem).length;
  const where = read && (read.found
    ? tr(`Found ${key} = ${read.value} in ${read.from === 'mem' ? 'memtable' : read.from}`, `لقيت ${key} = ${read.value} في ${read.from === 'mem' ? 'الـ memtable' : read.from}`)
    : tr(`${key} not found`, `${key} مش موجود`));
  const summary = tr(
    `Memtable has ${AR(m)}/${AR(st.memCap)} entries, ${AR(st.l0.length)} L0 files, and ${AR(st.l1.length)} L1 files.` + (read ? ` ${where} after checking ${AR(read.checked)} files (read amplification)${bloom ? `; without Bloom filter it would check ${AR(read.checkedNoBloom)}` : ''}.` : ' Pick a key and click "Read" to see how many files are checked.'),
    `الـ memtable فيها ${AR(m)} من ${AR(st.memCap)}، و${AR(st.l0.length)} ملفات L0 و${AR(st.l1.length)} ملفات L1.` + (read ? ` ${where} بعد فحص ${AR(read.checked)} ملف (read amplification)${bloom ? `؛ من غير bloom كان ${AR(read.checkedNoBloom)}` : ''}.` : ' اختار مفتاح واضغط "اقرأ" لتشوف كام ملف اتفحص.')
  );
  const l0Y = 100, l1Y = l0Y + rows(st.l0.length) * (FH + GAP) + 30, H = l1Y + rows(st.l1.length) * (FH + GAP) + 6;
  const entries = Object.keys(st.mem).sort();

  return <Widget kind="lsm"
    title={tr('LSM tree: write, flush, compaction', 'LSM tree: كتابة، flush، compaction')}
    intro={tr('Writes go to the memtable. When full, it flushes to an immutable L0 file. Reads check files newest-first. Green outline holds the value; dashed was checked and missed.', 'الكتابة بتروح للـ memtable. لما تمتلئ بتتحول لملف L0 غير قابل للتعديل. القراءة بتفحص الملفات من الأحدث للأقدم. الملف المخطط بالأخضر فيه القيمة، والمتقطع اتفحص ومفيهوش.')}
    summary={summary} ticks={ticks} challenges={[
      { id: 'a', text: tr('Write until you have at least 3 L0 files, then read a key: read amplification reaches 3+.', 'اكتب لحد ما يبقى عندك 3 ملفات L0 على الأقل، واقرأ مفتاح: الـ read amplification يوصل 3 أو أكتر.') },
      { id: 'b', text: tr('Enable the Bloom filter and read a key: fewer files get checked.', 'شغّل الـ bloom filter واقرأ المفتاح: عدد الملفات المفحوصة يقل.') },
      { id: 'c', text: tr('Click Compact: file count drops and only the latest value per key remains.', 'اضغط compact: عدد الملفات يقل وتفضل أحدث قيمة لكل مفتاح.') }]}
    controls={<>
      <Btn onClick={() => write(1)}>{tr('Write key', 'اكتب مفتاح')}</Btn>
      <Btn onClick={() => write(4)}>{tr('Write 4 keys', 'اكتب 4 مفاتيح')}</Btn>
      <Btn onClick={() => setSt(flush(st))} disabled={m === 0}>Flush</Btn>
      <Btn onClick={doCompact} disabled={st.l0.length === 0}>Compact</Btn>
      <select class="wgt-select" aria-label={tr('Key to read', 'المفتاح المراد قراءته')} value={key} onChange={e => setKey(e.currentTarget.value)}>
        {[...KEYS, ABSENT].map(k => <option key={k} value={k}>{k === ABSENT ? `${k} (${tr('missing', 'مش موجود')})` : k}</option>)}</select>
      <Btn onClick={() => setDidRead(true)}>{tr('Read', 'اقرأ')}</Btn>
      <Btn pressed={bloom} onClick={() => setBloom(b => !b)} role="switch" aria-checked={String(bloom)}>Bloom filter</Btn>
    </>}>
    <svg class="wgt-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={tr(`LSM tree: memtable has ${m} keys, ${st.l0.length} L0 files, ${st.l1.length} L1 files`, `شجرة LSM: memtable فيها ${m} مفاتيح، ${st.l0.length} ملفات L0، ${st.l1.length} ملفات L1`)} focusable="false">
      <title>{tr('LSM Tree', 'شجرة LSM')}</title>
      <text x="2" y="12" class="tb">Memtable <tspan class="t2 num">({m}/{st.memCap})</tspan></text>
      <rect class="ls-mem" x="0" y="20" width={W} height="40" rx="8" />
      <text x="8" y="44" class="num" style="font-size:11px">{entries.length ? entries.map(k => `${k}=${st.mem[k][0]}`).join('  ') : tr('Empty', 'فاضية')}</text>
      <Files files={st.l0} y={l0Y} read={read} label={tr('L0 (newest first)', 'L0 (الأحدث أولًا)')} />
      <Files files={st.l1} y={l1Y} read={read} label="L1" />
    </svg>
  </Widget>;
}
