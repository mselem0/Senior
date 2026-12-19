// Notes — Bear 3-Pane macOS Workspace: Notebook Rail | Note List | Markdown Editor.
import { useEffect, useState } from 'preact/hooks';
import { useStore, ui, setUi, touch } from '../sync/store.js';
import { PLAN, act } from '../lib/game.js';
import { allCoreDays, allPlanDays } from '../data/plan.js';
import { currentDay } from '../game/plan.js';
import { lazyView, Page, Button, SearchField, Sheet, SegmentedControl, EmptyState } from '../ui/index.js';
const NoteEditor = lazyView(() => import('../editor/NoteEditor.jsx').then(m => m.NoteEditor), 'panel');
import { dayTemplate, legacyTemplate } from '../editor/template.js';
import { Field } from '../ui/extra.jsx';
import { AR, Bx, Icon, fmtDate } from '../lib/ui.jsx';
import { isAr, tr } from '../lib/i18n.js';
import { locDay, locStage } from '../data/i18n/localize.js';
import { openAccount } from '../ui/router.js';
import '../ui/notes.css';

// Lafore chapter start pages (PDF numbering) -> which chapter a day's reading belongs to.
const LAFORE = [[55, 2], [101, 3], [157, 4], [187, 5], [241, 6], [289, 7], [345, 8], [397, 9], [455, 10], [529, 11], [707, 14], [751, 15]];
const chapterOf = d => {
  const r = d?.read?.[0]; if (!r) return null;
  if (r.book !== 'lafore') return 'Modern C++';
  const ch = [...LAFORE].reverse().find(([p]) => r.from >= p);
  return ch ? tr(`Lafore — Chapter ${ch[1]}`, `Lafore — الفصل ${ch[1]}`) : null;
};
const getScopes = () => [['day', tr('This day', 'اليوم ده')], ['week', tr('Week', 'الأسبوع')], ['chapter', tr('Chapter', 'فصل')], ['volume', tr('Full volume', 'المجلد كله')]];
const snippetCache = new Map();
const snippet = t => {
  let code = false;
  return String(t || '')
    .split('\n')
    .map(l => l.trim())
    .filter(l => {
      if (l.startsWith('```')) { code = !code; return false; }
      return l && !code && !/^# /.test(l);
    })
    .map(l => l.replace(/^[#>\-*\s[\]x]+/i, '').trim())
    .filter(Boolean)
    .slice(0, 2)
    .join(' · ')
    .slice(0, 120);
};

function Export({ list, day, scope: s0 }) {
  const [scope, setScope] = useState(s0 || 'week');
  const [busy, setBusy] = useState(false);
  const [res, setRes] = useState(null);
  const [err, setErr] = useState(null);
  const coreDays = allCoreDays(PLAN);
  const chapters = [...new Set(coreDays.map(chapterOf).filter(Boolean))];
  const [chapter, setChapter] = useState(chapterOf(day) || chapters[0]);
  const days = scope === 'day' ? [day.day]
    : scope === 'week' ? (day.track === 'career' ? (PLAN.careerDays || []).map(d => d.day) : PLAN.days.filter(d => d.week === day.week).map(d => d.day))
    : scope === 'chapter' ? coreDays.filter(d => chapterOf(d) === chapter).map(d => d.day)
    : coreDays.map(d => d.day);
  const have = days.filter(n => list.some(x => x.day === n && x.words > 0));
  const title = scope === 'day'
    ? (day.track === 'career' ? tr(`Career #${day.careerIndex} Notes`, `نوتس المسار المهني #${day.careerIndex}`) : tr(`Day ${day.sequence || day.day} Notes`, `نوتس يوم ${day.sequence || day.day}`))
    : scope === 'week'
      ? (day.track === 'career' ? tr('Career Track Notes', 'نوتس المسار المهني') : tr(`Week ${day.week} Notes`, `نوتس الأسبوع ${day.week}`))
      : scope === 'chapter'
        ? tr(`${chapter} Notes`, `نوتس ${chapter}`)
        : tr(`${PLAN.title} Notes`, `نوتس ${PLAN.title}`);
  async function run() {
    setBusy(true); setErr(null); setRes(null);
    try {
      const r = await fetch('/api/notes/export', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ vol: PLAN.id, scope, days: have, title }) });
      const j = await r.json(); if (!r.ok || j.error) throw new Error(j.error || tr('Export failed', 'التصدير فشل')); setRes(j);
    } catch (e) { setErr(e.message); }
    setBusy(false);
  }
  return <div class="nb-export-sheet">
    <SegmentedControl label={tr('Export scope', 'نطاق التصدير')} items={getScopes().map(([id, label]) => ({ id, label }))} value={scope} onChange={setScope} />
    {scope === 'chapter' && <Field label={tr('Chapter', 'الفصل')}><select value={chapter} onChange={e => setChapter(e.currentTarget.value)}>{chapters.map(c => <option key={c}>{c}</option>)}</select></Field>}
    <p class="nb-note">{tr(`${AR(have.length)} of ${AR(days.length)} days have notes`, `${AR(have.length)} يوم فيهم نوتس من ${AR(days.length)}`)}</p>
    <Button size="lg" block disabled={busy || !have.length} onClick={run}>{busy ? tr('Generating PDF…', 'بيجهّز الـ PDF…') : tr('Export PDF', 'اعمل PDF')}</Button>
    {res?.url && <a class="btn-ui secondary block" href={res.url} target="_blank" rel="noopener noreferrer"><Bx t={tr('Open PDF ↗', 'افتح الـ PDF ↗')} /></a>}
    {err && <p class="nb-err" role="alert">{err}</p>}
  </div>;
}

const Help = () => <>
  <ul class="nb-keys">
    <li><kbd>⌘B</kbd> {tr('Bold', 'تقيل')}</li>
    <li><kbd>⌘I</kbd> {tr('Italic', 'مائل')}</li>
    <li><kbd>⌘E</kbd> {tr('Inline code', 'كود في السطر')}</li>
    <li><kbd>⌘⇧C</kbd> <Bx t={tr('C++ block', 'بلوك C++')} /></li>
    <li><kbd>⌘K</kbd> {tr('Link', 'لينك')}</li>
    <li>{tr('Paste an image directly', 'الصق صورة على طول')}</li>
  </ul>
  <p class="nb-note">{tr('Files saved in ', 'الملفات محفوظة في ')}<code dir="ltr">My-Study-Notes/Vol1/</code></p>
</>;

export function Notes() {
  const state = useStore();
  const [list, setList] = useState([]);
  const [query, setQuery] = useState('');
  const [filterKey, setFilterKey] = useState('all'); // 'all' | 'filled' | 'career' | 'stage:<id>'
  const [sheet, setSheet] = useState(null);
  const [, bump] = useState(0);

  const cur = currentDay(PLAN, state) || PLAN.days[0];
  const allDays = allPlanDays(PLAN);
  const activeNum = ui.noteDay ?? cur?.day ?? PLAN.days[0]?.day;

  useEffect(() => {
    fetch(`/api/notes/${PLAN.id}`)
      .then(r => (r.ok ? r.json() : []))
      .then(x => setList(Array.isArray(x) ? x : x.notes || []))
      .catch(() => {});
  }, [activeNum]);

  useEffect(() => {
    let dead = false;
    (async () => {
      for (const x of list) {
        if (dead) return;
        if (x.words > 0 && snippetCache.get(x.day)?.u !== x.updated) {
          try {
            const j = await fetch(`/api/notes/${PLAN.id}/${x.day}`).then(r => r.json());
            snippetCache.set(x.day, { u: x.updated, s: snippet(j.text) });
            bump(n => n + 1);
          } catch { /* ignore */ }
        }
      }
    })();
    return () => { dead = true; };
  }, [list]);

  const infoMap = new Map(list.map(x => [x.day, x]));
  const coreAndCareer = allCoreDays(PLAN);
  const stages = (PLAN.curriculum?.stages || []).filter(s => s.id !== 'interview').map(locStage);
  const withNotesCount = coreAndCareer.filter(d => (infoMap.get(d.day)?.words || 0) > 0).length;

  const q = query.trim().toLocaleLowerCase();
  const pool = filterKey === 'career'
    ? (PLAN.careerDays || [])
    : filterKey === 'filled'
      ? coreAndCareer.filter(d => (infoMap.get(d.day)?.words || 0) > 0)
      : filterKey.startsWith('stage:')
        ? coreAndCareer.filter(d => d.stageId === filterKey.slice(6))
        : coreAndCareer;

  const matches = pool
    .map(d => locDay(d))
    .filter(d => {
      if (!q) return true;
      const sn = snippetCache.get(d.day)?.s || '';
      return `${d.title} ${d.titleAr || ''} ${d.sequence || d.careerIndex || d.day} ${d.week || ''} ${chapterOf(d) || ''} ${sn}`.toLocaleLowerCase().includes(q);
    });

  const rawDay = allDays.find(d => d.day === activeNum) || cur || PLAN.days[0];
  const day = locDay(rawDay);
  const dayStage = locStage(PLAN.curriculum?.stages?.find(s => s.id === day?.stageId));
  const book = day ? PLAN.books?.[day.read?.[0]?.book] || '' : '';
  const scopes = getScopes();
  const exportDay = day || cur || PLAN.days[0];

  const openNote = n => setUi({ noteDay: n });

  return (
    <Page title={tr('Notes', 'نوتسي')} full raw onAvatar={openAccount} data-testid="notes">
      <div class="nb-shell">
        {/* Pane 1: Filter Rail */}
        <aside class="nb-rail" aria-label={tr('Note folders', 'مجلدات النوتس')}>
          <div class="nb-rail-scroll">
            <div class="nb-rail-group">
              <button
                type="button"
                class={'nb-rail-item' + (filterKey === 'all' ? ' is-active' : '')}
                onClick={() => setFilterKey('all')}
              >
                <span>{tr('All Notes', 'كل النوتس')}</span>
                <span class="nb-rail-count num">{AR(coreAndCareer.length)}</span>
              </button>
              <button
                type="button"
                class={'nb-rail-item' + (filterKey === 'filled' ? ' is-active' : '')}
                onClick={() => setFilterKey('filled')}
              >
                <span>{tr('With Content', 'فيها محتوى')}</span>
                <span class="nb-rail-count num">{AR(withNotesCount)}</span>
              </button>
              <button
                type="button"
                class={'nb-rail-item' + (filterKey === 'career' ? ' is-active' : '')}
                onClick={() => setFilterKey('career')}
              >
                <span>{tr('Career Track', 'المسار المهني')}</span>
                <span class="nb-rail-count num">{AR((PLAN.careerDays || []).length)}</span>
              </button>
            </div>

            <div class="nb-rail-sep" />
            <div class="nb-rail-heading">{tr('STAGES', 'المراحل')}</div>
            <div class="nb-rail-group">
              {stages.map((st, idx) => (
                <button
                  key={st.id}
                  type="button"
                  class={'nb-rail-item' + (filterKey === `stage:${st.id}` ? ' is-active' : '')}
                  onClick={() => setFilterKey(`stage:${st.id}`)}
                  title={st.title}
                >
                  <span class="nb-rail-lbl">
                    <span class="num">{AR(idx + 1)}.</span> <Bx t={st.title} />
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div class="nb-rail-foot">
            <button type="button" class="nb-rail-jump" onClick={() => cur && openNote(cur.day)}>
              + {tr("Current Lesson", 'الدرس الحالي')}
            </button>
          </div>
        </aside>

        {/* Pane 2: Searchable Note List */}
        <section class="nb-list-pane" aria-label={tr('Notes list', 'قائمة النوتس')}>
          <div class="nb-list-search">
            <SearchField
              value={query}
              onInput={setQuery}
              placeholder={tr('Filter notes…', 'ابحث في النوتس...')}
              label={tr('Filter notes', 'تصفية النوتس')}
            />
          </div>

          <div class="nb-list-scroll">
            {matches.length > 0 ? matches.map(d => {
              const i = infoMap.get(d.day);
              const sn = snippetCache.get(d.day)?.s;
              const isSelected = d.day === day?.day;
              const tag = d.track === 'career' ? `C${AR(d.careerIndex)}` : d.isBuffer ? `B${AR(d.bufferIndex)}` : `#${AR(d.sequence || d.day)}`;
              return (
                <button
                  key={d.day}
                  type="button"
                  data-note-day={d.day}
                  class={'nb-item' + (isSelected ? ' is-selected' : '') + (i?.words > 0 ? ' has-text' : '')}
                  onClick={() => openNote(d.day)}
                >
                  <div class="nb-item-top">
                    <span class="nb-item-title">
                      <span class="nb-item-num num">{tag}</span> <Bx t={d.title} />
                    </span>
                    <span class="nb-item-meta num">
                      {i?.updated
                        ? fmtDate(i.updated.slice(0, 10), { month: 'short', day: 'numeric' })
                        : d.targetDate
                          ? fmtDate(d.targetDate, { month: 'short', day: 'numeric' })
                          : null}
                    </span>
                  </div>
                  <p class="nb-item-snip" dir="auto">
                    {i?.words > 0
                      ? (sn || tr(`${AR(i.words)} words`, `${AR(i.words)} كلمة`))
                      : tr('Empty — click to start writing', 'فارغة — اضغط للكتابة')}
                  </p>
                </button>
              );
            }) : (
              <div class="nb-empty-pane">
                <EmptyState
                  icon="search"
                  title={tr('No matching notes', 'مفيش نوتس مطابقة')}
                  text={tr('Try another keyword or clear filters.', 'جرّب كلمة تانية أو امسح التصفية.')}
                />
              </div>
            )}
          </div>

          <div class="nb-list-foot">
            <Button size="sm" variant="secondary" block onClick={() => setSheet('volume')}>
              <Icon name="notes" size={14} />
              <span>{tr('Export PDF', 'تصدير PDF')}</span>
            </Button>
          </div>
        </section>

        {/* Pane 3: Active Markdown Editor */}
        <main class="nb-editor-pane" data-testid="note-editor">
          {day ? (
            <>
              <header class="nb-editor-bar">
                <div class="nb-breadcrumb">
                  {dayStage && <>
                    <span class="nb-crumb"><Bx t={dayStage.title} /></span>
                    <span class="nb-crumb-sep" aria-hidden="true">/</span>
                  </>}
                  <span class="nb-crumb num">
                    {day.track === 'career'
                      ? tr(`Career #${AR(day.careerIndex)}`, `مهني #${AR(day.careerIndex)}`)
                      : day.isBuffer
                        ? tr(`Buffer #${AR(day.bufferIndex)}`, `مراجعة #${AR(day.bufferIndex)}`)
                        : tr(`Day ${AR(day.sequence || day.day)}`, `يوم ${AR(day.sequence || day.day)}`)}
                  </span>
                  <span class="nb-crumb-sep" aria-hidden="true">/</span>
                  <span class="nb-crumb is-cur"><Bx t={day.title} /></span>
                </div>

                <div class="nb-bar-actions">
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => setUi({ screen: 'study', viewDay: day.day, step: null })}
                  >
                    {tr('Open in Study', 'افتح في المذاكرة')} {isAr() ? '←' : '→'}
                  </Button>
                  <button
                    type="button"
                    class="nb-icon-btn"
                    title={tr('Export PDF options', 'خيارات تصدير PDF')}
                    onClick={() => setSheet('day')}
                  >
                    <Icon name="notes" size={14} />
                  </button>
                  <button
                    type="button"
                    class="nb-icon-btn"
                    title={tr('Editor shortcuts', 'اختصارات المحرر')}
                    onClick={() => setSheet('help')}
                  >
                    <Icon name="info" size={14} />
                  </button>
                </div>
              </header>

              <div class="nb-editor-body">
                <div class="nb-editor-head">
                  <h1 class="nb-ed-title editorial"><Bx t={day.title} /></h1>
                  <div class="nb-ed-meta">
                    {infoMap.get(day.day)?.words > 0 && (
                      <span class="num">{tr(`${AR(infoMap.get(day.day).words)} words`, `${AR(infoMap.get(day.day).words)} كلمة`)}</span>
                    )}
                    {book && <span>{book}</span>}
                  </div>
                </div>

                <NoteEditor
                  key={day.day}
                  vol={PLAN.id}
                  day={day.day}
                  template={dayTemplate(day)}
                  legacy={legacyTemplate(day, book)}
                  onWords={w => {
                    if ((state.days[day.day]?.notesWords || 0) !== w) {
                      act(st => { const d = st.days[day.day] ||= {}; d.notesWords = w; touch(d); });
                    }
                    setList(l => [...l.filter(x => x.day !== day.day), { day: day.day, words: w, updated: new Date().toISOString() }]);
                  }}
                />
              </div>
            </>
          ) : (
            <div class="nb-empty-pane">
              <EmptyState icon="notes" title={tr('Select a note', 'اختار نوتة')} />
            </div>
          )}
        </main>
      </div>

      <Sheet
        open={scopes.some(([k]) => k === sheet)}
        onClose={() => setSheet(null)}
        title={tr('Export PDF', 'تصدير PDF')}
      >
        {exportDay && scopes.some(([k]) => k === sheet) && (
          <Export key={sheet} list={list} day={exportDay} scope={sheet} />
        )}
      </Sheet>
      <Sheet
        open={sheet === 'help'}
        onClose={() => setSheet(null)}
        title={tr('Editor shortcuts', 'اختصارات المحرر')}
      >
        <Help />
      </Sheet>
    </Page>
  );
}
