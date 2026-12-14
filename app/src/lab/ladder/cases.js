// Scale ladder: six systems that grow step by step. Every step's graph (the state BEFORE the fix) is built so the
// stated bottleneck is real when simulated at that qps, or (with `chaos.kill`) the single point of failure the
// kill exposes. Step N+1 = step N + the fix, under more load. Pure data; checked by cases.test.js with simulate().
import { autoLayout } from '../../ai/diagram.js';
import { NODE_TYPES } from '../sim/model.js';
import { tr } from '../../lib/i18n.js';

const n = (id, type, params = {}, label = null) => ({ id, type, params, _l: label });
const G = (nodes, edges) => autoLayout({ nodes, edges: edges.map(([from, to]) => ({ from, to })) });
/** Next graph from a previous one: add nodes/edges, drop edges, set params, set node ids to remove. */
const grow = (g, { add = [], edges = [], cut = [], set = {}, drop = [] } = {}) => autoLayout({
  nodes: [...g.nodes.filter(x => !drop.includes(x.id)).map(x => ({ ...x, params: { ...x.params, ...(set[x.id] || {}) } })), ...add],
  edges: [...g.edges.filter(e => !cut.some(([a, b]) => a === e.from && b === e.to) && !drop.includes(e.from) && !drop.includes(e.to)), ...edges.map(([from, to]) => ({ from, to }))],
});
const locGraph = g => ({
  nodes: g.nodes.map(({ _l, ...x }) => ({
    ...x,
    label: _l ? tr(_l[0], _l[1]) : tr(NODE_TYPES[x.type].en, NODE_TYPES[x.type].ar),
  })),
  edges: g.edges.map(e => ({ ...e })),
});
const opts = g => [...g.nodes.filter(x => x.type !== 'client').map(x => x.id), 'none'];
const S = (users, rawGraph, answer, problem, fix, tradeoff, lesson, chaos) => ({
  users,
  qps: rawGraph.nodes.find(x => x.type === 'client').params.qps,
  get graph() { return locGraph(rawGraph); },
  get problem() { return tr(problem[0], problem[1]); },
  predictOptions: opts(rawGraph),
  answer,
  get fix() { return tr(fix[0], fix[1]); },
  get tradeoff() { return tr(tradeoff[0], tradeoff[1]); },
  lesson,
  ...(chaos ? { chaos } : {}),
});

// ---- 1. URL shortener ----
const u1 = G([n('c', 'client', { qps: 700, readRatio: 0.99 }), n('app', 'app', { capacityRps: 500 }), n('db', 'db')], [['c', 'app'], ['app', 'db']]);
const u2 = grow(u1, { add: [n('lb', 'lb')], cut: [['c', 'app']], edges: [['c', 'lb'], ['lb', 'app']], set: { app: { instances: 4 }, c: { qps: 1800 } } });
const u3 = grow(u2, { add: [n('cache', 'cache')], edges: [['app', 'cache'], ['cache', 'db']] });
const u4 = grow(u3, { add: [n('rep', 'db', { role: 'replica' }, ['Read Replica', 'نسخة قراءة'])], edges: [['db', 'rep']], set: { app: { instances: 12 }, cache: { capacityRps: 3000 }, c: { qps: 4000 } } });
const u5 = grow(u4, { add: [n('cache2', 'cache', { capacityRps: 3000 }, ['Cache 2', 'كاش 2'])], edges: [['app', 'cache2'], ['cache2', 'db']], set: { app: { instances: 6 }, c: { qps: 9000 } } });

// ---- 2. News feed ----
const f1 = G([n('c', 'client', { qps: 600, readRatio: 0.95 }), n('app', 'app', { capacityRps: 500 }), n('db', 'db')], [['c', 'app'], ['app', 'db']]);
const f2 = grow(f1, { add: [n('lb', 'lb')], cut: [['c', 'app']], edges: [['c', 'lb'], ['lb', 'app']], set: { app: { instances: 3 }, c: { qps: 1400 } } });
const f3 = grow(f2, { add: [n('cache', 'cache')], edges: [['app', 'cache'], ['cache', 'db']], set: { app: { instances: 16 }, c: { qps: 3000, readRatio: 0.7 } } });
const f4 = grow(f3, { add: [n('q', 'queue'), n('w', 'worker')], edges: [['app', 'q'], ['q', 'w'], ['w', 'db']] });
const f5 = grow(f4, { set: { w: { capacityRps: 1500 } } });

// ---- 3. Chat ----
const c1 = G([n('c', 'client', { qps: 1500, readRatio: 0.3 }), n('app', 'app', { capacityRps: 500, instances: 4 }), n('db', 'db')], [['c', 'app'], ['app', 'db']]);
const c2 = grow(c1, { add: [n('q', 'queue'), n('w', 'worker')], cut: [['app', 'db']], edges: [['app', 'q'], ['q', 'w'], ['w', 'db'], ['app', 'db']] });
const c3 = grow(c2, { set: { w: { capacityRps: 1500 }, c: { qps: 6000 } } });
const c4 = grow(c3, { add: [n('lb', 'lb')], cut: [['c', 'app']], edges: [['c', 'lb'], ['lb', 'app']], set: { app: { instances: 16 }, c: { qps: 3000 } } });
const c5 = grow(c4, { add: [n('lb2', 'lb', {}, ['LB 2', 'موزّع 2'])], edges: [['c', 'lb2'], ['lb2', 'app']], set: { c: { qps: 3000, readRatio: 0.7 } } });

// ---- 4. Rate limiter ----
const r1 = G([n('c', 'client', { qps: 3000, readRatio: 0.9 }), n('app', 'app', { capacityRps: 500, instances: 2 }), n('db', 'db', { capacityRps: 5000 })], [['c', 'app'], ['app', 'db']]);
const r2 = grow(r1, { add: [n('rl', 'ratelimiter', { limitRps: 1000 })], cut: [['c', 'app']], edges: [['c', 'rl'], ['rl', 'app']] });
const r3 = grow(r2, { set: { rl: { limitRps: 2500 }, app: { instances: 6 }, db: { capacityRps: 1000 } } });
const r4 = grow(r3, { add: [n('cache', 'cache')], edges: [['app', 'cache'], ['cache', 'db']], set: { app: { instances: 4 } } });
const r5 = grow(r4, { set: { app: { instances: 10 } } });

// ---- 5. Notifications ----
const n1 = G([n('c', 'client', { qps: 1500, readRatio: 0.1 }), n('app', 'app', { capacityRps: 500, instances: 4 }), n('db', 'db')], [['c', 'app'], ['app', 'db']]);
const n2 = grow(n1, { add: [n('q', 'queue'), n('w', 'worker', { capacityRps: 300 })], cut: [['app', 'db']], edges: [['app', 'q'], ['q', 'w'], ['w', 'db']] });
const n3 = grow(n2, { add: [n('w2', 'worker', { capacityRps: 600 }, ['Worker 2', 'عامل 2'])], edges: [['q', 'w2'], ['w2', 'db']], set: { w: { capacityRps: 600 } } });
const n4 = grow(n3, { set: { db: { capacityRps: 5000 } } });
const n5 = grow(n4, { add: [n('lb', 'lb')], cut: [['c', 'app']], edges: [['c', 'lb'], ['lb', 'app']], set: { c: { qps: 6000, readRatio: 0.05 }, app: { instances: 20 } } });

// ---- 6. Video ----
const v1 = G([n('c', 'client', { qps: 1200, readRatio: 0.98 }), n('app', 'app', { capacityRps: 500, instances: 2 }), n('db', 'db'), n('st', 'store', {}, ['Video Storage', 'تخزين الفيديو'])], [['c', 'app'], ['app', 'db'], ['app', 'st']]);
const v2 = grow(v1, { add: [n('cdn', 'cdn', { hitRatio: 0.5 })], cut: [['c', 'app']], edges: [['c', 'cdn'], ['cdn', 'app']], set: { c: { qps: 3000 } } });
const v3 = grow(v2, { set: { cdn: { hitRatio: 0.9 }, app: { instances: 4 }, c: { qps: 30000 } } });
const v4 = grow(v3, { add: [n('cache', 'cache')], edges: [['app', 'cache'], ['cache', 'db']], set: { cache: { hitRatio: 0.95 } } });
const v5 = grow(v4, { set: { app: { instances: 12 } } });

export const CASES = [
  { id: 'url-shortener', ar: 'مختصر الروابط', en: 'URL Shortener', icon: 'link',
    get blurb() { return tr('Heavy reads, tiny writes: from a single server to millions of users.', 'قراءات هائلة وكتابات قليلة: من سيرفر واحد لملايين المستخدمين.'); },
    steps: [
      S(50000, u1, 'app',
        ['A single server receives 700 req/s with a capacity of only 500.', 'سيرفر واحد بيستقبل 700 طلب/ثانية، وسعته 500 بس.'],
        ['Add a load balancer (LB) and scale out stateless app server instances.', 'ضيف موزّع أحمال (LB) وكتّر نسخ السيرفر (stateless).'],
        ['The server is now stateless: any session state must move to a DB or cache.', 'السيرفر صار stateless: أي حالة جلسة لازم تتنقل لـ DB أو كاش.'],
        'sys.xu.idurl'),
      S(500000, u2, 'db',
        ['App servers scaled out, but every read still hits the database directly.', 'السيرفرات اتوسّعت، لكن كل قراءة بتروح لقاعدة البيانات مباشرة.'],
        ['Add a cache (Redis) in front of the DB: hot links make up 90% of traffic.', 'ضيف كاش (Redis) قدام الـ DB: الروابط الساخنة هي 90٪ من الطلبات.'],
        ['The cache can serve stale data: pick an appropriate TTL.', 'الكاش ممكن يرجّع بيانات قديمة: اختار TTL مناسب.'],
        'sys.xu.idurl'),
      S(1000000, u3, 'db',
        ['The DB is down. The cache does not handle writes or misses, so everything fails.', 'الـ DB واقع. الكاش مش بيغطي الكتابات ولا الـ misses، فكل شيء بيفشل.'],
        ['Add a replica with automatic failover so there is no single point of failure.', 'ضيف نسخة replica مع failover تلقائي بحيث مفيش نقطة فشل واحدة.'],
        ['Replicas lag slightly (replication lag): reads may see slightly older data.', 'النسخ بتتأخر شوية (replication lag): القراءة ممكن تشوف بيانات أقدم.'],
        'sys.xu.idurl', { kill: ['db'] }),
      S(5000000, u4, 'cache',
        ['The cache is a single node capped at 3,000 req/s while load is 4,000.', 'الكاش بقى عقدة واحدة سعتها 3000 طلب/ثانية، والحمل 4000.'],
        ['Shard the cache across multiple nodes using consistent hashing.', 'وزّع الكاش على أكتر من عقدة بـ consistent hashing.'],
        ['Adding a cache node moves a fraction of keys, causing temporary misses.', 'إضافة عقدة كاش بتحرّك جزء من المفاتيح، وهتشوف misses مؤقتة.'],
        'sys.xu.hashing'),
      S(20000000, u5, 'app',
        ['The cache is sharded, but 9,000 req/s exceeds the app tier capacity.', 'الكاش اتقسّم، لكن حمل 9000 طلب/ثانية أكبر من سعة طبقة التطبيق.'],
        ['Scale out instances (autoscaling) and place a CDN in front of popular redirects.', 'زوّد النسخ (autoscaling) وحط CDN قدّام صفحات التحويل الأشهر.'],
        ['A CDN increases cost and complicates invalidating expired links.', 'الـ CDN بيزوّد التكلفة وبيعقّد إلغاء الروابط المنتهية.'],
        'sys.xu.idurl'),
    ] },
  { id: 'news-feed', ar: 'الـ News Feed', en: 'News Feed', icon: 'list',
    get blurb() { return tr('Heavy reads and writes fanned out to followers: fanout.', 'قراءات كتير وكتابات تتوزّع على المتابعين: fanout.'); },
    steps: [
      S(20000, f1, 'app',
        ['One server handling 600 req/s.', 'سيرفر واحد وحمل 600 طلب/ثانية.'],
        ['Add an LB and multiple app server instances.', 'LB وأكتر من نسخة للتطبيق.'],
        ['Every instance must read the same state: keep state external to the server.', 'كل نسخة لازم تقرأ نفس البيانات: الحالة تتحط بره السيرفر.'],
        'sys.xu.feed'),
      S(200000, f2, 'db',
        ['All reads (95%) are going straight to the DB.', 'القراءات (95٪) كلها رايحة للـ DB.'],
        ['Cache the precomputed timeline.', 'كاش للـ timeline الجاهز.'],
        ['The cache needs invalidation whenever someone posts.', 'الكاش هيحتاج إبطال (invalidation) لما حد ينشر.'],
        'sys.xu.feed'),
      S(1000000, f3, 'db',
        ['As writes rise (30%), every post is written synchronously to the DB.', 'مع زيادة الكتابات (30٪)، كل منشور بيتكتب مباشرة في الـ DB.'],
        ['Make publishing and fanout asynchronous with a queue and workers.', 'خلّي النشر والـ fanout غير متزامن: queue وعمال.'],
        ['Users may see their post a few seconds later (eventual consistency).', 'المستخدم ممكن يشوف منشوره بعد ثواني، مش لحظيًا (eventual consistency).'],
        'sys.xu.feed'),
      S(1000000, f4, 'w',
        ['A single worker has 200 req/s capacity while writes arrive at 900 req/s.', 'العامل الواحد بسعة 200 بس، والكتابات 900 في الثانية.'],
        ['Add more workers or raise their capacity and let the queue distribute work.', 'كتّر العمال أو كبّر سعتهم وخلّي الـ queue توزّع.'],
        ['Message ordering is lost with multiple workers unless partitioned.', 'ترتيب الرسائل بيضيع لو أكتر من عامل بدون partitioning.'],
        'sys.xu.feed'),
      S(5000000, f5, 'cache',
        ['The cache went down (cache stampede): all reads slammed the DB at once.', 'الكاش وقع (cache stampede): كل القراءات اتحوّلت للـ DB دفعة واحدة.'],
        ['Use replicated cache with request coalescing and jittered TTLs.', 'كاش بنسخ متعددة مع request coalescing وTTL عشوائي.'],
        ['Higher complexity and memory overhead.', 'تعقيد أكتر ومصاريف ذاكرة أكبر.'],
        'sys.xu.feed', { kill: ['cache'] }),
    ] },
  { id: 'chat', ar: 'تطبيق الشات', en: 'Chat', icon: 'send',
    get blurb() { return tr('Continuous high-volume writes and long-lived connections.', 'كتابات كتير ومتواصلة، واتصالات طويلة العمر.'); },
    steps: [
      S(50000, c1, 'db',
        ['Messages (70% writes) all hit a single DB capped at 1,000 writes/s.', 'الرسائل (70٪ كتابة) كلها بتتكتب في الـ DB بسعة 1000 في الثانية.'],
        ['Add a queue and workers to persist to the DB so the app does not block.', 'ضيف queue وعمال يكتبوا للـ DB بدل ما التطبيق يستنى.'],
        ['Send acknowledgment now means "received" rather than "persisted".', 'تأكيد الإرسال بقى "تم الاستلام" مش "تم الحفظ".'],
        'sys.xu.chat'),
      S(100000, c2, 'w',
        ['A single worker (200 req/s) cannot keep up with the queue.', 'العامل الواحد (200 طلب/ثانية) مش قادر يلحّق الـ queue.'],
        ['Scale worker capacity or add more workers.', 'كبّر سعة العمال أو كتّرهم.'],
        ['Messages can be delivered twice: an idempotency key is required.', 'ممكن تتكرر الرسائل: لازم idempotency key.'],
        'sys.xu.chat'),
      S(500000, c3, 'app',
        ['6,000 req/s hitting a single chat server group of 2,000 capacity.', 'حمل 6000 طلب/ثانية على سيرفر واحد سعته 2000.'],
        ['Add an LB and scale out chat server instances.', 'LB وعدد أكبر من نسخ الشات.'],
        ['WebSocket connections pin users to a server: the LB needs sticky sessions.', 'اتصالات WebSocket بتثبّت المستخدم على سيرفر: الـ LB لازم يدعم sticky.'],
        'sys.xu.chat'),
      S(500000, c4, 'lb',
        ['The single LB went down, dropping every active connection.', 'الـ LB الوحيد وقع، فكل الاتصالات ماتت.'],
        ['Run a second LB in active-active with health checks.', 'LB تاني بنفس الحمل مع health checks.'],
        ['Extra cost, plus DNS or anycast to balance across both LBs.', 'تكلفة زيادة، وDNS أو anycast للتوزيع بين الاتنين.'],
        'sys.xu.chat', { kill: ['lb'] }),
      S(2000000, c5, 'db',
        ['Reads (70%) are back: full chat history comes from a single DB.', 'القراءات (70٪) رجعت: تاريخ المحادثات كله من DB واحد.'],
        ['Cache recent messages and add read replicas for older history.', 'كاش للرسائل الأخيرة ونسخ قراءة للتاريخ القديم.'],
        ['Older history is slower: paginate queries.', 'التاريخ القديم أبطأ: اعمل pagination.'],
        'sys.xu.chat'),
    ] },
  { id: 'rate-limiter', ar: 'محدد المعدل', en: 'Rate Limiter', icon: 'shield',
    get blurb() { return tr('Protect the service from abuse and spikes without hurting legitimate users.', 'احمي الخدمة من الإساءة والذروة من غير ما تظلم المستخدمين.'); },
    steps: [
      S(10000, r1, 'app',
        ['3,000 req/s—including abusive traffic—hitting two servers with 1,000 capacity.', '3000 طلب/ثانية، منها مسيء، على سيرفرين سعتهم 1000 بس.'],
        ['Place a rate limiter in front of the app.', 'ضع rate limiter قدّام التطبيق.'],
        ['Limits must be per-user rather than global, or everyone gets throttled.', 'الحد لازم يكون per-user مش عام، وإلا بتظلم الكل.'],
        'sys.xu.ratelimit'),
      S(10000, r2, 'rl',
        ['The limiter drops two-thirds because its 1,000 limit is global across all users.', 'المحدد بيرفض الثلثين لأن الحد 1000 عام على كل المستخدمين.'],
        ['Raise the limit, enforce per-user/IP quotas, and scale app capacity.', 'ارفع الحد وخلّيه per-user/IP مع زيادة سعة التطبيق.'],
        ['Token bucket allows bursts; sliding window is stricter and costlier.', 'token bucket بيسمح بـ burst، بينما sliding window أدق وأغلى.'],
        'sys.xu.ratelimit'),
      S(10000, r3, 'db',
        ['Once requests pass the limiter, reads all hammer the DB.', 'بعد ما اتسمح بالطلبات، القراءات كلها بتضرب الـ DB.'],
        ['Add a cache in front of the DB.', 'كاش قدام الـ DB.'],
        ['Caching shields reads but does not protect you from writes.', 'الكاش بيخفي الحمل لكن مش بيحميك من الكتابات.'],
        'sys.xu.ratelimit'),
      S(100000, r4, 'app',
        ['App servers (2,000) are smaller than the allowed traffic (2,500).', 'سيرفرات التطبيق (2000) أصغر من الحمل المسموح (2500).'],
        ['Increase app capacity or lower the rate limit to match downstream capacity.', 'زوّد سعة التطبيق أو نزّل حد المحدد ليطابق السعة.'],
        ['Rate limits must align with downstream system capacity.', 'الحد لازم يتظبط مع سعة النظام اللي وراه.'],
        'sys.xu.ratelimit'),
      S(100000, r5, 'rl',
        ['The rate limiter itself went down: every request fails.', 'المحدد نفسه وقع: كل الطلبات بتفشل.'],
        ['Fail open and replicate across multiple nodes with shared state (Redis).', 'خلّيه fail-open ووزّعه على أكتر من نسخة بحالة مشتركة (Redis).'],
        ['Fail-open protects users but exposes you to abuse during outages.', 'fail-open بيحمي المستخدمين لكنه بيعرّضك للإساءة وقت العطل.'],
        'sys.xu.ratelimit', { kill: ['rl'] }),
    ] },
  { id: 'notifications', ar: 'نظام الإشعارات', en: 'Notifications', icon: 'bolt',
    get blurb() { return tr('Massive write volume and slow third-party delivery.', 'كتابات ضخمة، وإرسال بطيء لجهات خارجية.'); },
    steps: [
      S(100000, n1, 'db',
        ['Every notification is logged synchronously in the DB (90% writes).', 'كل إشعار بيتسجّل في الـ DB مباشرة (90٪ كتابة).'],
        ['Add a queue and workers so delivery is asynchronous.', 'queue وعمال: الإرسال يبقى غير متزامن.'],
        ['Notifications are delayed by a few seconds, which is acceptable.', 'الإشعار هيتأخر ثواني، وده مقبول.'],
        'sys.xu.notify'),
      S(200000, n2, 'w',
        ['One worker at 300 req/s cannot handle 1,350 notifications/s.', 'عامل واحد بسعة 300 مش كفاية لـ 1350 إشعار/ثانية.'],
        ['Add more workers and scale their capacity.', 'كتّر العمال وكبّر سعتهم.'],
        ['Each channel (push/SMS/email) needs its own queue matched to its speed.', 'كل قناة (push/SMS/email) لها queue خاصة بسرعتها.'],
        'sys.xu.notify'),
      S(200000, n3, 'db',
        ['Workers sped up, so the DB became the bottleneck.', 'العمال سرّعوا، فالـ DB بقى عنق الزجاجة.'],
        ['Scale the DB or batch writes together.', 'زوّد سعة الـ DB أو اكتب على دفعات (batching).'],
        ['Batching reduces load at the cost of higher latency.', 'الدفعات بتقلل الحمل لكنها بتزوّد التأخير.'],
        'sys.xu.notify'),
      S(500000, n4, 'app',
        ['The single app server went down.', 'سيرفر التطبيق الوحيد وقع.'],
        ['Run at least two instances behind an LB.', 'نسختين على الأقل خلف الـ LB.'],
        ['Every instance must be stateless.', 'كل نسخة لازم تكون stateless.'],
        'sys.xu.notify', { kill: ['app'] }),
      S(5000000, n5, 'w',
        ['Marketing campaign: 5,700 notifications/s while workers only handle 1,800.', 'حملة تسويقية: 5700 إشعار/ثانية، والعمال 1800 بس.'],
        ['Autoscale workers on queue depth and use a dedupe key to prevent duplicates.', 'autoscale للعمال حسب طول الـ queue، وdedupe key لمنع الإرسال المزدوج.'],
        ['Retries must be idempotent or users get notified twice.', 'الـ retry لازم يكون idempotent وإلا هيتبعت مرتين.'],
        'sys.xu.notify'),
    ] },
  { id: 'video', ar: 'منصة الفيديو', en: 'Video Streaming', icon: 'video',
    get blurb() { return tr('Huge files and heavy reads: CDN and object storage.', 'ملفات ضخمة وقراءات كتير: الـ CDN والتخزين.'); },
    steps: [
      S(10000, v1, 'app',
        ['The app server handles every request: 1,200 req/s on 1,000 capacity.', 'السيرفر بيخدم كل الطلبات، والحمل 1200 على سعة 1000.'],
        ['Put a CDN in front of the app for repeated content.', 'CDN قدّام التطبيق للمحتوى المتكرر.'],
        ['Stale edge content: plan TTLs and purge flows.', 'محتوى قديم في الـ edge: خطط للـ TTL والـ purge.'],
        'sys.xu.media'),
      S(100000, v2, 'app',
        ['The CDN is cold with only a 50% hit ratio, so half of traffic hits the app.', 'الـ CDN جديد وhit ratio نصف الطلبات بس، فالباقي بيوصل للسيرفر.'],
        ['Warm the CDN and raise TTLs for popular videos.', 'سخّن الـ CDN وزوّد الـ TTL للمحتوى الشائع.'],
        ['Longer TTLs mean slower updates.', 'TTL أطول يعني تحديث أبطأ.'],
        'sys.xu.media'),
      S(5000000, v3, 'db',
        ['All metadata (title, description) is read from a single DB.', 'الـ metadata (عنوان، وصف) كلها بتتقرأ من DB واحد.'],
        ['Cache metadata and keep video blobs in object storage.', 'كاش للـ metadata، والفيديو نفسه يفضل في object storage.'],
        ['The cache must be invalidated when the creator edits video info.', 'الكاش لازم يتبطّل لما المالك يعدّل الفيديو.'],
        'sys.xu.media'),
      S(10000000, v4, 'app',
        ['After CDN and cache, remaining traffic still hits the app tier (3,000 on 2,000).', 'بعد الـ CDN والكاش، الباقي كله على طبقة التطبيق (3000 على 2000).'],
        ['Add more app instances or enable autoscaling.', 'كتّر نسخ التطبيق أو فعّل autoscaling.'],
        ['Scaling gets expensive: monitor cost per view.', 'الـ scaling مكلف: راقب التكلفة لكل مشاهدة.'],
        'sys.xu.media'),
      S(50000000, v5, 'cdn',
        ['The CDN went down and every viewer lost playback.', 'الـ CDN وقع، وكل المشاهدين فقدوا الخدمة.'],
        ['Use a second CDN (multi-CDN) with origin fallback.', 'CDN ثاني (multi-CDN) مع fallback للأصل.'],
        ['Higher complexity and cost in exchange for better availability.', 'تعقيد وتكلفة أعلى مقابل توفر أفضل.'],
        'sys.xu.media', { kill: ['cdn'] }),
    ] },
];

export const caseById = id => CASES.find(c => c.id === id) || null;
export const fmtUsers = u => (u >= 1e6 ? `${+(u / 1e6).toFixed(1)}M` : u >= 1e3 ? `${Math.round(u / 1e3)}K` : String(u));

const tBasic = G([n('c', 'client', { qps: 300, readRatio: 0.8 }), n('app', 'app'), n('db', 'db')], [['c', 'app'], ['app', 'db']]);
const tClassic = G([n('c', 'client', { qps: 1500, readRatio: 0.9 }), n('lb', 'lb'), n('a1', 'app', {}, ['App 1', 'سيرفر 1']), n('a2', 'app', {}, ['App 2', 'سيرفر 2']), n('cache', 'cache'), n('db', 'db'), n('rep', 'db', { role: 'replica' }, ['Read Replica', 'نسخة قراءة'])], [['c', 'lb'], ['lb', 'a1'], ['lb', 'a2'], ['a1', 'cache'], ['a2', 'cache'], ['a1', 'db'], ['a2', 'db'], ['cache', 'db'], ['db', 'rep']]);
const tAsync = G([n('c', 'client', { qps: 800, readRatio: 0.2 }), n('app', 'app', { instances: 2 }), n('q', 'queue'), n('w', 'worker', { capacityRps: 600 }), n('db', 'db')], [['c', 'app'], ['app', 'q'], ['q', 'w'], ['w', 'db']]);
const tStatic = G([n('c', 'client', { qps: 2000, readRatio: 0.98 }), n('cdn', 'cdn'), n('app', 'app', { instances: 2 }), n('db', 'db'), n('st', 'store', {}, ['Storage', 'تخزين'])], [['c', 'cdn'], ['cdn', 'app'], ['app', 'db'], ['app', 'st']]);

/** Starter designs for the free simulator. */
export const TEMPLATES = [
  { id: 'basic', ar: 'ويب بسيط', en: 'Simple Web', get title() { return tr(this.en, this.ar); }, get hint() { return tr('Clients → Server → DB', 'مستخدمين ← سيرفر ← DB'); }, get graph() { return locGraph(tBasic); } },
  { id: 'classic', ar: 'ويب بكاش وLB', en: 'Web + Cache & LB', get title() { return tr(this.en, this.ar); }, get hint() { return tr('LB + 2 servers + cache + replica', 'LB + سيرفرين + كاش + replica'); }, get graph() { return locGraph(tClassic); } },
  { id: 'async', ar: 'كتابة غير متزامنة', en: 'Async Writes', get title() { return tr(this.en, this.ar); }, get hint() { return tr('Queue & workers instead of direct writes', 'queue وعمال بدل الكتابة المباشرة'); }, get graph() { return locGraph(tAsync); } },
  { id: 'static', ar: 'محتوى ثابت بـ CDN', en: 'Static Content + CDN', get title() { return tr(this.en, this.ar); }, get hint() { return tr('CDN in front of app server & storage', 'CDN قدام السيرفر والتخزين'); }, get graph() { return locGraph(tStatic); } },
];

export const MAX_NODES = 25;
/** Validate an imported/stored graph: known types, unique string ids, finite positions, dangling edges dropped. Null when unusable. */
export function sanitizeGraph(raw) {
  if (!raw || typeof raw !== 'object' || !Array.isArray(raw.nodes) || !raw.nodes.length) return null;
  const seen = new Set(), nodes = [];
  for (const x of raw.nodes.slice(0, MAX_NODES)) {
    if (!x || typeof x.id !== 'string' || !NODE_TYPES[x.type] || seen.has(x.id) || x.id.length > 40) continue;
    seen.add(x.id);
    const params = {};
    for (const [k, v] of Object.entries(x.params || {})) if (k in NODE_TYPES[x.type].params && (typeof v === typeof NODE_TYPES[x.type].params[k]) && (typeof v !== 'number' || Number.isFinite(v))) params[k] = v;
    nodes.push({ id: x.id, type: x.type, label: String(x.label ?? tr(NODE_TYPES[x.type].en, NODE_TYPES[x.type].ar)).slice(0, 40), params, x: Number.isFinite(x.x) ? x.x : 0, y: Number.isFinite(x.y) ? x.y : 0 });
  }
  if (!nodes.length) return null;
  const edges = [], keys = new Set();
  for (const e of Array.isArray(raw.edges) ? raw.edges : []) {
    const k = `${e?.from}>${e?.to}`;
    if (e && seen.has(e.from) && seen.has(e.to) && e.from !== e.to && !keys.has(k)) { keys.add(k); edges.push({ from: e.from, to: e.to }); }
  }
  return { nodes, edges };
}
