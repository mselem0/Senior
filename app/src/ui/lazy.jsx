// Code-splitting helper: `lazyView(() => import('./X.jsx').then(m => m.X), 'page')` renders a calm skeleton
// while the chunk loads and a retry button if it fails (offline). Styles in ./extra.css.
import { useEffect, useState } from 'preact/hooks';
import { tr } from '../lib/i18n.js';
import './extra.css';

/** Soft pulsing placeholder. variant: page | panel | doc | lines */
export function Skeleton({ variant = 'page', label }) {
  return <div class={'skel skel-' + variant} role="status" aria-live="polite" aria-label={label || tr('Loading', 'جاري التحميل')}>
    {variant === 'page' && <><i class="skel-bar skel-title" /><i class="skel-block" /><i class="skel-block short" /><i class="skel-block" /></>}
    {variant === 'doc' && <><i class="skel-page" /></>}
    {(variant === 'panel' || variant === 'lines') && <><i class="skel-bar" /><i class="skel-bar" /><i class="skel-bar short" /></>}
  </div>;
}

const RELOAD_KEY = 'rehlti-chunk-reload';
const canAutoReload = () => {
  if (typeof window === 'undefined' || typeof navigator === 'undefined' || navigator.onLine === false) return false;
  try {
    const last = Number(sessionStorage.getItem(RELOAD_KEY) || 0);
    if (Date.now() - last < 15_000) return false;
    sessionStorage.setItem(RELOAD_KEY, String(Date.now()));
    return true;
  } catch {
    return false;
  }
};

export function lazyView(loader, variant = 'page') {
  let Comp = null, pending = null;
  const load = () => (pending ||= loader().then(c => {
    Comp = c && typeof c === 'object' && typeof c.default === 'function' ? c.default : c;
  }, e => {
    pending = null;
    if (canAutoReload()) { window.location.reload(); return new Promise(() => {}); }
    throw e;
  }));
  function Lazy(props) {
    const [, force] = useState(0), [failed, setFailed] = useState(false);
    useEffect(() => { if (!Comp) load().then(() => force(n => n + 1), () => setFailed(true)); }, [failed]);
    if (Comp) return <Comp {...props} />;
    const retry = () => {
      pending = null;
      load().then(() => setFailed(false), () => {
        if (typeof window !== 'undefined' && navigator.onLine !== false) window.location.reload();
      });
    };
    if (failed) return <div class={'skel skel-' + variant + ' skel-failed'} role="alert"><p>{tr('Could not load this view. Check your connection.', 'مقدرناش نحمّل الجزء ده. تأكد من الاتصال.')}</p><button type="button" class="btn-ui tinted sm" onClick={retry}>{tr('Try again', 'جرّب تاني')}</button></div>;
    return <Skeleton variant={variant} />;
  }
  Lazy.preload = load;
  return Lazy;
}
