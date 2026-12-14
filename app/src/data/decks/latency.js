import { tr } from '../../lib/i18n.js';

// "Latency numbers": latency numbers every engineer should know. Approximate orders of magnitude, not benchmarks.
export const LATENCY_META = { id: 'latency', get title() { return tr('Latency Numbers', 'أرقام الـ Latency'); } };

const c = (id, q, q_ar, a, note = '', note_ar = '') => ({ id, q, q_ar, a, note, note_ar });

export const LATENCY_CARDS = [
  c('l1', 'L1 cache reference', 'قراءة من L1 cache (L1 cache reference)', '~1 ns', 'Fastest operation on the CPU, roughly half a nanosecond.', 'أسرع حاجة في المعالج، بالكاد نص نانوثانية.'),
  c('branch', 'Branch mispredict', 'خطأ توقع الفرع (branch mispredict)', '~3-5 ns', 'CPU flushes the pipeline and restarts execution.', 'المعالج بيرمي الـ pipeline ويبدأ من جديد.'),
  c('l2', 'L2 cache reference', 'قراءة من L2 cache', '~4 ns', 'About 3-4x slower than L1.', 'حوالي 3-4 أضعاف L1.'),
  c('mutex', 'Mutex lock/unlock (uncontended)', 'قفل وفتح mutex (lock/unlock) بدون تنافس', '~15-25 ns', 'Significantly higher under contention.', 'مع التنافس بيعلى بكتير.'),
  c('ram', 'Main memory reference (RAM)', 'قراءة من الذاكرة RAM (main memory reference)', '~100 ns', 'About 100x slower than L1.', 'حوالي 100 ضعف L1.'),
  c('compress', 'Compress 1 KB with Snappy/Zippy', 'ضغط 1 KB بـ Snappy/Zippy (compress 1 KB)', '~2-3 µs', 'Fast compression, not max-ratio compression.', 'ضغط سريع، مش ضغط عالي.'),
  c('net1k', 'Send 1 KB over 1 Gbps network', 'إرسال 1 KB على شبكة 1 Gbps (send 1 KB over 1 Gbps)', '~10 µs', '8 kilobits over 1 gigabit/sec ≈ 8 µs plus framing.', '8 kilobits على 1 gigabit في الثانية = 8 µs تقريبًا.'),
  c('ssdrand', 'SSD random read (4 KB)', 'قراءة عشوائية من SSD (SSD random read 4 KB)', '~16-100 µs', 'Varies by drive: NVMe is much faster than SATA.', 'يختلف حسب النوع: NVMe أسرع من SATA.'),
  c('ramseq', 'Read 1 MB sequentially from RAM', 'قراءة 1 MB تسلسليًا من RAM (read 1 MB sequentially from RAM)', '~3-30 µs', 'Around 10-30 GB/s, so 1 MB takes tens of microseconds.', 'حوالي 10-30 GB/s، يعني 1 MB في عشرات الميكروثواني.'),
  c('ssdseq', 'Read 1 MB sequentially from SSD', 'قراءة 1 MB تسلسليًا من SSD (read 1 MB sequentially from SSD)', '~50-1000 µs', '1 to 20 GB/s depending on drive (~100 µs on NVMe).', 'من 1 إلى 20 GB/s حسب النوع، ~100 µs لـ NVMe.'),
  c('hddseq', 'Read 1 MB sequentially from HDD', 'قراءة 1 MB تسلسليًا من HDD (read 1 MB sequentially from HDD)', '~1-5 ms', 'Around 200 MB/s once the head is in position.', 'حوالي 200 MB/s بعد ما الرأس يوصل.'),
  c('dcrtt', 'Round trip within same datacenter', 'رحلة ذهاب وإياب داخل نفس الـ datacenter (same-DC round trip)', '~0.5 ms', 'Half a millisecond — baseline for any RPC between services.', 'نصف ملّي ثانية، أساس كل استدعاء بين الخدمات.'),
  c('seek', 'HDD disk seek', 'حركة رأس القرص HDD (disk seek)', '~2-10 ms', 'Mechanical movement — why random HDD reads are painfully slow.', 'ميكانيكي، ده سبب إن القراءة العشوائية على HDD بطيئة جدًا.'),
  c('pkt150', 'Packet CA → Netherlands → CA', 'حزمة من California لـ Netherlands ولـ California (CA → Netherlands → CA packet)', '~150 ms', 'Speed of light in fiber sets an unbreakable lower bound.', 'سرعة الضوء في الألياف حد أدنى لا يمكن كسره.'),
  c('redis', 'Redis/Memcached GET in same DC', 'استدعاء Redis/Memcached من نفس الـ DC (cache GET over network)', '~0.5-1 ms', 'Network round-trip dominates, not the hash lookup itself.', 'الشبكة هي أغلب الوقت، مش الـ lookup نفسه.'),
  c('dbidx', 'Indexed DB query in same DC', 'استعلام DB بـ index على نفس الـ DC (indexed query)', '~1-5 ms', 'When index fits in RAM; without an index it can take seconds.', 'لو الـ index في الذاكرة. بدون index ممكن يوصل ثواني.'),
  c('tls', 'Fresh TLS handshake', 'مصافحة TLS جديدة (TLS handshake)', '~1-2 RTT', 'Tens to hundreds of ms over WAN; that is why connection reuse matters.', 'يعني عشرات إلى مئات الملّي ثانية على شبكة واسعة؛ لذلك connection reuse مهم.'),
  c('ctxsw', 'Thread context switch', 'تبديل السياق بين threads (context switch)', '~1-10 µs', 'Plus indirect CPU cache pollution cost.', 'غير الأثر على الـ cache.'),
  c('dns', 'Uncached DNS lookup', 'استعلام DNS غير مخزن (uncached DNS lookup)', '~20-120 ms', 'Usually cached, but cold lookups add real tail latency.', 'بيتخزن عادة، لكن أول مرة بتتحسب.'),
  c('ratio', 'RAM vs SSD vs HDD random read ratio', 'نسبة RAM لـ SSD لـ HDD في القراءة العشوائية (RAM vs SSD vs HDD random)', '~100 ns : ~100 µs : ~10 ms', 'Each tier is roughly 100-1000x slower.', 'كل خطوة أبطأ بحوالي 100-1000 ضعف.'),
];

export const LATENCY_DECK = { ...LATENCY_META, cards: LATENCY_CARDS };
export const DECKS = { latency: LATENCY_DECK };
export const cardKey = (deckId, id) => `${deckId}:${id}`;
