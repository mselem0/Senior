// AI mock interview: setup (kind + question) -> English LTR chat with the interviewer -> graded score cards -> saved as a mock.
// Offline or any AI failure falls back to a manual 1-4 self-score.
import { useEffect, useRef, useState } from 'preact/hooks';
import { update } from '../sync/store.js';
import { COMPANIES, companyById } from '../data/companies.js';
import { interviewChat, gradeInterview, interviewContext, isInterviewDone, diagramPatch } from '../ai/api.js';
import { applyPatch } from '../ai/diagram.js';
import { logMock, updateMock } from '../game/practice.js';
import { today } from '../game/dates.js';
import { AR, Bx, toast } from '../lib/ui.jsx';
import { tr } from '../lib/i18n.js';
import { locCompany } from '../data/i18n/localize.js';
import { Button, Badge, SegmentedControl, ProgressRing, lazyView } from '../ui/index.js';
import { Field, FieldGroup } from '../ui/extra.jsx';
import '../ui/interview.css';

// The diagram canvas, simulator and review are heavy: they load as their own chunk only when a design mock needs them.
const LiveDiagram = lazyView(() => import('../lab/sim/LiveDiagram.jsx').then(m => m.LiveDiagram), 'panel');
const DesignReview = lazyView(() => import('../lab/sim/DesignReview.jsx').then(m => m.DesignReview), 'panel');
const EMPTY = { nodes: [], edges: [] };

export const getKinds = () => [['behavioral', tr('Behavioral', 'مقابلة سلوكية')], ['design', 'System design'], ['coding', 'Coding']];
export const kindLabel = k => getKinds().find(([id]) => id === k)?.[1] || k;
export const SCORE_LABELS = {
  get 1() { return tr('Weak', 'ضعيف'); },
  get 2() { return tr('Acceptable', 'مقبول'); },
  get 3() { return tr('Good', 'كويس'); },
  get 4() { return tr('Excellent', 'ممتاز'); },
};
const getAxes = kind => (kind === 'design'
  ? { requirements: tr('Requirements', 'المتطلبات'), api: 'API', data: tr('Data', 'البيانات'), scale: tr('Scale', 'التوسّع'), tradeoffs: tr('Trade-offs', 'المقايضات') }
  : { star: tr('STAR structure', 'هيكل STAR'), ownership: tr('Ownership', 'الملكية'), impact: tr('Impact', 'الأثر'), values: tr('Values', 'القيم'), level: tr('L4 level', 'مستوى L4') });
const PRESETS = {
  design: ['Design a URL shortener.', 'Design a news feed.', 'Design a rate limiter.', 'Design a chat system.', 'Design a notification service.'],
  coding: ['Merge overlapping intervals in a list.', 'Design and implement an LRU cache.', 'Find the shortest path in a grid with obstacles.', 'Group anagrams from a list of words.', 'Find the k most frequent elements in an array.'],
};
const clampScore = n => Math.max(1, Math.min(4, Math.round(+n) || 1));

/** Questions offered for a behavioral round: those of the story's tagged values first, then every value of the company. */
export function behavioralQuestions(company, story) {
  if (!company) return { linked: [], all: [] };
  const tagged = new Set((story?.tags || []).filter(t => t.startsWith(company.id + ':')).map(t => t.split(':')[1]));
  const linked = company.values.filter(v => tagged.has(v.id)).flatMap(v => v.sampleQs.map(q => ({ q, value: v.en })));
  const all = company.values.map(v => ({ value: v.en, qs: v.sampleQs }));
  return { linked, all };
}

const storyCompany = story => (story?.tags || []).map(t => t.split(':')[0]).find(id => companyById(id)) || '';

export function ScoreCards({ kind, feedback, company }) {
  const axes = getAxes(kind), scores = feedback.scores || {};
  const names = Object.fromEntries((company?.values || []).map(v => [v.id, v.en]));
  return <div class="iv-result" data-testid="grade-result">
    <div class="iv-overall"><ProgressRing value={feedback.overall / 4} size={84} stroke={9} tone={feedback.overall >= 3 ? 'green' : feedback.overall === 2 ? 'orange' : undefined} label={tr('Overall score', 'التقييم العام')}>
      <span class="num iv-overall-n" data-testid="grade-overall">{AR(feedback.overall)}<small>/4</small></span></ProgressRing>
    <div><h3 class="iv-h">{tr('Overall score:', 'التقييم العام:')} {SCORE_LABELS[feedback.overall]}</h3><p class="pz-sub">{tr('Scored 1 to 4, graded strictly without sugarcoating.', 'من 1 لـ 4، وبنقيّم بصرامة من غير مجاملة.')}</p></div></div>
    <div class="iv-cards">{Object.entries(axes).map(([k, label]) => scores[k] != null && <div key={k} class="iv-card" data-testid="score-card">
      <span class="iv-card-label">{label}</span><span class="iv-card-n num">{AR(scores[k])}<small>/4</small></span>
      <span class="iv-bars" aria-hidden="true">{[1, 2, 3, 4].map(i => <i key={i} class={i <= scores[k] ? 'on' : ''} />)}</span><span class="iv-card-t">{SCORE_LABELS[scores[k]]}</span></div>)}</div>
    {feedback.valuesShown?.length > 0 && <div class="iv-block"><h4>{tr('Values demonstrated', 'القيم اللي ظهرت')}</h4><div class="iv-chips wrap">{feedback.valuesShown.map(id => <span key={id} class="iv-chip ltr" dir="ltr">{names[id] || id}</span>)}</div></div>}
    {feedback.strengths?.length > 0 && <div class="iv-block good"><h4>{tr('Strengths', 'نقاط القوة')}</h4><ul>{feedback.strengths.map((x, i) => <li key={i}><Bx t={x} /></li>)}</ul></div>}
    {feedback.gaps?.length > 0 && <div class="iv-block warn"><h4>{tr('Gaps', 'الفجوات')}</h4><ul>{feedback.gaps.map((x, i) => <li key={i}><Bx t={x} /></li>)}</ul></div>}
    {feedback.outline?.length > 0 && <div class="iv-block"><h4>{tr('Stronger answer (outline)', 'إجابة أقوى (outline)')}</h4><ol class="ltr" dir="ltr">{feedback.outline.map((x, i) => <li key={i}>{x}</li>)}</ol></div>}
    {feedback.redFlags?.length > 0 && <div class="iv-block bad"><h4>Red flags</h4><ul>{feedback.redFlags.map((x, i) => <li key={i}><Bx t={x} /></li>)}</ul></div>}
  </div>;
}

/** Props: companyId (fixed) or story (company derived), kind/question presets, onExit(). */
export function MockInterview({ companyId, kind: kind0 = 'behavioral', question: question0 = '', story, onExit }) {
  const [cid, setCid] = useState(companyId || storyCompany(story) || COMPANIES[0].id);
  const [kind, setKind] = useState(kind0), [question, setQuestion] = useState(question0), [custom, setCustom] = useState('');
  const [phase, setPhase] = useState('setup'); // setup | chat | grading | manual | result
  const [msgs, setMsgs] = useState([]), [live, setLive] = useState(''), [busy, setBusy] = useState(false), [err, setErr] = useState(''), [draft, setDraft] = useState('');
  const [feedback, setFeedback] = useState(null), [savedId, setSavedId] = useState(null), [self, setSelf] = useState(0);
  const [graph, setGraphState] = useState(EMPTY), [dState, setDState] = useState(''), [dNote, setDNote] = useState(''), [pane, setPane] = useState('chat'), [fitKey, setFitKey] = useState(0);
  const abort = useRef(null), scroller = useRef(null), ctxRef = useRef(null), graphRef = useRef(EMPTY), patchSeq = useRef(0), mockRef = useRef({ id: null, fb: null });
  const setGraph = g => { graphRef.current = g; setGraphState(g); };
  const company = locCompany(companyById(cid)), storyId = story?.id || '';
  useEffect(() => () => abort.current?.abort(), []);
  useEffect(() => { const el = scroller.current; if (el) el.scrollTop = el.scrollHeight; }, [msgs, live, phase]);

  const bq = kind === 'behavioral' ? behavioralQuestions(company, story) : null;
  const picked = (kind === 'behavioral' ? question : (custom.trim() || question)).trim();

  const save = (feedbackObj, score) => {
    const fb = kind === 'design' && graphRef.current.nodes.length ? { ...feedbackObj, graph: structuredClone(graphRef.current) } : feedbackObj;
    let id; update(st => { id = logMock(st, { at: today(), type: kind, company: cid, score, storyId, feedback: fb }); });
    mockRef.current = { id, fb }; setSavedId(id); toast('✓', tr('Interview logged', 'اتسجلت المقابلة')); return id;
  };
  /** Merge extra review output (critique, chaos answer) into the saved mock's feedback. */
  const persistReview = extra => {
    const { id, fb } = mockRef.current; if (!id) return;
    mockRef.current.fb = { ...fb, ...extra }; update(st => { updateMock(st, id, { feedback: mockRef.current.fb }); });
  };
  /** The mentor draws: ask for a patch from the transcript + current graph and apply it. Failures only show a small note. */
  const patchDiagram = async history => {
    const seq = ++patchSeq.current; setDState('busy');
    try {
      const out = await diagramPatch({ question: picked, transcript: transcript(history), graph: graphRef.current });
      const before = graphRef.current, next = applyPatch(before, out);
      setGraph(next); if (next.nodes.length !== before.nodes.length) setFitKey(k => k + 1);
      setDNote(typeof out?.note === 'string' ? out.note : ''); if (seq === patchSeq.current) setDState('');
    } catch { if (seq === patchSeq.current) setDState('fail'); }
  };
  const askFollowup = async text => {
    const out = (await interviewChat({ messages: [...msgs, { role: 'user', text }], context: ctxRef.current })).trim();
    if (!out) throw new Error('empty'); return out;
  };
  const stream = async history => {
    setBusy(true); setErr(''); setLive('');
    const ac = abort.current = new AbortController();
    try {
      const full = (await interviewChat({ messages: history, context: ctxRef.current, onText: (_, f) => setLive(f), signal: ac.signal })).trim();
      if (!full) throw new Error(tr('The interviewer did not respond. Try again.', 'الانترفيور ما ردّش. جرّب تاني.'));
      const next = [...history, { role: 'model', text: full }];
      setMsgs(next); setLive(''); setBusy(false);
      if (isInterviewDone(full)) grade(next);
    } catch (e) {
      if (ac.signal.aborted) return;
      setBusy(false); setLive(''); setErr(e?.message || tr('Could not reach the interviewer right now.', 'مقدرتش أوصل للانترفيور دلوقتي.'));
    }
  };
  const start = () => {
    ctxRef.current = interviewContext(company, { question: picked, kind, level: 'L4' });
    const first = [{ role: 'user', text: 'Begin the interview.' }];
    setMsgs(first); setPhase('chat'); stream(first);
  };
  const send = e => {
    e?.preventDefault();
    const t = draft.trim(); if (!t || busy) return;
    const next = [...msgs, { role: 'user', text: t }]; setDraft(''); setMsgs(next); stream(next);
    if (kind === 'design') patchDiagram(next);
  };
  const transcript = m => m.slice(1);
  const grade = async history => {
    abort.current?.abort();
    if (kind === 'coding') { setErr(''); setPhase('manual'); return; } // the grader only knows behavioral and design rubrics
    setPhase('grading'); setErr('');
    try {
      const out = await gradeInterview(kind, interviewContext(company, { question: picked, kind, level: 'L4', transcript: transcript(history) }));
      const { graph: _g, ...rest } = out || {}, overall = clampScore(out.overall), fb = { ...rest, overall, question: picked };
      setFeedback(fb); save(fb, overall); setPhase('result');
    } catch (e) { setErr(e?.message || tr('Automated grading is unavailable right now.', 'التقييم الآلي مش متاح دلوقتي.')); setPhase('manual'); }
  };
  const endNow = () => { abort.current?.abort(); setBusy(false); setLive(''); grade(msgs); };
  const saveManual = () => { if (!self) return; save({ manual: true, question: picked }, self); setPhase('result'); setFeedback(null); };
  const restart = () => { patchSeq.current++; setGraph(EMPTY); setDState(''); setDNote(''); setPane('chat'); mockRef.current = { id: null, fb: null }; setPhase('setup'); setMsgs([]); setFeedback(null); setSavedId(null); setSelf(0); setErr(''); setDraft(''); };
  const userTurns = msgs.filter((m, i) => i > 0 && m.role === 'user').length;
  const shown = msgs.slice(1), design = kind === 'design';
  const showPane = p => { setPane(p); if (p === 'diagram') setFitKey(k => k + 1); };

  if (phase === 'setup') return <div class="iv-mock" data-testid="mock-setup">
    {onExit && <Button variant="plain" icon="back" onClick={onExit}>{tr('Back', 'رجوع')}</Button>}
    <p class="pz-sub">{tr('The interviewer speaks English and asks questions like a real interview. Answer out loud in your mind and type your response.', 'الانترفيور بيتكلم إنجليزي وبيسألك زي مقابلة حقيقية. جاوب بصوتك في دماغك واكتب إجابتك.')}</p>
    {!companyId && <Field label={tr('Company', 'الشركة')}><select dir="ltr" data-testid="mock-company" value={cid} onChange={e => { setCid(e.currentTarget.value); setQuestion(''); }}>{COMPANIES.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}</select></Field>}
    <FieldGroup label={tr('Interview type', 'نوع المقابلة')}><SegmentedControl label={tr('Interview type', 'نوع المقابلة')} items={getKinds().map(([id, label]) => ({ id, label }))} value={kind} onChange={k => { setKind(k); setQuestion(''); setCustom(''); }} /></FieldGroup>
    {kind === 'behavioral'
      ? <Field label={tr('Question', 'السؤال')} hint={bq.linked.length ? tr('Questions linked to your story appear first.', 'الأسئلة المرتبطة بقصتك جاية الأول.') : null}>
        <select dir="ltr" data-testid="mock-question" value={question} onChange={e => setQuestion(e.currentTarget.value)}>
          <option value="">Let the interviewer choose</option>
          {bq.linked.length > 0 && <optgroup label="Linked to your story">{bq.linked.map(x => <option key={x.q} value={x.q}>{x.q}</option>)}</optgroup>}
          {bq.all.map(g => <optgroup key={g.value} label={g.value}>{g.qs.map(q => <option key={q} value={q}>{q}</option>)}</optgroup>)}
        </select></Field>
      : <>
        <Field label={tr('Pick a topic', 'اختار موضوع')}><select dir="ltr" data-testid="mock-question" value={question} onChange={e => { setQuestion(e.currentTarget.value); setCustom(''); }}>
          <option value="">Let the interviewer choose</option>{PRESETS[kind].map(q => <option key={q} value={q}>{q}</option>)}</select></Field>
        <Field label={tr('Or write your own question', 'أو اكتب سؤالك')}><input dir="ltr" value={custom} onInput={e => setCustom(e.currentTarget.value)} placeholder="Design a ride-sharing service." /></Field></>}
    {kind === 'coding' && <p class="pz-sub iv-note">{tr('Note: automated grading is unavailable for Coding; you will self-score after the interview.', 'ملاحظة: التقييم الآلي للـ Coding مش متاح، هتقيّم نفسك بعد المقابلة.')}</p>}
    <Button size="lg" block icon="mic" onClick={start} data-testid="mock-start">{tr('Start interview', 'ابدأ المقابلة')}</Button>
  </div>;

  if (phase === 'chat') return <div class={'iv-mock iv-chat' + (design ? ' iv-split' : '')} data-pane={pane} data-testid="mock-chat">
    <div class="iv-chat-head"><Badge tone="tint"><span dir="ltr">{company.name}</span></Badge><Badge>{kindLabel(kind)}</Badge></div>
    {design && <div class="iv-toggle"><SegmentedControl label={tr('View', 'العرض')} value={pane} onChange={showPane} items={[{ id: 'diagram', label: tr('Diagram', 'الرسمة') }, { id: 'chat', label: tr('Chat', 'المحادثة') }]} /></div>}
    <div class="iv-panes">
      <div class="iv-pane iv-pane-c">
        {picked && <p class="iv-q" dir="ltr">{picked}</p>}
        <div class="iv-log ltr" dir="ltr" ref={scroller} role="log" aria-live="polite" data-testid="mock-log">
          {shown.map((m, i) => <div key={i} class={'iv-msg ' + (m.role === 'model' ? 'bot' : 'me')}><span class="iv-who">{m.role === 'model' ? 'Interviewer' : 'You'}</span><p>{m.text}</p></div>)}
          {busy && <div class="iv-msg bot"><span class="iv-who">Interviewer</span><p>{live || <span class="iv-typing" aria-label={tr('Typing', 'بيكتب')}>...</span>}</p></div>}
        </div>
        {err && <div class="iv-err" role="alert"><p>{err}</p><div class="iv-row">
          <Button size="sm" variant="tinted" onClick={() => stream(msgs)} data-testid="mock-retry">{tr('Try again', 'جرّب تاني')}</Button>
          <Button size="sm" variant="plain" onClick={() => setPhase('manual')}>{tr('Self-score', 'قيّم نفسك')}</Button></div></div>}
        <form class="iv-compose" onSubmit={send}>
          <textarea dir="ltr" rows="3" data-testid="mock-input" aria-label={tr('Your answer', 'إجابتك')} value={draft} disabled={busy} onInput={e => setDraft(e.currentTarget.value)}
            onKeyDown={e => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) send(e); }} placeholder="Type your answer…" />
          <div class="iv-row"><Button type="submit" icon="send" disabled={busy || !draft.trim()} data-testid="mock-send">{tr('Send', 'ابعت')}</Button>
            <Button variant="tinted" tone="danger" onClick={endNow} disabled={userTurns < 1} data-testid="mock-end">{tr('End interview', 'انهي المقابلة')}</Button></div>
        </form>
      </div>
      {design && <div class="iv-pane iv-pane-d"><LiveDiagram graph={graph} onChange={setGraph} state={dState} note={dNote} fitKey={fitKey} /></div>}
    </div>
  </div>;

  if (phase === 'grading') return <div class="iv-mock iv-wait" role="status" data-testid="mock-grading"><span class="iv-spin" aria-hidden="true" /><p>{tr('Grading your interview…', 'بنقيّم مقابلتك…')}</p></div>;

  if (phase === 'manual') return <div class="iv-mock" data-testid="mock-manual">
    <div class="iv-block warn"><h4>{kind === 'coding' ? tr('Self-score', 'قيّم نفسك') : tr('Automated grading unavailable', 'التقييم الآلي مش متاح')}</h4>
      <p><Bx t={err || tr('Rate your performance honestly from 1 to 4.', 'قيّم أداءك بنفسك بصراحة من 1 لـ 4.')} /></p></div>
    <FieldGroup label={tr('Rate your performance from 1 to 4', 'قيّم أداءك من 1 لـ 4')}>
      <div class="iv-selfscore" role="group" aria-label={tr('Your self-score', 'تقييمك لنفسك')}>{[1, 2, 3, 4].map(n => <button type="button" key={n} class="iv-self" aria-pressed={self === n} onClick={() => setSelf(n)} data-testid={`self-${n}`}><b class="num">{AR(n)}</b><span>{SCORE_LABELS[n]}</span></button>)}</div></FieldGroup>
    <Button size="lg" block icon="check" disabled={!self} onClick={saveManual} data-testid="mock-save-manual">{tr('Save score', 'سجّل التقييم')}</Button>
    {kind !== 'coding' && userTurns > 0 && <Button variant="tinted" block onClick={() => grade(msgs)}>{tr('Retry automated grading', 'جرّب التقييم الآلي تاني')}</Button>}
    <Button variant="plain" block onClick={onExit || restart}>{tr('Exit without saving', 'خروج من غير تسجيل')}</Button>
  </div>;

  return <div class="iv-mock" data-testid="mock-result">
    {feedback ? <ScoreCards kind={kind} feedback={feedback} company={company} />
      : <div class="iv-overall"><ProgressRing value={self / 4} size={84} stroke={9} label={tr('Your score', 'تقييمك')}><span class="num iv-overall-n">{AR(self)}<small>/4</small></span></ProgressRing><div><h3 class="iv-h">{tr('Your score:', 'تقييمك:')} {SCORE_LABELS[self]}</h3></div></div>}
    {savedId && <p class="iv-saved" data-testid="mock-saved"><Bx t={tr('✓ Saved to your mocks', '✓ اتسجلت في مقابلاتك')} /></p>}
    {design && graph.nodes.length > 0 && <DesignReview graph={graph} question={picked} transcript={transcript(msgs)} onAsk={askFollowup} onPersist={persistReview} />}
    <Button size="lg" block onClick={onExit || restart} data-testid="mock-done">{tr('Done', 'تمام')}</Button>
    <Button variant="tinted" block onClick={restart}>{tr('Another interview', 'مقابلة تانية')}</Button>
  </div>;
}
