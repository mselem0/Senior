// Focus mode: a minimal full-screen view of the running block. Esc, the close button or a swipe down leaves it.
import { useEffect, useRef, useState } from 'preact/hooks';
import { PLAN } from '../lib/game.js';
import { AR, Bx, Icon, mmss } from '../lib/ui.jsx';
import { tr } from '../lib/i18n.js';
import { toggleTimer, stopTimer, extendTimer, timerActive, timerLeft } from './timer.js';
import { focusTarget } from './focus.js';
import '../ui/focus-mode.css';

export function Focus({ day, step, state, onClose }) {
  const root = useRef(null), touch0 = useRef(null), wantFs = useRef(false);
  const [, tick] = useState(0);
  const t = state.timer;
  useEffect(() => { const id = setInterval(() => tick(n => n + 1), 1000); return () => clearInterval(id); }, []);
  useEffect(() => {
    root.current?.focus();
    const key = e => { if (e.key === 'Escape' || e.key === 'Esc') { e.preventDefault(); onClose(); } };
    const el = root.current;
    const ts = e => { touch0.current = e.touches?.[0]?.clientY ?? e.changedTouches?.[0]?.clientY ?? null; };
    const te = e => { const y0 = touch0.current; touch0.current = null; const y = e.changedTouches?.[0]?.clientY; if (y0 != null && y != null && y - y0 > 90) onClose(); };
    el?.addEventListener('touchstart', ts, { passive: true }); el?.addEventListener('touchend', te, { passive: true });
    let entered = false;
    const fs = () => { if (document.fullscreenElement) entered = true; else if (wantFs.current && entered) onClose(); }; // browser Esc leaves fullscreen first
    window.addEventListener('keydown', key, true); document.addEventListener('fullscreenchange', fs);
    try { const p = root.current?.requestFullscreen?.(); if (p) { wantFs.current = true; p.catch(() => { wantFs.current = false; }); } } catch { /* fallback: the fixed overlay */ }
    return () => {
      window.removeEventListener('keydown', key, true); el?.removeEventListener('touchstart', ts); el?.removeEventListener('touchend', te); document.removeEventListener('fullscreenchange', fs);
      wantFs.current = false; if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {});
    };
  }, []);
  useEffect(() => { if (!timerActive(t)) onClose(); }, [t]);
  if (!timerActive(t)) return null;
  const left = timerLeft(t), over = left < 0, target = focusTarget(day, state.days[day.day], step, PLAN.books);
  return <div ref={root} class={'focus' + (t.running ? '' : ' paused') + (over ? ' over' : '')} role="dialog" aria-modal="true" aria-label={tr('Focus mode', 'وضع التركيز')} tabIndex={-1} data-testid="focus-mode">
    <button class="focus-close" onClick={onClose} aria-label={tr('Close focus mode', 'اقفل وضع التركيز')}><Icon name="close" size={22} /></button>
    <div class="focus-body">
      <p class="focus-step">{step.label}{!t.running && tr(' · Paused', ' · واقف')}</p>
      <div class="focus-clock num" role="timer" aria-label={tr(`Time remaining ${mmss(Math.abs(left))}`, `الوقت المتبقي ${mmss(Math.abs(left))}`)}>{over ? '+' : ''}{mmss(Math.abs(left))}</div>
      <p class="focus-target"><Bx t={target.title} /></p>
    </div>
    <div class="focus-actions">
      <button class="focus-btn" onClick={toggleTimer}><Icon name={t.running ? 'pause' : 'play'} size={20} /><span>{t.running ? tr('Pause', 'إيقاف مؤقت') : tr('Resume', 'كمّل')}</span></button>
      <button class="focus-btn" onClick={() => extendTimer(10)}><span>{tr(`+${AR(10)}m`, `+${AR(10)} د`)}</span></button>
      <button class="focus-btn stop" onClick={() => { stopTimer(); onClose(); }}><Icon name="close" size={18} /><span>{tr('Finish', 'إنهاء')}</span></button>
    </div>
    <p class="focus-hint">{tr('Esc or swipe down to exit', 'Esc أو اسحب لتحت للخروج')}</p>
  </div>;
}
