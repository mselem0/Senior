// In-app clean article & documentation reader backed by GET /api/reader (with offline cache).
import { useEffect, useRef, useState } from 'preact/hooks';
import { Icon, Bx } from '../lib/ui.jsx';
import { tr } from '../lib/i18n.js';
import { Button } from '../ui/components.jsx';
import { externalBadge } from '../data/books.js';

export function StudyBrief({ title, url, day, onBack, onAskMentor }) {
  const l = day?.lesson || {};
  return (
    <div class="ar-wrap" data-testid="study-brief">
      <div class="ar-bar">
        <Button variant="plain" size="sm" onClick={onBack}>← {tr('Overview', 'ملخص الجلسة')}</Button>
        <span class="ar-title" title={title}><Bx t={title} /></span>
        <span class="spacer" />
        {url && (
          <a class="btn sm ghost" href={url} target="_blank" rel="noopener noreferrer">
            {tr('Source', 'المصدر')} ↗
          </a>
        )}
      </div>
      <div class="ar-scroll">
        <article class="ar-prose">
          <div class="ar-callout">
            <b>{tr('In-App Study Brief', 'دليل مذاكرة مدمج')}</b>
            <p>
              {tr(
                'This book PDF is not yet in Extra/. You can study this chapter directly with your Mentor beside your Notes, or drop Extra/DDIA.pdf into the repo to unlock the built-in PDF viewer automatically.',
                'ملف PDF بتاع الكتاب ده مش موجود حالياً جوه فولدر Extra/. تقدر تذاكر الشابتر مباشرة مع الـ Mentor جنب الـ Notes، أو تحط ملف Extra/DDIA.pdf في المشروع وهيفتح تلقائياً جوه قارئ الـ PDF.'
              )}
            </p>
            <div class="ar-actions">
              <Button variant="filled" size="sm" icon="mentor" onClick={onAskMentor}>
                {tr('Study this chapter with Mentor', 'ذاكر الشابتر ده مع الـ Mentor')}
              </Button>
            </div>
          </div>
          {l.learn && <><h2>{tr('Core Concepts', 'المفاهيم الأساسية')}</h2><p><Bx t={l.learn} /></p></>}
          {l.apply && <><h2>{tr('Practice Task', 'التطبيق العملي')}</h2><p><Bx t={l.apply} /></p></>}
          {l.evidence && <><h2>{tr('Required Evidence', 'دليل التطبيق المطلوب')}</h2><p><Bx t={l.evidence} /></p></>}
        </article>
      </div>
    </div>
  );
}

export function ArticleReader({ url: initialUrl, title: initialTitle, onBack, onAddToNote, onAskMentor }) {
  const [history, setHistory] = useState([{ url: initialUrl, title: initialTitle }]);
  const current = history[history.length - 1];
  const [state, setState] = useState({ loading: true, error: null, data: null });
  const [fontScale, setFontScale] = useState(() => {
    try { return Number(localStorage.getItem('rehlti-reader-scale') || 1) || 1; } catch { return 1; }
  });
  const [copiedSel, setCopiedSel] = useState(false);
  const proseRef = useRef(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    setHistory([{ url: initialUrl, title: initialTitle }]);
  }, [initialUrl, initialTitle]);

  const load = async (targetUrl, refresh = false) => {
    setState({ loading: true, error: null, data: null });
    try {
      const qs = `url=${encodeURIComponent(targetUrl)}${refresh ? '&refresh=1' : ''}`;
      const res = await fetch(`/api/reader?${qs}`);
      const json = await res.json().catch(() => ({ ok: false, error: `HTTP ${res.status}` }));
      if (!res.ok || !json.ok) {
        setState({ loading: false, error: json.error || `HTTP ${res.status}`, data: null });
        return;
      }
      setState({ loading: false, error: null, data: json });
      if (scrollRef.current) scrollRef.current.scrollTop = 0;
    } catch (err) {
      setState({ loading: false, error: err?.message || tr('Could not load page.', 'تعذّر تحميل الصفحة.'), data: null });
    }
  };

  useEffect(() => {
    if (current?.url) load(current.url, false);
  }, [current?.url]);

  const adjustFont = delta => {
    setFontScale(prev => {
      const next = Math.round(Math.max(0.85, Math.min(1.4, prev + delta)) * 100) / 100;
      try { localStorage.setItem('rehlti-reader-scale', String(next)); } catch { /* ignore */ }
      return next;
    });
  };

  const handleLinkClick = e => {
    const a = e.target?.closest?.('a');
    if (!a) return;
    const href = a.getAttribute('href') || '';
    if (!href) return;
    if (href.startsWith('#')) {
      e.preventDefault();
      const id = href.slice(1);
      const target = proseRef.current?.querySelector(`[id="${CSS.escape(id)}"]`) || document.getElementById(id);
      if (target && scrollRef.current) {
        const box = scrollRef.current;
        const top = box.scrollTop + (target.getBoundingClientRect().top - box.getBoundingClientRect().top) - 12;
        box.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
      }
      return;
    }
    if (externalBadge(href)) {
      e.preventDefault();
      window.open(href, '_blank', 'noopener,noreferrer');
      return;
    }
    if (/^https?:\/\//i.test(href)) {
      e.preventDefault();
      setHistory(h => [...h, { url: href, title: a.textContent?.trim() || href }]);
    }
  };

  const sendSelectionToNotes = () => {
    const sel = window.getSelection()?.toString()?.trim();
    const fallback = state.data?.title || current.title;
    const line = sel ? `> ${sel}\n(${fallback} — ${current.url})` : `${fallback} — ${current.url}`;
    onAddToNote?.(line);
    setCopiedSel(true);
    setTimeout(() => setCopiedSel(false), 1400);
  };

  const host = (() => {
    try { return new URL(current.url).hostname.replace(/^www\./, ''); } catch { return ''; }
  })();

  return (
    <div class="ar-wrap" data-testid="article-reader">
      <div class="ar-bar">
        {history.length > 1 ? (
          <Button variant="plain" size="sm" onClick={() => setHistory(h => h.slice(0, -1))}>
            ← {tr('Back', 'رجوع')}
          </Button>
        ) : (
          <Button variant="plain" size="sm" onClick={onBack}>
            ← {tr('Overview', 'ملخص الجلسة')}
          </Button>
        )}
        <span class="ar-title" title={state.data?.title || current.title}>
          <Bx t={state.data?.title || current.title} />
        </span>
        {state.data?.cached && <span class="ar-badge">{tr('Cached', 'أوفلاين')}</span>}
        {host && <span class="ar-host">{host}</span>}
        <span class="spacer" />
        <button type="button" class="sb-nav-ico" onClick={() => adjustFont(-0.1)} title={tr('Smaller text', 'تصغير الخط')} aria-label="Smaller text">A−</button>
        <button type="button" class="sb-nav-ico" onClick={() => adjustFont(0.1)} title={tr('Larger text', 'تكبير الخط')} aria-label="Larger text">A+</button>
        <button type="button" class="sb-nav-ico" onClick={sendSelectionToNotes} title={tr('Send selection to Notes', 'أرسل المحدد للـ Notes')} aria-label="Send to Notes">
          <Icon name={copiedSel ? 'check' : 'notes'} size={14} />
        </button>
        <button type="button" class="sb-nav-ico" onClick={() => load(current.url, true)} title={tr('Refresh from source', 'تحديث من المصدر')} aria-label="Refresh">
          ↻
        </button>
        <button type="button" class="sb-nav-ico" onClick={onAskMentor} title={tr('Ask Mentor', 'اسأل المرشد')} aria-label="Ask Mentor">
          <Icon name="mentor" size={14} />
        </button>
        <a class="btn sm ghost" href={current.url} target="_blank" rel="noopener noreferrer" title={tr('Open original page in browser', 'افتح الصفحة الأصلية في المتصفح')}>↗</a>
      </div>

      <div class="ar-scroll" ref={scrollRef}>
        {state.loading && (
          <div class="ar-status">
            <span class="dots"><i /><i /><i /></span>
            <p class="muted">{tr('Loading article inside Senior…', 'جاري تحميل الصفحة جوه التطبيق…')}</p>
          </div>
        )}
        {!state.loading && state.error && (
          <div class="ar-status ar-error">
            <b>{tr('Could not load this page inside the app', 'تعذّر تحميل الصفحة دي جوه التطبيق')}</b>
            <p class="muted">{state.error}</p>
            <div class="ar-actions">
              <Button variant="filled" size="sm" icon="mentor" onClick={onAskMentor}>
                {tr('Ask Mentor to explain this topic', 'خلّي المرشد يشرحلك الموضوع ده')}
              </Button>
              <Button variant="tinted" size="sm" onClick={() => load(current.url, true)}>
                {tr('Retry', 'إعادة المحاولة')}
              </Button>
              <a class="btn sm" href={current.url} target="_blank" rel="noopener noreferrer">
                {tr('Open in Browser', 'فتح في المتصفح')} ↗
              </a>
            </div>
          </div>
        )}
        {!state.loading && state.data && (
          <article
            ref={proseRef}
            class="ar-prose"
            style={{ fontSize: `${fontScale}em` }}
            onClick={handleLinkClick}
            dangerouslySetInnerHTML={{ __html: state.data.html }}
          />
        )}
      </div>
    </div>
  );
}
