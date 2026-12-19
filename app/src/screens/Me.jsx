// Account sheet content: profile header, grouped settings, backup, AI, and the danger zone.
import { useEffect, useState } from 'preact/hooks';
import { useStore, update, getState, setUi, isOnline, syncStatus } from '../sync/store.js';
import { PLAN } from '../lib/game.js';
import { studyWeekdays } from '../game/plan.js';
import { applySetting, setBlocks, setWeekdays, toggleWeekday, setTheme, setLang, setMuted, recordedDays, clearDay as clearDayEvidence, resetAllProgress, validateBackup, restoreBackup, todaySummary } from '../game/views.js';
import { today } from '../game/dates.js';
import { aiStatus, testAiProvider } from '../ai/api.js';
import { mergeBackup, summaryText } from '../game/backup.js';
import { weeklyIcs } from '../study/ics.js';
import { notifySupported, notifyPermission, enableNotifications } from '../study/notify.js';
import { Heatmap } from '../ui/Heatmap.jsx';
import { AR, Bx, Icon, play, toast } from '../lib/ui.jsx';
import { tr } from '../lib/i18n.js';
import { ListSection, ListRow, SegmentedControl, Button, ProgressRing } from '../ui/index.js';
import { Field, FieldGroup } from '../ui/extra.jsx';
import { closeAccount } from '../ui/router.js';
import '../ui/account.css';

const setSetting = fn => update(st => applySetting(st, fn));
const getDays = () => tr(['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت']);

const downloadBackup = () => {
  const a = document.createElement('a'), url = URL.createObjectURL(new Blob([JSON.stringify(getState(), null, 2)], { type: 'application/json' }));
  a.href = url; a.download = `rehlti-${today()}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
};

const downloadIcs = (settings, time) => {
  const text = weeklyIcs({ start: settings.start, settings, time }), a = document.createElement('a');
  const url = URL.createObjectURL(new Blob([text], { type: 'text/calendar;charset=utf-8' }));
  a.href = url; a.download = 'rehlti-schedule.ics'; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  return text;
};

/** Shown instead of a silent failure when /api is unreachable: sync then goes through files. */
function OfflineMode() {
  if (isOnline()) return <ListSection header={tr('Sync', 'المزامنة')}><ListRow icon="live" tone="green" title={tr('Server connected', 'السيرفر شغال')} subtitle={syncStatus()} /></ListSection>;
  return <ListSection header={tr('Sync', 'المزامنة')} footer={tr('Without the local server, devices do not auto-sync. Export a JSON file from one device and merge it on the other under Backup. Everything is saved locally on this device.', 'من غير سيرفر مفيش مزامنة تلقائية بين الأجهزة. صدّر نسخة JSON من جهاز، وادمجها في الجهاز التاني من «النسخ الاحتياطي». كل حاجة بتتحفظ على الجهاز ده في الأوقات دي.')}>
    <li class="ac-pad ac-offline" role="status" data-testid="offline-banner"><b>{tr('Offline mode', 'وضع بدون سيرفر')}</b><span>{syncStatus()}. {tr('Sync via JSON files.', 'المزامنة بتتم عن طريق الملفات.')}</span></li>
  </ListSection>;
}

function Header({ state }) {
  const t = todaySummary(PLAN, state);
  return <header class="ac-head">
    <span class="ac-avatar" aria-hidden="true"><Icon name="user" size={30} /></span>
    <div class="ac-who"><h3>{tr('Senior', 'سنيور')}</h3><p><Bx t={tr('Senior — FAANG & Systems Roadmap', PLAN.title)} /></p>
      <p class="ac-plan">{tr(`${AR(t.completedSessions)} of ${AR(PLAN.days.length)} sessions · ${AR(t.passedStages)} stages`, `${AR(t.completedSessions)} من ${AR(PLAN.days.length)} جلسة · ${AR(t.passedStages)} مراحل`)}</p></div>
    <ProgressRing value={t.sessionPercent / 100} size={52} stroke={6} label={tr('Plan progress', 'تقدم الخطة')}><span class="num ac-pct">{AR(t.sessionPercent)}%</span></ProgressRing>
  </header>;
}

const PROVIDER_OPTIONS = [
  ['agy', 'Antigravity (agy)'],
  ['codex', 'Codex (codex)'],
  ['claude', 'Claude Code (claude)'],
  ['gemini-cli', 'Gemini CLI (gemini)'],
  ['ollama', 'Ollama (ollama)'],
  ['custom', 'Custom CLI'],
  ['gemini-api', 'Gemini API (Key)'],
];

function Settings({ state }) {
  const s = state.settings, [net, setNet] = useState(null), [ai, setAi] = useState(null);
  const [provider, setProvider] = useState('agy');
  const [key, setKey] = useState(''), [model, setModel] = useState(''), [effort, setEffort] = useState(''), [customCommand, setCustomCommand] = useState('');
  const [msg, setMsg] = useState(''), [testing, setTesting] = useState(false);
  const [blocks, setBlocksDraft] = useState({ ...s.blocks });
  const [weekdays, setWeekdaysDraft] = useState(studyWeekdays(s));
  const importJson = async e => {
    const input = e.currentTarget, file = input.files?.[0]; if (!file) return;
    try { if (file.size > 10_000_000) throw Error(tr('File is too large.', 'ملف كبير جدًا.')); const data = JSON.parse(await file.text());
      if (!confirm(tr('Restore study progress from this backup? We will download a copy of your current progress first. External notes and PDF annotations stay safe.', 'استرجاع سجل المذاكرة من النسخة؟ هننزّل نسخة من السجل الحالي أولًا. النوتس الخارجية وتعليقاتك الحالية محفوظة.'))) return;
      validateBackup(data, file.size);
      downloadBackup(); update(st => restoreBackup(st, data)); toast('✓', tr('Backup restored', 'تم استرجاع السجل'), tr('Review your progress and study days.', 'راجع تقدمك وأيام المذاكرة.'));
    } catch (err) { toast('!', tr('Restore failed', 'تعذر الاسترجاع'), err.message); } finally { input.value = ''; }
  };
  const [mergeMsg, setMergeMsg] = useState(''), [time, setTime] = useState('20:00'), [perm, setPerm] = useState(notifyPermission());
  const mergeJson = async e => {
    const input = e.currentTarget, file = input.files?.[0]; if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      const { merged, summary } = mergeBackup(getState(), data, file.size);
      update(st => { Object.assign(st, merged); });
      const text = summaryText(summary); setMergeMsg(text); toast('✓', tr('Backup merged', 'تم دمج النسخة'), text);
    } catch (err) { setMergeMsg(''); toast('!', tr('Merge failed', 'تعذر الدمج'), err.message); } finally { input.value = ''; }
  };
  const toggleNotify = async on => {
    if (!on) { setSetting(st => { st.notify = false; }); return; }
    const r = await enableNotifications(); setPerm(r);
    if (r === 'granted') { setSetting(st => { st.notify = true; }); toast('🔔', tr('Notifications enabled', 'التنبيهات شغالة'), tr('You will get a notification when a block ends.', 'هيجيلك إشعار لما البلوك يخلص.')); }
    else toast('!', r === 'unsupported' ? tr('Browser does not support notifications', 'المتصفح مش بيدعم الإشعارات') : tr('Permission denied', 'الإذن مرفوض'), tr('Enable notifications for this site in your browser settings.', 'فعّل الإشعارات للموقع من إعدادات المتصفح.'));
  };
  const exportIcs = () => { try { downloadIcs(s, time); toast('📅', tr('Calendar exported', 'اتصدّر ملف التقويم'), tr('Open it in your Calendar app.', 'افتحه في تطبيق التقويم.')); } catch (err) { toast('!', tr('Export failed', 'تعذر التصدير'), err.message); } };
  useEffect(() => {
    fetch('/api/net').then(r => (r.ok ? r.json() : null)).then(d => d?.url && setNet(d)).catch(() => {});
    aiStatus().then(x => {
      setAi(x);
      if (x.provider) setProvider(x.provider);
      setModel(x.model || '');
      setEffort(x.effort || '');
      setCustomCommand(x.customCommand || '');
    }).catch(() => {});
  }, []);
  const setBlock = (k, v) => { const nb = { ...blocks, [k]: v }; setBlocksDraft(nb); update(st => { setBlocks(st, nb); }); };
  const saveAi = async () => {
    const body = { provider, model: model.trim(), effort, customCommand: customCommand.trim() };
    if (key.trim()) body.apiKey = key.trim();
    try {
      const r = await fetch('/api/ai/config', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error);
      setKey('');
      setAi(j);
      setMsg(tr('Saved ✓', 'اتحفظ ✓'));
    } catch (e) { setMsg(e.message || tr('Could not save.', 'مقدرتش أحفظ.')); }
  };
  const testAi = async () => {
    setTesting(true);
    setMsg(tr('Testing connection…', 'بيجرب الاتصال…'));
    try {
      const payload = { provider, model: model.trim(), effort, customCommand: customCommand.trim() };
      if (key.trim()) payload.apiKey = key.trim();
      const res = await testAiProvider(payload);
      const sec = res.ms ? ` (${(res.ms / 1000).toFixed(1)}s)` : '';
      setMsg(tr(`Connected ✓${sec}: ${res.reply || 'OK'}`, `متصل بنجاح ✓${sec}: ${res.reply || 'OK'}`));
    } catch (e) { setMsg(e.message || tr('Connection test failed.', 'فشل اختبار الاتصال.')); }
    finally { setTesting(false); }
  };
  const resetAiUsage = async () => {
    if (!confirm(tr('Reset today\'s local Mentor request counter?', 'تصفّر عداد طلبات المرشد المحلي لليوم؟'))) return;
    try { const r = await fetch('/api/ai/usage/reset', { method: 'POST' }); const result = await r.json(); if (!r.ok) throw new Error(result.error || tr('Failed to reset counter.', 'تعذر تصفير العداد.')); setAi(result); setMsg(tr('Daily local counter reset.', 'اتصفّر عداد الطلبات المحلي لليوم.')); }
    catch (e) { setMsg(e.message || tr('Failed to reset counter.', 'تعذر تصفير العداد.')); }
  };
  const copyNet = async () => { try { await navigator.clipboard?.writeText(net.url); } catch { /* ignore */ } toast('📱', tr('Link copied', 'اتنسخ اللينك'), net.url); };
  const days = getDays();
  return <>
    <ListSection header={tr('Language', 'اللغة')}>
      <li class="ac-pad"><SegmentedControl label={tr('Language', 'اللغة')} items={[{ id: 'en', label: 'English' }, { id: 'ar', label: 'العربية' }]} value={s.lang || 'en'} onChange={l => update(st => setLang(st, l))} /></li>
    </ListSection>

    <ListSection header={tr('Study Schedule', 'جدول المذاكرة')} footer={tr(`Recommended target: 3 hrs. Your current split: ${AR(+blocks.read + +blocks.solve + +blocks.recall)} min.`, `الهدف المقترح 3 ساعات. إجمالي تقسيمك الحالي: ${AR(+blocks.read + +blocks.solve + +blocks.recall)} دقيقة.`)}>
      <li class="ac-pad">
        <Field label={tr('Start date', 'تاريخ البداية')}><input type="date" value={s.start || ''} onChange={e => e.currentTarget.value && setSetting(st => { st.start = e.currentTarget.value; })} /></Field>
        <FieldGroup label={tr('Pick 5–6 study days per week (6 days × 3h = 18h core + up to 6h career & reviews)', 'اختار 5–6 أيام مذاكرة في الأسبوع (6 أيام × 3 ساعات = 18 ساعة أساسية + حتى 6 ساعات للمسار المهني والمراجعات)')}>
          <div class="ac-days">{days.map((name, n) => <button key={n} class="chip-btn" aria-pressed={weekdays.includes(n)} onClick={() => setWeekdaysDraft(d => toggleWeekday(d, n))}>{name}</button>)}</div>
        </FieldGroup>
        <Button variant="tinted" size="sm" disabled={weekdays.length < 5 || weekdays.length > 6} onClick={() => { update(st => { setWeekdays(st, weekdays); }); toast('✓', tr('Schedule saved', 'اتحفظ الجدول'), tr('Completed dates remain preserved.', 'تواريخ الإنجاز السابقة محفوظة.')); }}>{tr(`Save ${AR(weekdays.length)} days/wk`, `حفظ ${AR(weekdays.length)} أيام/أسبوع`)}</Button>
        <div class="ac-blocks">{[['read', tr('Read', 'قراءة')], ['solve', tr('Solve', 'مسائل')], ['recall', tr('Recall', 'مراجعة')]].map(([k, l]) => <Field key={k} label={tr(`${l} (min)`, `${l} (دقيقة)`)}><input class="num" type="number" inputMode="numeric" min="5" max="240" value={blocks[k]} onInput={e => setBlock(k, e.currentTarget.value)} /></Field>)}</div>
      </li>
    </ListSection>

    <ListSection header={tr('Reminders', 'التذكيرات')} footer={tr('Alerts fire when a block finishes while the app is open. Scheduled push requires a server; exporting the calendar lets your device remind you 10 min before each block.', 'التنبيه بيظهر لما البلوك يخلص والتطبيق مفتوح أو شغال في الخلفية. التذكير المجدول (push) محتاج سيرفر وغير مدعوم هنا؛ ملف التقويم بيخلّي تقويم جهازك هو اللي يفكّرك قبل كل بلوك بـ 10 دقايق.')}>
      <ListRow icon="clock" tone="orange" title={tr('End-of-block alert', 'إشعار آخر البلوك')} subtitle={!notifySupported() ? tr('Browser does not support notifications', 'المتصفح مش بيدعم الإشعارات') : perm === 'denied' ? tr('Permission denied in browser', 'الإذن مرفوض من المتصفح') : null} aria-label={tr('End-of-block alert', 'إشعار آخر البلوك')} toggle={{ checked: Boolean(s.notify) && perm === 'granted', onChange: toggleNotify }} />
      <li class="ac-pad">
        <Field label={tr('Study start time', 'وقت بداية المذاكرة')}><input type="time" value={time} onInput={e => setTime(e.currentTarget.value)} /></Field>
        <Button variant="tinted" size="sm" disabled={!s.start || !time} onClick={exportIcs}>{tr('Export weekly calendar (.ics)', 'تصدير جدول الأسبوع (.ics)')}</Button>
      </li>
    </ListSection>

    <ListSection header={tr('Appearance', 'المظهر')}>
      <li class="ac-pad"><SegmentedControl label={tr('Appearance', 'المظهر')} items={[{ id: 'system', label: tr('System', 'تلقائي') }, { id: 'light', label: tr('Light', 'فاتح') }, { id: 'dark', label: tr('Dark', 'غامق') }]} value={s.theme || 'system'} onChange={k => update(st => setTheme(st, k))} /></li>
    </ListSection>

    <ListSection header={tr('Sound', 'الصوت')}>
      <ListRow icon="volume" tone="orange" title={tr('Sound effects', 'الأصوات')} subtitle={s.muted ? tr('Muted', 'الأصوات مقفولة') : tr('Enabled', 'الأصوات شغالة')} aria-label={tr('Sound effects', 'الأصوات')} toggle={{ checked: !s.muted, onChange: on => { update(st => setMuted(st, !on)); if (on) play(s.sound, 'up', false); } }} />
    </ListSection>

    <ListSection header={tr('AI Mentor · Local CLI', 'المساعد الذكي · محلي')} footer={tr('Runs through your selected local terminal CLI without an API key (saved locally on your Mac). Leave Model empty to use the CLI default.', 'بيشتغل من خلال أداة التيرمنال المحلية على الماك من غير API key. سيب حقل الموديل فاضي لو عايز الافتراضي بتاع الأداة.')}>
      <ListRow icon="mentor" tone="blue" title={tr('Status', 'الحالة')} value={ai ? (ai.configured ? `${tr('Active', 'شغال')} · ${ai.providerLabel || ai.provider}${ai.model ? ` (${ai.model})` : ''}` : tr('Not configured', 'مش متظبّط')) : '…'} />
      <ListRow icon="chart" tone="plain" title={tr('Requests today', 'طلبات النهارده')} value={<span class="num">{AR(ai?.requestsToday || 0)}</span>} />
      <li class="ac-pad">
        <Field label={tr('Terminal LLM CLI', 'أداة التيرمنال')}>
          <select dir="ltr" value={provider} onChange={e => {
            const next = e.currentTarget.value;
            setProvider(next);
            if (next !== 'gemini-api' && model === 'gemini-3.5-flash-lite') setModel('');
          }}>
            {PROVIDER_OPTIONS.map(([id, fallbackLabel]) => {
              const info = ai?.available?.[id];
              const lbl = info?.label || fallbackLabel;
              const suffix = info && id !== 'custom' && id !== 'gemini-api' ? (info.installed ? ' ✓' : tr(' (not installed)', ' (غير مثبتة)')) : '';
              return <option key={id} value={id}>{lbl}{suffix}</option>;
            })}
          </select>
        </Field>
        {provider === 'custom' && (
          <Field label={tr('Command', 'الأمر')}>
            <input dir="ltr" placeholder="llm -m gpt-4o-mini" value={customCommand} onInput={e => setCustomCommand(e.currentTarget.value)} />
          </Field>
        )}
        {provider === 'gemini-api' && (
          <Field label="API key">
            <input type="password" autocomplete="off" dir="ltr" placeholder={ai?.hasApiKey ? tr('•••••••• (enter new key to replace)', '•••••••• (اكتب جديد لو عايز تغيّره)') : 'AIza…'} value={key} onInput={e => setKey(e.currentTarget.value)} />
          </Field>
        )}
        <Field label={tr('Model (optional)', 'الموديل (اختياري)')}>
          <input dir="ltr" placeholder={provider === 'ollama' ? 'llama3.2' : tr('Leave empty for CLI default', 'سيبه فاضي للافتراضي')} value={model} onInput={e => setModel(e.currentTarget.value)} />
        </Field>
        {(provider === 'agy' || provider === 'codex' || provider === 'claude') && (
          <Field label={tr('Effort level', 'قوة التفكير')}>
            <select dir="ltr" value={effort} onChange={e => setEffort(e.currentTarget.value)}>
              <option value="">{tr('Auto (CLI default)', 'تلقائي')}</option>
              <option value="low">{tr('Low (fast)', 'خفيف (سريع)')}</option>
              <option value="medium">{tr('Medium (balanced)', 'متوسط (متوازن)')}</option>
              <option value="high">{tr('High (deeper)', 'عالي (أعمق)')}</option>
              <option value="xhigh">{tr('XHigh (max)', 'أقصى قوة')}</option>
            </select>
          </Field>
        )}
        <div class="ac-actions">
          <Button variant="tinted" size="sm" onClick={saveAi}>{tr('Save Mentor', 'حفظ المرشد')}</Button>
          <Button variant="tinted" size="sm" disabled={testing} onClick={testAi}>{testing ? tr('Testing…', 'بيجرب…') : tr('Test Connection', 'اختبار الاتصال')}</Button>
          <Button variant="plain" size="sm" disabled={!ai?.requestsToday} onClick={resetAiUsage}>{tr('Reset today\'s count', 'تصفير عداد اليوم')}</Button>
        </div>
        {msg && <p class="ac-msg" role="status">{msg}</p>}
      </li>
    </ListSection>

    <ListSection header={tr('Backup', 'النسخ الاحتياطي')} footer={tr('Progress is stored locally on your Mac with daily backups.', 'السجل محفوظ محليًا على الماك ومعاه نسخة يومية.')}>
      <ListRow icon="copy" tone="plain" title={tr('Export progress JSON', 'صدّر التقدم JSON')} chevron onClick={downloadBackup} />
      <li class="row"><label class="row-hit ac-file"><span class="row-icon plain"><Icon name="redo" size={20} /></span><span class="row-main"><span class="row-title"><Bx t={tr('Restore from JSON', 'استرجاع نسخة JSON')} /></span></span><Icon name="chevron" size={16} class="row-chev" /><input type="file" accept="application/json,.json" hidden onChange={importJson} /></label></li>
      <li class="row"><label class="row-hit ac-file"><span class="row-icon plain"><Icon name="copy" size={20} /></span><span class="row-main"><span class="row-title">{tr('Merge from another device', 'دمج نسخة من جهاز تاني')}</span></span><Icon name="chevron" size={16} class="row-chev" /><input type="file" accept="application/json,.json" hidden data-testid="merge-input" onChange={mergeJson} /></label></li>
      {mergeMsg && <li class="ac-pad"><p class="ac-msg" role="status" data-testid="merge-summary">{tr('Merged:', 'اتدمج:')} {mergeMsg}</p></li>}
      {net?.url && <ListRow icon="live" tone="plain" title={tr('Mobile LAN link', 'لينك الموبايل')} value={<bdi class="mono" dir="ltr">{net.ip}:{net.port}</bdi>} chevron onClick={copyNet} />}
    </ListSection>
  </>;
}

function Danger({ state }) {
  const recorded = recordedDays(PLAN, state);
  const clearDay = day => {
    if (!confirm(tr(`Clear records for day ${AR(day.sequence || day.day)}? Reading, problems, recall grades, and quiz ticks will be cleared. Study minutes and notes stay saved.`, `تمسح تسجيلات يوم ${AR(day.sequence || day.day)}؟ القراءة والمسائل وتقييمات المراجعة والكويز هيتلغوا. وقت المذاكرة والنوتس هيفضلوا محفوظين.`))) return;
    update(st => clearDayEvidence(st, day));
    toast('✓', tr('Session cleared', 'اتمسح تسجيل اليوم'), tr('You can record it again from the Plan.', 'تقدر تسجّله من جديد من الخطة.'));
  };
  const reset = () => {
    if (!confirm(tr('Reset all study progress? All day logs, problems, practice, interviews, usage time, and XP will be reset. Notes, book annotations, and settings remain intact. A JSON backup will be downloaded first.', 'تصفّر تقدم المذاكرة كله؟ كل تسجيلات الأيام والمسائل والتمرين والمقابلات وتجهيزاتها ووقت الاستخدام وXP هيتصفّروا. النوتس وتعليقات الكتب والإعدادات هيفضلوا. هننزّل نسخة JSON من السجل قبل التصفير.'))) return;
    downloadBackup();
    update(st => resetAllProgress(st));
    setUi({ viewDay: null, step: null });
    toast('✓', tr('Progress reset', 'اتصفّر التقدم'), tr('You can start fresh from day 1.', 'تقدر تبدأ تسجيل مذاكرتك من أول يوم.'));
  };
  return <>
    <ListSection header={tr(`Danger Zone · Recorded (${AR(recorded.length)})`, `منطقة الخطر · الأيام المسجّلة (${AR(recorded.length)})`)} footer={recorded.length ? tr('Clearing a session removes only its completion marks; notes and time stay saved.', 'مسح اليوم بيلغي تسجيلاته بس؛ النوتس ووقت المذاكرة بيفضلوا.') : tr('No recorded sessions yet.', 'مفيش إنجازات أيام مسجّلة لسه.')} class="ac-danger">
      {recorded.map(day => <li class="row" key={day.day}><div class="row-hit static">
        <span class="row-main"><span class="row-title">{tr('Day', 'يوم')} {AR(day.sequence || day.day)} · <Bx t={day.title} /></span></span>
        <button class="chip-btn" onClick={() => { setUi({ screen: 'study', viewDay: day.day, step: null }); closeAccount(); }}>{tr('Open', 'افتح')}</button>
        <button class="chip-btn danger" onClick={() => clearDay(day)} aria-label={tr(`Clear day ${AR(day.sequence || day.day)}`, `مسح تسجيلات يوم ${AR(day.sequence || day.day)}`)}>{tr('Clear', 'مسح')}</button>
      </div></li>)}
    </ListSection>
    <ListSection footer={tr('Clears all plan, practice, time, and XP records after downloading a backup. Notes, book ink, and settings stay intact.', 'يمسح إنجازات الخطة والتمارين ووقت المذاكرة وXP، مع تنزيل نسخة احتياطية أولًا. النوتس وتعليقات الكتب والإعدادات تفضل محفوظة.')}>
      <ListRow icon="trash" tone="red" destructive title={tr('Reset all study progress', 'تصفير تقدم المذاكرة كله')} onClick={reset} />
    </ListSection>
  </>;
}

export function Me() {
  const state = useStore();
  return <div class="ac-stack"><Header state={state} /><OfflineMode />
    <section class="hm-card" aria-labelledby="hm-year" data-testid="heatmap-year"><h2 id="hm-year">{tr('Study Year', 'سنة مذاكرة')}</h2><Heatmap state={state} now={today()} weeks={53} label={tr('Year study heatmap', 'خريطة المذاكرة للسنة')} /></section>
    <Settings state={state} /><Danger state={state} /></div>;
}
