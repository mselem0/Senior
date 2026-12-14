// Context-aware, anti-shortcut AI prompts for external LLMs (ChatGPT / Claude / Gemini) and the Mentor.
// Every prompt asks the AI to quiz, hint, critique, or red-team — never to replace reading or solo struggle.
import { isAr, tr } from '../lib/i18n.js';

const stageName = stage => (stage?.title ? stage.title : '');

export function learnPrompt(day, stage) {
  const title = day?.title || '';
  const st = stageName(stage);
  const topics = day?.lesson?.learn || (day?.focus || []).join('; ') || (day?.read?.[0] ? `${day.read[0].start} -> ${day.read[0].stop}` : '');
  const scope = topics ? topics.slice(0, 320) : title;
  if (isAr()) {
    return [
      `أنا بذاكر جلسة "${title}"${st ? ` (${st})` : ''}.`,
      `المفاهيم الأساسية في الجلسة: ${scope}`,
      ``,
      `القاعدة: متلخّصليش الدرس ومتدنيش محاضرة طويلة.`,
      `اعمل الآتي فقط:`,
      `1) إدّيني مثال كود مصغّر (8–12 سطر) أو سيناريو فخ (Trap) يختبر أدق نقطة أو فرق خفي في الموضوع ده.`,
      `2) اسألني: "الناتج أو السلوك المتوقع إيه وليه؟" واستنى إجابتي الأول من غير ما تقول الحل.`,
      `3) بعد ما أجاوب، صحّحلي بصراحة وقولي القاعدة في سطرين لو غلطت.`,
    ].join('\n');
  }
  return [
    `I just studied "${title}"${st ? ` (${st})` : ''}.`,
    `Core scope: ${scope}`,
    ``,
    `Rule: Do NOT summarize the chapter or give a long lecture.`,
    `Do only this:`,
    `1) Give me ONE tiny 8–12 line code snippet or tricky edge-case scenario testing the sharpest nuance in this topic.`,
    `2) Ask me "What happens / what is the output and why?" and WAIT for my answer without revealing it.`,
    `3) Once I reply, grade me strictly and explain the core rule in 2–3 lines if I missed anything.`,
  ].join('\n');
}

export function hintPrompt(day, problem, savedCode = '') {
  const name = problem?.name || day?.title || '';
  const url = problem?.url || '';
  const codeBlock = savedCode?.trim()
    ? savedCode.trim()
    : isAr()
      ? '[اكتب هنا فكرتك الحالية + الكود اللي حاولت بيه]'
      : '[PASTE YOUR CURRENT THINKING + ATTEMPTED CODE HERE]';
  if (isAr()) {
    return [
      `بحل مسألة "${name}"${url ? ` (${url})` : ''}.`,
      `حاولت لوحدي فوق 30 دقيقة ومحتاج زقّة واحدة بس.`,
      ``,
      `القاعدة الصارمة: ممنوع تكتب الحل الكامل أو الخوارزمية كاملة.`,
      `إدّيني **تلميح واحد في سطر واحد فقط** يشاور على الفكرة اللي ناقصاني أو الغلطة المنطقية في محاولتي دي:`,
      ``,
      codeBlock,
    ].join('\n');
  }
  return [
    `I am solving "${name}"${url ? ` (${url})` : ''}.`,
    `I struggled solo for 30+ minutes and want ONE small nudge only.`,
    ``,
    `STRICT RULE: Do NOT write the solution code or reveal the full algorithm.`,
    `Give me ONE single-line hint pointing to the missing invariant or logical flaw in my attempt below:`,
    ``,
    codeBlock,
  ].join('\n');
}

export function reviewPrompt(day, problem, savedCode = '') {
  const name = problem?.name || day?.title || '';
  const codeBlock = savedCode?.trim()
    ? savedCode.trim()
    : isAr()
      ? '[الزق كودك المقبول هنا + التعقيد الزمني/المكاني اللي حسبته]'
      : '[PASTE YOUR ACCEPTED CODE + YOUR COMPLEXITY ESTIMATE HERE]';
  if (isAr()) {
    return [
      `أنا حليت مسألة "${name}" لوحدي واتقبلت. انقد كودي كأنك مقابِل في شركة Tech:`,
      `1) هل فيه Edge cases خطيرة كنت ممكن أقع فيها في الانترفيو؟`,
      `2) راجع حسابي للـ Time & Space Complexity.`,
      `3) هل فيه كتابة أنضف أو أسرع باستخدام Idiomatic Modern C++ / STL؟ (بمقارنة عملية بدون تهويل).`,
      ``,
      codeBlock,
    ].join('\n');
  }
  return [
    `I solved "${name}" solo and got Accepted. Critique my code like a strict Tech interviewer:`,
    `1) Any hidden edge cases or overflow/off-by-one risks I missed?`,
    `2) Verify my Time & Space complexity analysis.`,
    `3) Could this be cleaner or faster using idiomatic Modern C++ / STL without over-engineering?`,
    ``,
    codeBlock,
  ].join('\n');
}

export function redTeamPrompt(day, stage) {
  const title = day?.title || '';
  const st = stageName(stage);
  const task = day?.extra || day?.lesson?.apply || (day?.project || []).join('; ') || title;
  if (isAr()) {
    return [
      `أنا شغال على التطبيق العملي لجلسة "${title}"${st ? ` (${st})` : ''}.`,
      `المطلوب في التطبيق: ${task.slice(0, 380)}`,
      ``,
      `العب دور Senior Staff Engineer صارم (Red-Teamer) وهاجم تصميمي/حلي اللي تحت:`,
      `- طلعلي أسوأ 3 نقاط ضعف: Race condition، ثغرة أمان/صلاحيات (Least Privilege)، Single Point of Failure، أو تكلفة/Latency عالية.`,
      `- اسألني **سؤال واحد في المرة** وإستنى دفاعي قبل ما تديني التصحيح.`,
      ``,
      `[اكتب أو الزق هنا تصميمك / الـ SQL / الكود]`,
    ].join('\n');
  }
  return [
    `I am working on the hands-on deliverable for "${title}"${st ? ` (${st})` : ''}.`,
    `Deliverable scope: ${task.slice(0, 380)}`,
    ``,
    `Act as a strict Senior Staff Engineer (Red-Teamer) attacking my design/solution below:`,
    `- Find the top 3 failure modes: race conditions, authorization/least-privilege flaws, single points of failure, or cost/p99 latency cliffs.`,
    `- Ask me ONE tough probing question at a time and wait for my defense before correcting me.`,
    ``,
    `[PASTE YOUR DESIGN / SCHEMA / CODE / TRADE-OFFS HERE]`,
  ].join('\n');
}

export function recallPrompt(day, stage) {
  const title = day?.title || '';
  const st = stageName(stage);
  const qs = (day?.recall || []).filter(Boolean);
  const qList = qs.length ? qs.map((q, i) => `  ${i + 1}. ${q}`).join('\n') : `  - Core mechanisms, failure modes, and trade-offs of ${title}`;
  if (isAr()) {
    return [
      `خلّصت مذاكرة جلسة "${title}"${st ? ` (${st})` : ''} وعايز أختبر تثبيت المعلومة (Closed-Book).`,
      `محاور المراجعة:`,
      qList,
      ``,
      `القواعد:`,
      `1) اسألني 5 أسئلة ذكية/فخ (Trap questions) متدرجة الصعوبة — **سؤال واحد في كل رسالة**.`,
      `2) استنى إجابتي، وصحّحلي بصراحة وبدون مجاملة (قولي إيه اللي فاهمه فعلاً وإيه اللي ناقص).`,
      `3) في الآخر، لخّصلي أخطائي في سطر أو سطرين بس عشان أسجلهم في كشكول الأخطاء (Mistake Log).`,
    ].join('\n');
  }
  return [
    `I finished "${title}"${st ? ` (${st})` : ''} and want a strict closed-book recall check.`,
    `Target checkpoints:`,
    qList,
    ``,
    `Rules:`,
    `1) Ask me 5 sharp trick/adversarial questions — ONE question per turn.`,
    `2) Wait for my answer from memory, then grade me strictly with zero flattery (point out vague hand-waving).`,
    `3) At the end, summarize only what I missed in 1–3 concise bullets for my Mistake Log.`,
  ].join('\n');
}

export function promptTitle(kind) {
  return {
    learn: tr('Concept Micro-Quiz', 'اختبار الفهم السريع'),
    hint: tr('1-Line Hint (30m+ stuck)', 'تلميح سطر واحد (+30د)'),
    review: tr('Senior Code Review', 'مراجعة كود انترفيو'),
    redteam: tr('Red-Team Design Critic', 'مهاجمة التصميم (Red-Team)'),
    recall: tr('Closed-Book Recall Quiz', 'اختبار قفل الجلسة (Recall)'),
  }[kind] || '';
}
