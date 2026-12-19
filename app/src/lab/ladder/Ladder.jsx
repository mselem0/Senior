// Scale ladder player: predict what breaks, reveal, learn the fix, grow the system. Loaded with the Lab chunk.
import { useState } from 'preact/hooks';
import { setUi } from '../../sync/store.js';
import { Page, Card, Button, Badge, Bx, EmptyState } from '../../ui/index.js';
import { BackButton } from '../../ui/components.jsx';
import { goBack, openAccount } from '../../ui/router.js';
import { PLAN } from '../../lib/game.js';
import { allPlanDays } from '../../data/plan.js';
import { isAr, tr } from '../../lib/i18n.js';
import { Canvas, Glyph, useSimLoop } from '../sim/Canvas.jsx';
import { caseById, fmtUsers } from './cases.js';

const nm = (g, id) => (id === 'none' ? tr('Nothing will fail', 'مفيش حاجة هتقع') : g.nodes.find(n => n.id === id)?.label || id);

export function Ladder({ id, onOpenSim }) {
  const c = caseById(id);
  const [i, setI] = useState(0), [pick, setPick] = useState(null), [score, setScore] = useState(0), [finished, setFinished] = useState(false);
  const back = () => goBack({ labCase: null });
  const step = c?.steps[Math.min(i, (c?.steps.length || 1) - 1)];
  const revealed = pick != null, kill = revealed && step?.chaos ? step.chaos : {};
  const sim = useSimLoop(step?.graph || { nodes: [], edges: [] }, { chaos: kill, running: true });
  if (!c) return <Page title={tr('Case', 'الحالة')} large={false} leading={<BackButton label={tr('Lab', 'المعمل')} onClick={back} />}><EmptyState icon="map" title={tr('Case not found', 'الحالة مش موجودة')} action={<Button onClick={back}>{tr('Back', 'رجوع')}</Button>} /></Page>;
  const right = pick === step.answer, last = i === c.steps.length - 1;
  const choose = o => { if (revealed) return; setPick(o); if (o === step.answer) setScore(s => s + 1); };
  const next = () => { if (last) setFinished(true); else { setI(i + 1); setPick(null); } };
  const restart = () => { setI(0); setPick(null); setScore(0); setFinished(false); };
  const lesson = () => { const d = allPlanDays(PLAN).find(x => x.id === step.lesson); setUi({ screen: 'plan', lab: false, labCase: null, stage: d?.stageId || 'systems', planDay: d ? d.id : null }); };
  const openSim = () => { onOpenSim(step.graph); setUi({ lab: true, labCase: null }); };
  const hl = revealed ? [{ nodeId: step.answer, kind: step.chaos ? 'spof' : 'bottleneck', ar: step.chaos ? tr('Single point of failure', 'نقطة فشل واحدة') : tr('Bottleneck here', 'عنق الزجاجة هنا') }] : [];
  return <Page title={isAr() ? <Bx t={c.en} /> : c.en} wide onAvatar={openAccount} leading={<BackButton label={tr('Lab', 'المعمل')} onClick={back} />} data-testid="ladder">
    {finished ? <Card class="lad-done" data-testid="ladder-done"><h2 class="lab-h">{tr('Ladder Complete', 'خلّصت السلّم')}</h2><p class="lad-score"><span class="num">{score}/{c.steps.length}</span> {tr('correct predictions', 'توقّعات صح')}</p>
      <p class="lab-empty">{score === c.steps.length ? tr('Great job: you spot bottlenecks before they happen.', 'ممتاز: بتشوف عنق الزجاجة قبل ما يحصل.') : tr('Review the steps you missed, open them in the simulator, and experiment.', 'راجع الخطوات اللي غلطت فيها، وافتحها في المحاكي وجرّب بنفسك.')}</p>
      <div class="lab-bar"><Button onClick={restart}>{tr('Start Over', 'ابدأ من الأول')}</Button><Button variant="tinted" onClick={back}>{tr('Back to Lab', 'رجوع للمعمل')}</Button></div></Card> : <>
    <div class="lad-head"><Badge tone="neutral">{tr('Step', 'الخطوة')} <span class="num">{i + 1}/{c.steps.length}</span></Badge><Badge tone="neutral"><Bx t={`${fmtUsers(step.users)} ${tr('users', 'مستخدم')}`} /></Badge><Badge tone="neutral"><Bx t={`${step.qps} req/s`} /></Badge><Badge tone="green">{tr('Score', 'النتيجة')} <span class="num" data-testid="ladder-score">{score}</span></Badge></div>
    <div class="lab-stage lad-stage"><Canvas graph={step.graph} readOnly running metrics={revealed ? sim.metrics : null} samples={sim.samples} highlights={hl} killed={kill.kill || []} fitKey={c.id + i} label={tr(`Step ${i + 1} diagram`, `مخطط الخطوة ${i + 1}`)} selected={revealed ? step.answer : null} /></div>
    {!revealed ? <Card class="lad-q" data-testid="ladder-predict"><h2 class="lab-h">{tr('What will break?', 'إيه اللي هيقع؟')}</h2><p class="lab-empty">{tr('Pick the node that becomes the bottleneck (or single point of failure) at this load.', 'اختار العقدة اللي هتبقى عنق الزجاجة (أو نقطة الفشل) عند الحمل ده.')}</p>
      <div class="lad-opts">{step.predictOptions.map(o => { const n = step.graph.nodes.find(x => x.id === o); return <button type="button" key={o} class="lab-chip lad-opt" data-testid={'opt-' + o} onClick={() => choose(o)}>{n && <Glyph type={n.type} size={18} />}<b><Bx t={nm(step.graph, o)} /></b></button>; })}</div></Card>
    : <Card class={'lad-a ' + (right ? 'right' : 'wrong')} data-testid="ladder-reveal" role="status"><h2 class="lab-h">{right ? tr('Correct! ', 'صح! ') : tr('Not quite. ', 'مش بالظبط. ')}<span>{tr('Answer:', 'الإجابة:')} <Bx t={nm(step.graph, step.answer)} /></span></h2>
      {!right && <p class="lab-empty">{tr('You picked:', 'اخترت:')} <Bx t={nm(step.graph, pick)} /></p>}
      <p><b>{tr('Problem: ', 'المشكلة: ')}</b><Bx t={step.problem} /></p><p><b>{tr('Fix: ', 'الحل: ')}</b><Bx t={step.fix} /></p><p><b>{tr('Trade-off: ', 'التنازل: ')}</b><Bx t={step.tradeoff} /></p>
      <div class="lab-bar"><Button onClick={next} data-testid="ladder-next">{last ? tr('Finish', 'إنهاء') : tr('Next Step', 'الخطوة الجاية')}</Button><Button variant="tinted" icon="build" onClick={openSim}>{tr('Open in Simulator', 'افتح في المحاكي')}</Button><Button variant="plain" icon="read" onClick={lesson}>{tr('Open Lesson', 'افتح الدرس')}</Button></div></Card>}
    </>}
  </Page>;
}
