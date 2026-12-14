// Back-of-envelope estimation drills: seeded generator + order-of-magnitude grader.
import { tr } from '../../lib/i18n.js';

export const KINDS = ['qps', 'storage', 'bandwidth', 'cacheMem', 'servers'];

function rng(seed) {
  let h = 1779033703;
  for (const c of String(seed)) { h = Math.imul(h ^ c.charCodeAt(0), 3432918353); h = (h << 13) | (h >>> 19); }
  let a = h >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const pick = (r, a) => a[Math.floor(r() * a.length)];
const SYS = [
  ['chat app', 'تطبيق دردشة'],
  ['short-video platform', 'منصة فيديو قصير'],
  ['e-commerce store', 'متجر إلكتروني'],
  ['social network', 'شبكة اجتماعية'],
  ['photo service', 'خدمة صور'],
  ['delivery app', 'تطبيق توصيل'],
];
const f = n => (n >= 1e12 ? n / 1e12 + 'T' : n >= 1e9 ? n / 1e9 + 'B' : n >= 1e6 ? n / 1e6 + 'M' : n >= 1e3 ? n / 1e3 + 'K' : String(n));
const SEC = 86400;

/** @returns {{prompt, givens, answer, unit, steps: string[], kind}} */
export function generate(seed = 1, kind) {
  const r = rng(seed), k = KINDS.includes(kind) ? kind : pick(r, KINDS), [sysEn, sysAr] = pick(r, SYS);
  const dau = pick(r, [1e5, 5e5, 1e6, 5e6, 1e7, 5e7, 1e8]), per = pick(r, [2, 5, 10, 20, 50]);
  if (k === 'qps') {
    const answer = (dau * per) / SEC;
    return { kind: k, unit: 'req/s', givens: { dau, perUser: per }, answer,
      prompt: tr(
        `A ${sysEn} has ${f(dau)} daily active users, and each user makes ${per} requests/day. What is the average QPS?`,
        `${sysAr}: عندك ${f(dau)} مستخدم نشط يوميًا، وكل مستخدم بيعمل ${per} طلب في اليوم. كام QPS متوسط؟`
      ),
      steps: [
        tr(`Requests/day = ${f(dau)} × ${per} = ${f(dau * per)}`, `الطلبات في اليوم = ${f(dau)} × ${per} = ${f(dau * per)}`),
        tr('Seconds/day ≈ 86,400 ≈ 10^5', 'اليوم ≈ 86,400 ثانية ≈ 10^5'),
        tr(`QPS ≈ ${f(dau * per)} ÷ 86,400 ≈ ${Math.round(answer)}`, `QPS ≈ ${f(dau * per)} ÷ 86,400 ≈ ${Math.round(answer)}`),
      ] };
  }
  if (k === 'storage') {
    const size = pick(r, [200, 1e3, 1e4, 1e5, 1e6]), years = pick(r, [1, 3, 5]), answer = dau * per * size * 365 * years;
    return { kind: k, unit: 'bytes', givens: { dau, perUser: per, bytes: size, years }, answer,
      prompt: tr(
        `A ${sysEn} has ${f(dau)} daily active users; each writes ${per} items/day of ${f(size)} bytes each. How much storage is needed over ${years} years? (in bytes, e.g. 2TB)`,
        `${sysAr}: ${f(dau)} مستخدم نشط يوميًا، كل واحد بيكتب ${per} عنصر في اليوم، حجم العنصر ${f(size)} بايت. كام تخزين مطلوب في ${years} سنين؟ (بالبايت، مثلًا 2TB)`
      ),
      steps: [
        tr(`Per day = ${f(dau)} × ${per} × ${f(size)} = ${f(dau * per * size)} bytes`, `في اليوم = ${f(dau)} × ${per} × ${f(size)} = ${f(dau * per * size)} بايت`),
        tr('1 year ≈ 365 days → × 365', 'السنة ≈ 365 يوم → × 365'),
        tr(`× ${years} years ≈ ${f(answer)} bytes`, `× ${years} سنين = ${f(answer)} بايت تقريبًا`),
      ] };
  }
  if (k === 'bandwidth') {
    const qps = pick(r, [100, 1e3, 1e4, 5e4, 1e5]), size = pick(r, [1e3, 1e4, 1e5, 1e6]), answer = qps * size;
    return { kind: k, unit: 'bytes/s', givens: { qps, bytes: size }, answer,
      prompt: tr(
        `A ${sysEn} serves ${f(qps)} req/s with an average response of ${f(size)} bytes. What is the egress bandwidth (bytes/s)?`,
        `${sysAr}: ${f(qps)} طلب في الثانية، متوسط الرد ${f(size)} بايت. كام عرض نطاق الخروج (بايت/ثانية)؟`
      ),
      steps: [
        tr('bandwidth = QPS × response size', 'bandwidth = QPS × حجم الرد'),
        tr(`${f(qps)} × ${f(size)} = ${f(answer)} bytes/s`, `${f(qps)} × ${f(size)} = ${f(answer)} بايت/ثانية`),
        tr('× 8 if you want bits/s', '× 8 لو عايزه بالبت'),
      ] };
  }
  if (k === 'cacheMem') {
    const size = pick(r, [500, 1e3, 5e3, 1e4]), frac = 0.2, answer = dau * per * size * frac;
    return { kind: k, unit: 'bytes', givens: { dau, perUser: per, bytes: size, fraction: frac }, answer,
      prompt: tr(
        `A ${sysEn} has ${f(dau)} users × ${per} reads/day with ${f(size)}-byte objects. Caching the hottest 20% (80/20 rule), how much cache memory is needed? (bytes)`,
        `${sysAr}: ${f(dau)} مستخدم × ${per} قراءة يوميًا، حجم الكائن ${f(size)} بايت. لو هتكاشي أشهر 20% (قاعدة 80/20)، كام ذاكرة الكاش؟ (بايت)`
      ),
      steps: [
        tr(`Daily reads = ${f(dau)} × ${per} = ${f(dau * per)}`, `قراءات اليوم = ${f(dau)} × ${per} = ${f(dau * per)}`),
        tr(`× ${f(size)} bytes = ${f(dau * per * size)}`, `× ${f(size)} بايت = ${f(dau * per * size)}`),
        tr(`× 0.2 = ${f(answer)} bytes`, `× 0.2 = ${f(answer)} بايت`),
      ] };
  }
  const peak = pick(r, [1e3, 5e3, 2e4, 1e5, 5e5]), per1 = pick(r, [100, 250, 500, 1000, 2000]), answer = Math.ceil(peak / per1);
  return { kind: 'servers', unit: 'servers', givens: { peakQps: peak, perServer: per1 }, answer,
    prompt: tr(
      `A ${sysEn} peaks at ${f(peak)} QPS, and each server handles ${f(per1)} QPS. How many servers are needed (without headroom)?`,
      `${sysAr}: ذروة ${f(peak)} QPS، وكل سيرفر بيتحمل ${f(per1)} QPS. كام سيرفر محتاج (بدون هامش أمان)؟`
    ),
    steps: [
      tr('Servers = peak ÷ server capacity', 'عدد السيرفرات = الذروة ÷ سعة السيرفر'),
      tr(`${f(peak)} ÷ ${f(per1)} = ${peak / per1}`, `${f(peak)} ÷ ${f(per1)} = ${peak / per1}`),
      tr(`Round up = ${answer}`, `قرّب لفوق = ${answer}`),
    ] };
}

const SUFFIX = { '': 1, k: 1e3, kb: 1e3, m: 1e6, mb: 1e6, mil: 1e6, g: 1e9, gb: 1e9, b: 1e9, bn: 1e9, t: 1e12, tb: 1e12, p: 1e15, pb: 1e15 };
/** "1.2M" "3e6" "500k" "2TB" "1,000" -> number (decimal units); NaN when unreadable. */
export function parseNumber(s) {
  if (typeof s === 'number') return s;
  const m = String(s ?? '').trim().toLowerCase().replace(/,/g, '').match(/^([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)\s*([a-z]*)$/);
  if (!m || !(m[2] in SUFFIX)) return NaN;
  return parseFloat(m[1]) * SUFFIX[m[2]];
}

/** 'exact' within x2, 'close' within x10, else 'off'. */
export function grade(answer, user) {
  const u = typeof user === 'number' ? user : parseNumber(user);
  if (!(answer > 0) || !(u > 0) || !Number.isFinite(u)) return 'off';
  const ratio = Math.max(answer / u, u / answer);
  return ratio <= 2 ? 'exact' : ratio <= 10 ? 'close' : 'off';
}
