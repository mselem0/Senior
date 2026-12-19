// Auto-extracted Arabic curriculum overlay (goal/gate/sources/lessons). Do not drop keys.
export const AR_CURRICULUM = {
  "goal": "تأهيل تدريجي لمهندس Backend وSystems لمستوى مقابلات الشركات الكبرى (FAANG L4/L5) في C++ وDSA وLLD والتزامن والأنظمة الموزعة والإنتاج. الدراسة 3 ساعات × 5 أيام أسبوعيًا؛ لا موعد نهائي، والتقدم تحكمه بوابات إتقان مستقلة لا عدد الأسابيع. هذا المسار يدعم الجاهزية ولا يضمن وظيفة.",
  "stages": {
    "cpp": {
      "goal": "إتقان قراءة وكتابة C++ الحديثة بما يكفي لحل مسائل DSA وفهم الذاكرة والملكية.",
      "gate": [
        "أنشئ مشروعًا متعدد الملفات مع CMake أو compiler مباشر، تحذيرات مفعلة واختبارات صغيرة.",
        "اشرح RAII وvalue/reference semantics وفرق vector عن list وmap عن unordered_map.",
        "حل 5 مسائل C++ غير مألوفة دون تسريب موارد أو اعتماد على سلوك غير معرّف."
      ],
      "sources": [
        {
          "scope": "خطة PDF ذات 41 يومًا: الفصول 2–7، 9–11، 14–15: أساسيات اللغة، التحكم، structures/functions/classes/arrays، inheritance/pointers/virtual functions، templates/exceptions وSTL. الفصل 8 يختصر للمفهوم الضروري. الفصل 12 للملفات و13 للبرامج متعددة الملفات يُنتقى منهما ما يحتاجه التطبيق.",
          "why": "هذه هي طبعة Lafore المطابقة لخطة PDF الحالية. استخدم أيامها للمحتوى الأساسي ثم الدروس التكميلية لسد فجوات البناء والملكية والتطبيق.",
          "skip": "لا تعِد الأيام الـ41. لا حاجة لتغطية operator overloading (8) بتفصيل، ولا streams/files (12) إلا عند مشروع الملفات، ولا كل تمارين multifile (13). RAII وsmart pointers ممارسة حديثة منفصلة وليسا نسبة إلى نص Lafore القديم."
        },
        {
          "scope": "المقاطع المفيدة المبكرة عن أدوات C++ الحديثة، auto وrange-for وsmart pointers.",
          "why": "مكمّل قصير لتحديث العادات القديمة في قراءة Lafore.",
          "skip": "لا تتبع السلسلة كاملة؛ اختر الدروس التي تعالج فجوة محددة فقط."
        },
        {
          "scope": "قائمة Gio المعروفة وسياق PHP/MySQL الذي شُخّص مسبقًا.",
          "why": "يوثق أن أساس PHP وMySQL موجود بالفعل ويُعامل كمتطلب سابق.",
          "skip": "لا تعِد دورة PHP/Gio أو أساسيات قواعد البيانات؛ عالج فقط فجوة عملية ظهرت في المشروع أو التشخيص."
        }
      ]
    },
    "ds": {
      "goal": "اختيار بنى البيانات وتحليل كلفتها وتنفيذها أو استخدام المكتبة المناسبة.",
      "gate": [
        "اشرح invariants والتعقيد للـ array/vector وlist وstack/queue وhash table وBST/heap/graph.",
        "حل مسائل جديدة تقارن بين بنيتين مع تبرير التعقيد والذاكرة.",
        "نفذ بنية واحدة على الأقل باختبارات حدودية واكتشف invariant مكسورًا."
      ],
      "sources": [
        {
          "scope": "الفصل 2 analysis؛ 3 lists/stacks/queues؛ 4 trees؛ 5 hashing؛ 6 priority queues/heaps؛ 7 sorting؛ 8 disjoint sets.",
          "why": "مطابقة عناوين الفصل للطبعة الرابعة؛ مرجع وتمارين مختارة للتعمق حسب الحاجة.",
          "skip": "تجاوز التعمق في بنى متقدمة غير مطلوبة بعد الفهم والتطبيق؛ الفصل 1 مراجعة اختيارية recursion/C++ fundamentals وليس بديلًا عن Lafore."
        },
        {
          "scope": "أنماط array/hash, linked list, stack/queue, trees, heap, graph.",
          "why": "مسائل مقابلات متدرجة للتحقق من نقل الفكرة إلى حل مستقل.",
          "skip": "لا تحفظ الحلول ولا تبدأ بالحل المشروح قبل محاولة جادة."
        }
      ]
    },
    "algorithms": {
      "goal": "التعرف على النمط، صياغة invariant أو recurrence، ثم إثبات الحل واختباره.",
      "gate": [
        "حل 20 مسألة غير مألوفة موزعة على الأنماط مع كتابة التعقيد وسبب الصحة.",
        "اجتياز 7 من 10 مسائل medium جديدة خلال 45 دقيقة لكل مسألة عبر أكثر من جلسة، مع شرح ثم تنفيذ واختبارات.",
        "أعد حل عينة مؤجلة بعد أسبوع دون النظر إلى ملاحظات الحل."
      ],
      "sources": [
        {
          "scope": "الفصول 2–8 و10–16، مع الفصل 9 للـ prefix sums؛ Fenwick/segment trees optional.",
          "why": "فهرس مركز للبحث، sorting، greedy، DP، graphs، paths، trees، range queries وgeometry.",
          "skip": "الفصل 9 اختياري عدا prefix sums؛ Fenwick/segment trees اختياريان. أجل الهندسة المتقدمة والتفاصيل التنافسية غير اللازمة للمقابلات."
        },
        {
          "scope": "المحاضرات المرتبطة بـ sorting, hashing, trees, graph search, shortest paths, DP.",
          "why": "شروح محاضرات لتوضيح الفكرة والبراهين عندما لا يكفي النص.",
          "skip": "لا تشاهد كل المحاضرات تلقائيًا؛ ارجع للموضوع المتعثر ثم حل مسائل."
        },
        {
          "scope": "أنماط المقابلات: sliding window, two pointers, binary search, intervals, DP, graph.",
          "why": "قائمة practice منظمة لاختبار الاستدعاء والحل المستقل.",
          "skip": "لا تعتبر إنهاء القائمة وحده معيار إتقان، ولا تحفظ حلولها."
        },
        {
          "scope": "أيام تدريب المقابلات الأخيرة: فصول 1–4 و8، مع أسلوب حل المسألة وشرحها بصوت عالٍ.",
          "why": "مسائل مقابلات حقيقية للتدريب الزمني بعد إنهاء أنماط الخوارزميات.",
          "skip": "لا تقرأ الكتاب كاملًا؛ استخدم الفصول المحددة فقط وحل المسائل قبل قراءة الحلول."
        }
      ]
    },
    "engineering": {
      "goal": "تحويل معرفة اللغة إلى تغييرات قابلة للمراجعة والتشغيل والتراجع، عبر جلسات يومية قصيرة على Git والاختبارات وHTTP والتصحيح وأدوات التشغيل.",
      "gate": [
        "نفذ تغييرًا صغيرًا عبر branch وcommit وpull request وصف واضح ومراجعة ذاتية.",
        "اكتب unit/integration tests تقيس سلوكًا مهمًا وتعيد إنتاج bug قبل إصلاحه.",
        "وثق contract HTTP، خطوات تشغيل محلية (مع Docker وCI بسيط) ومؤشرات تشخيص خطأ."
      ],
      "sources": [
        {
          "scope": "الفصول 2 و3 و5: repository, commit, history, branches, remotes, merge/rebase، وتدفق المساهمة الموزع.",
          "why": "مرجع رسمي مجاني لتدفق Git عملي.",
          "skip": "أجل internals وsubmodules وعمليات إدارة مستودعات ضخمة حتى تظهر الحاجة."
        },
        {
          "scope": "الفصول 2–4 و7–11: أسماء، دوال، تعليقات، معالجة أخطاء، حدود الكائنات، اختبارات.",
          "why": "تُقرأ كعدسة مراجعة للكود لا كقواعد مطلقة؛ طبقها على المشروع.",
          "skip": "لا تطبق أسلوبًا شكليًا يضر وضوح PHP/Laravel idioms أو عقود النظام."
        },
        {
          "scope": "methods وstatus codes وheaders وcookies وauthentication وCORS وcaching.",
          "why": "مرجع canonical مجاني لعقود HTTP يكمل Laravel docs.",
          "skip": "أجل HTTP/3 وتفاصيل البروتوكول المنخفضة حتى تحتاجها."
        },
        {
          "scope": "containers وimages وDockerfile وCompose لتشغيل بيئة محلية.",
          "why": "المرجع الرسمي للأوامر والمفاهيم الأساسية.",
          "skip": "أجل Swarm وKubernetes وتحسينات الصور المتقدمة."
        }
      ]
    },
    "design": {
      "goal": "تصميم نموذج بسيط يعبّر عن قواعد المجال ويظل سهل الاختبار والتغيير، عبر أنماط Head First وClean Code وSOLID مطبقة على نطاق الحجز.",
      "gate": [
        "ارسم نموذجًا لنطاق الحجز مع invariants وحدود المسؤولية.",
        "اشرح tradeoff في قرارين تصميميين وراجع أثرهما في اختبار أو تغيير جديد.",
        "أزل duplication أو coupling ملموسًا دون abstraction غير مستخدمة."
      ],
      "sources": [
        {
          "scope": "الفصول 1–12: strategy, observer, decorator, factory, singleton, command, adapter/facade, template method, iterator/composite, state, proxy والأنماط المركبة.",
          "why": "اختر النمط عندما يحل تغيرًا أو coupling ظاهرًا في المشروع.",
          "skip": "لا تطبق كل الأنماط لمجرد القراءة؛ singleton وأنماط بلا حاجة فعلية تُقرأ لفهم الفكرة فقط."
        },
        {
          "scope": "الفصول 1–11: أسماء، دوال، تعليقات، تنسيق، كائنات، أخطاء، حدود، اختبارات، classes وsystems.",
          "why": "المعيار هو الوضوح والسلوك المثبت، لا نسخ وصفات الكتاب حرفيًا.",
          "skip": "لا تكرر درس الاختبارات من engineering؛ استخدمه الآن لمقارنة حدود المكونات."
        },
        {
          "scope": "صفحات الأنماط وcode smells وrefactoring techniques كمرجع ثانٍ مصور.",
          "why": "شرح مختصر ومصور يكمل الكتاب ويربط النمط بالمشكلة.",
          "skip": "لا تتبع أمثلة اللغات الأخرى؛ ترجمها إلى PHP/Laravel."
        }
      ]
    },
    "systems": {
      "goal": "فهم حدود SQL والفهارس والمعاملات والتزامن والنسخ والتقسيم والتأخير والتعافي في خدمة ويب، وتصميم نظام صغير بتبرير واضح.",
      "gate": [
        "فسر EXPLAIN لخطة استعلام وأضف index مبررًا بقياس أو query pattern.",
        "اشرح isolation anomaly وامنع double booking داخل transaction مع اختبار تنافس محلي.",
        "صمم retry/idempotency لعمل خلفي وناقش أثر cache/replication lag."
      ],
      "sources": [
        {
          "scope": "فصول SQL: Anatomy of an Index، The Where Clause (ومنها concatenated keys)، Join، Sorting/Grouping، Partial Results (pagination)، مع قراءة خطط EXPLAIN.",
          "why": "مرجع تطبيقي لمحركات SQL الشائعة؛ طبّق على محرك المشروع.",
          "skip": "تجاوز تفاصيل محرك غير مستخدم، ولا تضف index بلا استعلام وقياس يبررانه."
        },
        {
          "scope": "الفصول 4 (Processes)، 13 (Address Spaces)، 26–32 (Concurrency, Threads API, Locks, Condition Variables, Semaphores, Concurrency Bugs).",
          "why": "مصدر مجاني يبني نموذج التزامن الذي تعتمد عليه المعاملات والأقفال والـ queues.",
          "skip": "لا تدرس الذاكرة الافتراضية والتخزين بتعمق؛ الجزء المختار فقط هو المطلوب لفهم التزامن."
        },
        {
          "scope": "الطبعة الأولى الفصول 1–11 (ملف Extra/DDIA.pdf): reliability/scalability/maintainability، data models، storage، encoding، replication، partitioning، transactions، distributed trouble، consistency/consensus، batch، stream.",
          "why": "الكتاب المرجعي للأنظمة المعتمدة على البيانات؛ يربط ما تطبقه في Laravel بالأسباب العميقة.",
          "skip": "لا تتعمق في الإثباتات الصورية للـ consensus."
        },
        {
          "scope": "الفصول 1–15: scale from zero، estimation، framework، rate limiter، consistent hashing، key-value store، unique ID، URL shortener، crawler، notifications، news feed، chat، autocomplete، YouTube، Google Drive.",
          "why": "تمارين تصميم تطبق مفاهيم DDIA في سيناريوهات مقابلات واضحة.",
          "skip": "لا تحفظ الحلول؛ استعمل إطار الفصل 3 وقارن بدائلك أنت."
        },
        {
          "scope": "ملاحظات التزامن والتوزيع المرتبطة بالاتساق والنسخ.",
          "why": "مصدر جامعي اختياري لتعميق نقطة بعينها.",
          "skip": "لا تدرس كل المحاضرات؛ انتق موضوعًا محددًا وارجع لتطبيق الحجز."
        },
        {
          "scope": "23 محاضرة جامعية قصيرة لمؤلف DDIA تغطي الشبكات، RPC، الأعطال، الساعات، السببية، البث، النسخ المتماثل، Quorums، الإجماع وRaft، الالتزام من مرحلتين (2PC)، Linearizability، الاتساق النهائي، CRDTs، وSpanner.",
          "why": "مرافق بصري شديد الوضوح لفصول DDIA 1 ومن 5 إلى 10؛ شاهد المحاضرات المربوطة بكل جلسة مباشرة داخل صفحة المذاكرة قبل القراءة أو معها.",
          "skip": "لا تشاهد القائمة كاملة دفعة واحدة؛ اكتفِ بالمحاضرة أو الثلاث المربوطة بجلستك الحالية ثم ارجع للتطبيق العملي."
        }
      ]
    },
    "lld": {
      "goal": "تصميم أنظمة منخفضة المستوى (LLD / Machine Coding) وبناء مكونات متزامنة خالية من سباقات البيانات تحت ضغط وقت المقابلات.",
      "gate": [
        "أكمل 3 مسائل LLD كاملة (Rate Limiter, LRU/LFU+TTL, Pub-Sub أو Parking/Booking) في 45–60 دقيقة لكل منها بكود نظيف واختبارات وحدية.",
        "نفّذ Bounded Blocking Queue وThread Pool وConcurrent Sharded Map في C++ أو لغة أنظمة مع اجتياز ThreadSanitizer (TSan) أو اختبارات stress متوازية بلا deadlock أو data race.",
        "اشرح بالفيديو أو الكتابة بالإنجليزية حدود الأقفال (coarse vs striped vs RW lock) ومفاضلات الذاكرة والتزامن لكل تصميم."
      ],
      "sources": [
        {
          "scope": "تطبيق عملي للـ mutexes وcondition variables وsemaphores ومشكلات التزامن الشائعة.",
          "why": "المرجع الأساسي لتحويل مفاهيم التزامن إلى هياكل بيانات آمنة بالكود.",
          "skip": "لا تكتفِ بالقراءة النظرية؛ كل مفهوم هنا يُثبت بتنفيذ فعلي واختبار تحت التوازي."
        },
        {
          "scope": "std::thread, std::mutex, std::shared_mutex, std::condition_variable, std::atomic.",
          "why": "المرجع الرسمي للواجهات وضمانات الذاكرة والـ memory ordering في C++ الحديث.",
          "skip": "تجنب lock-free programming المعقد إلا بعد إتقان mutex وcondition_variable بالكامل."
        },
        {
          "scope": "Strategy, Observer, Command, State, Factory, Decorator في تصميم الأنظمة.",
          "why": "تطبيق الأنماط داخل مسائل Machine Coding بدون over-engineering.",
          "skip": "لا تحفظ أسماء أنماط بلا مشكلة حقيقية تستدعيها."
        },
        {
          "scope": "مسائل Design وConcurrency القياسية للتدريب على كتابة APIs خيطية آمنة.",
          "why": "تحقق عملي سريع من صحة الـ invariants تحت قيود المقابلة.",
          "skip": "لا تعتمد على اجتياز اختبارات سطحية؛ أضف اختبارات تنافس متعددة الخيوط."
        }
      ]
    },
    "production": {
      "goal": "بناء خدمة حجز موزعة عالية الاعتمادية (بلغة من اختيارك: Go أو C++ أو Java أو Python أو PHP) مع locking وidempotency وoutbox وcaching ومراقبة واختبار حمل وحقن أعطال.",
      "gate": [
        "الخدمة تعمل بأمر Docker Compose واحد، وتمرر اختبار تنافس 100 طلب متزامن على نفس الفترة بحجز واحد ناجح فقط وidempotency آمن.",
        "توجد لوحة metrics وtraces (OpenTelemetry) واختبار حمل k6 موثق بأرقام p50/p95/p99 قبل وبعد التحسين.",
        "موثق على الأقل 3 تجارب حقن أعطال (DB بطيئة، Redis متوقف، سقوط worker في منتصف المهمة) مع خطة التعافي وإعادة التشغيل."
      ],
      "sources": [
        {
          "scope": "تطبيق عملي لأنماط المعاملات، Outbox، Idempotency، والنسخ في خدمة حقيقية.",
          "why": "يربط النظرية التي درستها في Systems بكود وتشغيل فعلي قابل للقياس.",
          "skip": "لا تعد قراءة الفصول كاملة؛ ارجع فقط للتفصيل الذي يخدم قرار التصميم في الخدمة."
        },
        {
          "scope": "Distributed Tracing، Metrics، Context Propagation، وStructured Logs.",
          "why": "المعيار الصناعي المفتوح للمراقبة في الأنظمة الموزعة عبر كل اللغات.",
          "skip": "ركّز على instrumentation للـ HTTP وDB وQueue وليس إعداد مكونات معقدة غير مستخدمة."
        },
        {
          "scope": "سيناريوهات الضغط، thresholds، p95/p99، واختبار التنافس (concurrency spikes).",
          "why": "لإثبات أداء الخدمة بالأرقام وليس بالانطباع.",
          "skip": "تجنب اختبارات smoke السطحية؛ صمّم سيناريو يحاكي التنافس على مورد ساخن."
        },
        {
          "scope": "Timeouts، Retries with Backoff & Jitter، Circuit Breakers، وIdempotency.",
          "why": "خبرة تشغيلية حقيقية من شركات بحجم FAANG لحل أعطال الإنتاج.",
          "skip": "لا تطبق نمطًا دون اختبار يثبت الحاجة إليه في خدمتك."
        },
        {
          "scope": "تفويض الـ API (BOLA/IDOR)، مبدأ أقل صلاحية (Least Privilege)، إخفاء الـ PII وسجلات التدقيق، وحدود الأمان لتطبيقات LLM واستدعاء الأدوات.",
          "why": "المعايير الصناعية الرسمية لأمان خدمات الإنتاج سواء الكلاسيكية أو المعتمدة على الـ LLM.",
          "skip": "ركّز على التفويض وحماية الأسرار والحدود الحتمية حول استدعاء الأدوات بدل القوائم الشكلية."
        },
        {
          "scope": "فصل المنطق الحتمي عن الاحتمالي، فهم الـ LLM من الداخل (Karpathy)، أنماط الـ Agents الفعّالة (Anthropic)، وأنظمة التقييم الآلية (Evals).",
          "why": "أقوى مراجع هندسية عملية تركز على الاعتمادية والحواجز الحتمية والـ Evals بعيدًا عن تهويل الـ AI.",
          "skip": "تجاوز تدريب النماذج من الصفر ومعادلات PyTorch؛ ركّز على معمارية الدمج والحماية والتكلفة والتقييم."
        }
      ]
    },
    "interview": {
      "goal": "إظهار التفكير التقني والتواصل بالإنجليزية المهنية دون ادعاء ضمان التوظيف.",
      "gate": [
        "7/10 مسائل medium جديدة في جلسات 45 دقيقة، مع 3 coding mocks و2 system/design mocks.",
        "حضّر 6 قصص STAR صادقة مع الأثر والقيود والتعلم، واشرح مشروع الحجز بالإنجليزية.",
        "في mock واحد على الأقل، اطلب توضيح المتطلبات وناقش بدائل واختبر الحالات الحدية.",
        "غطِّ قيم وثقافة كل شركة مستهدفة (Amazon وGoogle وMeta وApple وNetflix وMicrosoft) بقصص مربوطة في بنك القصص، مع AI behavioral mock واحد على الأقل بدرجة 3 أو أكثر لكل شركة، وجولة برمجة بمساعدة AI واحدة موثقة."
      ],
      "sources": [
        {
          "scope": "أمثلة مقابلات SDE II: coding, system design, leadership principles والسلوك.",
          "why": "مرجع شركة واحدة يوضح شكل الاستعداد؛ استخدمه للتدريب على أمثلة لا كمعيار كل الشركات.",
          "skip": "لا تحفظ إجابات أو تفترض أن كل مقابلة تتبع Amazon؛ لا تدّع خبرة غير حقيقية."
        },
        {
          "scope": "شكل مراحل التوظيف، التحضير للمقابلة البرمجية والسلوكية والسيرة الذاتية والتفاوض.",
          "why": "مرجع مجاني منظم لخطوات الاستعداد؛ يكمل مثال Amazon بمنظور عام.",
          "skip": "لا تتبع جداول التحضير حرفيًا؛ كيّفها مع وقتك وأهدافك."
        },
        {
          "scope": "محاكاة مقابلات مع نظراء أو مقابلين لتدريب الكلام الإنجليزي تحت ضغط الوقت.",
          "why": "مصدر محاكاة حقيقية؛ يختلف التوفر والمستوى حسب الحساب والوقت.",
          "skip": "لا تعتمد على منصة واحدة؛ يمكن استبدالها بمحاكاة مع صديق إذا لم تتوفر."
        },
        {
          "scope": "اختيار مسائل unseen medium من أنماط متعددة للمحاكاة.",
          "why": "تدريب توقيتي قابل للقياس.",
          "skip": "لا تستخدم مسائل سبق حفظ حلها لتقدير الجاهزية."
        }
      ]
    }
  },
  "lessons": {
    "cpp.files": {
      "goal": "إعادة بناء مشروع C++ صغير من أوامر موثقة وتشخيص نوع الخطأ.",
      "learn": "استخدم أيام Lafore 2–7 الحالية للمفاهيم؛ لا تكررها. تعلّم compile/link diagnostics، تحذيرات المترجم، debugger وsanitizer كأدوات تكميلية.",
      "apply": "ابنِ تمرينًا من أيام الخطة مع -Wall -Wextra -Wpedantic؛ أصلح compile error وruntime bug وسجل خطوات البناء.",
      "recall": "ما الفرق بين خطأ ترجمة وربط وتشغيل؟ كيف تضيق مكان الخلل؟",
      "evidence": "بناء نظيف وأربع حالات اختبار وتشخيص موثق للـ bug.",
      "sessionScope": "جلسة واحدة؛ المؤقّت يتبع تقسيم وقتك في الإعدادات. بوابات الإتقان والمخرجات التي تتطلب تكرارًا تمتد عبر جلسات مستقلة.",
      "resources": [
        "ما الذي تفعّله -Wall و-Wextra و-Wpedantic؛ تصفّح القائمة واقرأ ما يظهر لك.",
        "كيف تبني بـ -fsanitize=address وتقرأ تقريره للـ runtime bug."
      ],
      "problems": []
    },
    "cpp.multifile": {
      "goal": "تنظيم declarations/definitions والقراءة والكتابة للملفات دون خلط compile/link.",
      "learn": "بعد Lafore 13 (Multifile Programs، PDF pp. 659-706)، طبّق header/source/main. تصفّح Lafore 12 (Streams and Files، PDF pp. 593-658، وبالتحديد قسم Disk File I/O في pp. 609-629) فقط إذا اختير تمرين ملفات؛ والفصل 14 (Templates and Exceptions) مرجع عند الحاجة للقوالب والاستثناءات.",
      "apply": "قسّم CLI صغيرًا إلى header وsource وmain، أضف قراءة ملف اختياري وحالات الملف المفقود/الفارغ/المشوه.",
      "recall": "ما الذي يوضع في header؟ ما الذي يحله linker؟ كيف يبلغ الخطأ للمستخدم؟",
      "evidence": "تشغيل من بناء نظيف واختبارات للملف المفقود والفارغ والمدخل المشوه.",
      "sessionScope": "جلسة واحدة؛ المؤقّت يتبع تقسيم وقتك في الإعدادات. بوابات الإتقان والمخرجات التي تتطلب تكرارًا تمتد عبر جلسات مستقلة.",
      "resources": [
        "الـ headers وملفات المصدر والربط وnamespaces. الفصل 14 (القوالب والاستثناءات) مرجع فقط.",
        "تصفّح اختياري، فقط عند اختيار تمرين قراءة ملف: إدخال وإخراج الملفات المنسق والثنائي ومعالجة الأخطاء."
      ],
      "problems": []
    },
    "cpp.ownership": {
      "goal": "اكتب كودًا يحرر الموارد تلقائيًا ويعبّر عن الملكية بوضوح.",
      "learn": "بعد الفصل 6 (classes) والفصل 10 (pointers) في Lafore، سدّ فجوتين تتخطاهما الأيام الأساسية: copy constructor الافتراضي (Lafore PDF pp. 264-266) وconst member functions وconst objects (Lafore PDF pp. 278-282)، واجعل كل دالة لا تعدّل الكائن const ومرّر الكائنات الكبيرة بـ const T&. ثم تعلم RAII وunique_ptr من Modern C++ Tutorial PDF الفصل 5 (القسمان 5.1 و5.3، pp. 68-72) وcppreference لا منسوبة إلى Lafore؛ قاعدة عملية: reference = مستعار وغير فارغ، raw pointer = مستعار اختياري، unique_ptr = المالك.",
      "apply": "طبّق unique_ptr على مورد حصري، قارنه بـ shared_ptr، واختبر مسار فشل مع destructor تلقائي.",
      "recall": "متى نستخدم reference أو pointer أو unique_ptr؟ لماذا نقل الملكية أفضل من shared ownership أحيانًا؟",
      "evidence": "اختبارات نجاح وفشل لا تترك موردًا مفتوحًا ولا تستخدم new/delete يدويًا في مسار التطبيق.",
      "sessionScope": "جلسة واحدة؛ المؤقّت يتبع تقسيم وقتك في الإعدادات. بوابات الإتقان والمخرجات التي تتطلب تكرارًا تمتد عبر جلسات مستقلة.",
      "resources": [
        "اختر مقطعًا عن الموارد والملكية بعد تثبيت classes/pointers في خطة Lafore."
      ],
      "problems": []
    },
    "cpp.stl": {
      "goal": "استخدام الحاويتين الأساسيتين بأمان قبل تعمق STL في أيام الخطة.",
      "learn": "تُدرج هذه الجلسة بعد Lafore 3 (الحلقات والقرارات): قدّم string وvector والفهرسة والحجم مع حلقات for بسيطة بالفهرس (حلقة range-for تُشرح لاحقًا في Modern C++ 1). بعد Lafore 5–7، ارجع في جلسة لاحقة لتوسيعها إلى iterators وmap/unordered_map/set والخوارزميات العامة. لا تفترض معرفة functions أو arrays في المدخل المبكر.",
      "apply": "اكتب قائمة مهام قصيرة في vector<string>؛ أضف/احذف عنصرًا، اعرضها بحلقة for بالفهرس (حلقة range-for تأتي لاحقًا في Modern C++ 1)، واختبر القائمة الفارغة والفهرسة خارج الحدود. سجّل أن فرز المكتبة والحاويات الترابطية مؤجلة.",
      "recall": "متى تستخدم vector بدل array ثابتة؟ ما خطر الوصول بفهرس خارج الحجم؟",
      "evidence": "برنامج صغير قابل للبناء يختبر الإضافة والعرض والحالة الفارغة ويتجنب الوصول غير الصالح؛ قائمة بما يؤجل إلى مراجعة STL.",
      "sessionScope": "جلسة واحدة؛ المؤقّت يتبع تقسيم وقتك في الإعدادات. بوابات الإتقان والمخرجات التي تتطلب تكرارًا تمتد عبر جلسات مستقلة.",
      "resources": [
        "اقرأ فقط size وoperator[] وat وpush_back والدمج والمقارنة، وتجاهل الباقي.",
        "اقرأ فقط push_back وpop_back وsize وempty والفرق بين operator[] وat والحذف بالموضع، وأجّل allocators وiterators."
      ],
      "problems": []
    },
    "cpp.move": {
      "goal": "شرح lvalue/rvalue وكتابة نوع يتبع rule of 0/3/5 بنسخ ونقل صحيحين.",
      "learn": "cppreference: Rule of three/five/zero، std::move وstd::forward (مبدأ فقط)، move constructor وmove assignment، copy elision؛ مراجعة destructors (Lafore PDF pp. 258-259) وassignment operator وcopy initialization (Lafore PDF pp. 558-566) وقسم rvalue reference في Modern C++ Tutorial PDF القسم 3.3 (pp. 49-57).",
      "apply": "اكتب class Buffer يملك مصفوفة ديناميكية بدون smart pointer: نفذ rule of five ثم أعد كتابته بـ std::vector (rule of zero) وقارن الكود.",
      "recall": "متى يولّد المترجم move تلقائيًا؟ لماذا الكائن بعد std::move في حالة valid but unspecified؟",
      "evidence": "اختبار يعدّ النسخ والنقل ويثبت عدم double free تحت sanitizer.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "المرجع الرسمي للقاعدة.",
        "سلوك std::move وحدوده.",
        "مقطع عن move semantics."
      ],
      "problems": [
        "مؤشران في المكان مع std::swap (ينفَّذ بالنقل فلا نسخ للعناصر).",
        "ابنِ string جديدًا وأرجعه بالقيمة: المترجم يحذف النسخة أو ينقلها (NRVO) فلا deep copy."
      ]
    },
    "cpp.smartptr": {
      "goal": "تصميم ملكية واضحة بين الكائنات وكسر الدورات بـ weak_ptr.",
      "learn": "cppreference: unique_ptr (deleters، make_unique)، shared_ptr (control block، make_shared)، weak_ptr (lock)، enable_shared_from_this؛ قاعدة: unique افتراضيًا، shared عند ملكية فعلية مشتركة؛ وكذلك Modern C++ Tutorial PDF الفصل 5 (pp. 68-73).",
      "apply": "ابنِ شجرة/رسمًا بـ parent و children: children يملكها unique_ptr وparent عبر raw أو weak_ptr؛ أنشئ دورة shared_ptr عمدًا ثم أصلحها.",
      "recall": "متى تمرر shared_ptr بالقيمة؟ كيف يسبب shared_ptr دورة تسرّب؟",
      "evidence": "اختبار يكشف التسرب تحت sanitizer قبل الإصلاح ويختفي بعده، وجدول يبين المالك لكل مؤشر.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مرجع unique_ptr.",
        "control block وعدّاد المراجع.",
        "كسر الدورات.",
        "قاعدة اختيار المؤشر."
      ],
      "problems": [
        "deque بسعة ثابتة يملك مخزنه: اكتبه كـ class خاص (مخزن vector أو unique_ptr<int[]> بدون delete يدوي).",
        "عقد مترابطة بمؤشرات: اكتب جدول ملكية يبين من يملك كل عقدة وأي مؤشر مستعار فقط (LeetCode يعطي raw nodes)."
      ]
    },
    "cpp.lambdas": {
      "goal": "كتابة lambdas بأمان واختيار capture وstd::function أو template عند الحاجة.",
      "learn": "cppreference: Lambda expressions (captures by value/reference، mutable، وinit-capture وgeneric lambdas من C++14؛ والـ capture الضمني لـ this عبر [=] مهجور في C++20)، std::function وكلفة type erasure، تمرير callable كـ template parameter؛ وكذلك Modern C++ Tutorial PDF القسم 3.1 Lambda Expression (pp. 44-46) والقسم 3.2 Function Object Wrapper (pp. 47-48).",
      "apply": "اكتب دالة filter/transform تقبل callable بثلاث طرق (template، std::function، function pointer)، واختبر capture بالمرجع لمتغير انتهت حياته لتفهم dangling.",
      "recall": "ما الفرق بين [=] و[&]؟ متى يكلّف std::function أكثر من template؟",
      "evidence": "اختبارات للطرق الثلاث وملاحظة مكتوبة عن dangling capture مع تشغيل ASan (اضبط ASAN_OPTIONS=detect_stack_use_after_return=1 ليلتقط المتغير المحلي المنتهي).",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "المرجع الرسمي للـ captures.",
        "الواجهة وملاحظات الكلفة.",
        "مقطع عن lambdas."
      ],
      "problems": [
        "مرّر predicate على شكل lambda (يغلّف std::isalpha) إلى حلقة المؤشرين.",
        "رتّب بـ lambda comparator (std::popcount في C++20 أو __builtin_popcount في GCC/Clang)."
      ]
    },
    "cpp.algorithms": {
      "goal": "استبدال الحلقات اليدوية بخوارزميات STL مع فهم فئات iterators وإبطالها.",
      "learn": "cppreference: Iterator library (categories، invalidation rules للحاويات)، <algorithm> (sort يحتاج random-access iterators، find_if، transform، accumulate من <numeric>، remove-erase idiom وstd::erase/erase_if في C++20، lower_bound على نطاق مرتب)، مدخل إلى C++20 ranges وviews (يحتاج -std=c++20 ومترجمًا حديثًا). وتعلّم جدول كلفة الحاويات: vector الوصول O(1) وpush_back amortized O(1) والإدراج/الحذف في الوسط O(n)؛ deque الوصول O(1) والإضافة/الحذف من الطرفين O(1) والوسط O(n)؛ list الإدراج/الحذف O(1) بوجود iterator ولا وصول عشوائي والبحث O(n)؛ set/map الإدراج/الحذف/البحث O(log n) ومرتبة؛ unordered_set/unordered_map المتوسط O(1) وأسوأ حالة O(n)؛ priority_queue الإضافة/السحب O(log n) وtop هو O(1) بلا بحث ولا مرور. إبطال iterators: إعادة تخصيص vector تبطل الجميع والإدراج/الحذف يبطلان من الموضع فصاعدًا؛ الإدراج عند طرفي deque يبطل iterators دون references؛ list/set/map تبطل المحذوف فقط؛ إعادة rehash تبطل iterators الحاويات غير المرتبة.",
      "apply": "أعد كتابة 4 حلقات يدوية من تمارين سابقة بـ STL algorithms، ثم اكتب كودًا يبطل iterator عمدًا وأصلحه؛ وأخيرًا اكتب جدول كلفة الحاويات من الذاكرة مع مثال إبطال لكل حاوية.",
      "recall": "متى يبطل push_back الـ iterators؟ لماذا remove لا يحذف فعليًا؟ أي حاوية تعطي find بمتوسط O(1) وما أسوأ حالة لها؟",
      "evidence": "قبل/بعد للأربع حلقات مع اختبارات متطابقة، وأمثلة إبطال موثقة وجدول الكلفة.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "فهرس الخوارزميات.",
        "فئات iterators.",
        "مدخل إلى ranges في C++20."
      ],
      "problems": [
        "رتّب بـ std::sort ثم اجمع العناصر المتجاورة في أزواج بحلقة بفهرس.",
        "قارن std::sort مع تمريرات nth_element/max_element واذكر كلفة كل منها."
      ]
    },
    "cpp.cmake": {
      "goal": "بناء مشروع متعدد الملفات بـ CMake مع اختبارات تعمل عبر ctest.",
      "learn": "CMake tutorial: add_executable/add_library، target_include_directories، target_compile_options (تحذيرات)، FetchContent لـ Catch2/GoogleTest، enable_testing وadd_test وctest.",
      "apply": "حوّل مشروع cpp.multifile إلى CMake مع library وexecutable وtests؛ أضف -Wall -Wextra -Wpedantic وfail على التحذير.",
      "recall": "ما الفرق بين PUBLIC وPRIVATE في target_link_libraries؟ لماذا out-of-source build؟",
      "evidence": "أوامر cmake --build وctest تنجح من مجلد build نظيف وتفشل عند اختبار مكسور.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "الدليل الرسمي خطوة بخطوة.",
        "تشغيل الاختبارات.",
        "مرجع الترويسات المستعملة."
      ],
      "problems": [
        "استخدمها كالكود المختبَر: ضعها في library target واكتب 5 حالات ctest على الأقل للحالات الحدية.",
        "دالة ثانية في نفس الـ library؛ غطِّ المدخل الفارغ ومدخل كل عناصره مكررة بـ ctest."
      ]
    },
    "cpp.debug": {
      "goal": "تشخيص crash وتسرب وسلوك غير معرّف بـ gdb/lldb وASan/UBSan.",
      "learn": "gdb/lldb: breakpoints، backtrace، watchpoints، print/frames؛ AddressSanitizer وUndefinedBehaviorSanitizer (-fsanitize=address,undefined -g)؛ قراءة تقرير ASan.",
      "apply": "أنتج 4 أخطاء عمدًا (use-after-free، buffer overflow، signed overflow، leak) وشخّص كل منها بالـ debugger والـ sanitizer.",
      "recall": "ما الذي تلتقطه ASan ولا تلتقطه UBSan؟ كيف تضع watchpoint؟",
      "evidence": "تقرير يضم أربعة أخطاء بسطر السبب والإصلاح ونتيجة sanitizer بعده نظيفة.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "تفاصيل الأداة وقراءة التقارير.",
        "قائمة الفحوص.",
        "أمثلة على السلوك غير المعرّف."
      ],
      "problems": [
        "حساب فهارس: أدخل خطأ off-by-one عمدًا ودع ASan يبلّغ عن الوصول خارج الحدود.",
        "a*a في int يتجاوز عند c كبير: أعد إنتاجه بـ UBSan ثم أصلحه بـ long long."
      ]
    },
    "ds.analysis": {
      "goal": "قدّر الزمن والذاكرة قبل اختيار البنية.",
      "learn": "Weiss 2.1–2.4: ما معنى النمو، Big-O وOmega وTheta، وأمثلة الدوال الشائعة (log n، n log n، n²)، وحسابات زمن التنفيذ؛ مع amortized O(1) لـ push_back عند مضاعفة vector (cppreference: std::vector).",
      "apply": "قِس نسختين من lookup وإدراج على أحجام مختلفة، ثم اكتب جدول عمليات للبنى المرشحة.",
      "recall": "ما أسوأ حالة ومتوسطها؟ وما الذي تخفيه الثوابت؟",
      "evidence": "جدول قياسات وتبرير مكتوب لاختيار بنية في 3 سيناريوهات.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "تعريفات النمو والتدوين الرمزي وحسابات زمن التشغيل. (القراءة الأساسية للجلسة)"
      ],
      "problems": [
        "عدّ التكرار بـ hash map مقابل الفرز وعدّ المتتاليات.",
        "قارن set بفرز ومؤشرين."
      ]
    },
    "ds.analysis.loops": {
      "goal": "استخراج Big-O من حلقات متداخلة وشرطية دون تخمين.",
      "learn": "Weiss 2.3–2.4: قواعد الحلقات المتداخلة والتتابع والشرط، وتحليل أمثلة max subsequence sum بأربع كلفات.",
      "apply": "حلل 6 مقاطع كود بخط اليد ثم تحقق بعدّاد عمليات فعلي؛ طبّق على maximum subarray بحلين.",
      "recall": "لماذا حلقتان متداخلتان قد تكونان O(n) وليس O(n²)؟",
      "evidence": "ست تحليلات صحيحة مع عدّاد يطابق التوقع.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "قواعد تحليل زمن التشغيل ومثال max subsequence. (القراءة الأساسية للجلسة)"
      ],
      "problems": [
        "قارن O(n³) وO(n²) وO(n).",
        "نافذة ثابتة بكلفة O(n)."
      ]
    },
    "ds.analysis.recurrence": {
      "goal": "استنتاج كلفة divide and conquer وbinary search.",
      "learn": "Weiss 2.4.4–2.4.5: لوغاريتمات في زمن التشغيل، binary search، Euclid، وحل recurrence بالتوسيع.",
      "apply": "احسب T(n) لـ binary search وmerge sort بالتوسيع، واختبر عدد الخطوات عمليًا.",
      "recall": "لماذا binary search هو log n؟ كيف تفك T(n)=2T(n/2)+n؟",
      "evidence": "اشتقاق مكتوب لـ T(n) في حالتين مع ربطه بقياس.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "اللوغاريتمات وbinary search وEuclid. (القراءة الأساسية للجلسة)"
      ],
      "problems": [
        "binary search على إجابة مع تحليل log.",
        "تحليل log n عمليًا."
      ]
    },
    "ds.analysis.amortized": {
      "goal": "تفسير amortized O(1) لـ push_back والـ cache والذاكرة.",
      "learn": "Weiss 2.4.5 (حدود تحليل أسوأ حالة) وأمثلة vector growth: doubling مقابل زيادة ثابتة؛ مقدمة عن المساحة الإضافية والـ cache locality.",
      "apply": "اكتب dynamic array مبسطًا بسياسة doubling وسياسة +10 وقارن عدد النسخ لـ 100000 إضافة.",
      "recall": "لماذا push_back متوسطه O(1) رغم نسخ أحيانًا؟",
      "evidence": "رسم أو جدول لعدد النسخ مع استنتاج الفرق بين السياستين.",
      "sessionScope": "تقدير محتوى الجلسة: 120 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مراجعة تحليل الحالات والمطفأة. (القراءة الأساسية للجلسة)",
        "تأكيد ضمانات الكلفة في المكتبة القياسية."
      ],
      "problems": [
        "مدخل عملي لتحليل الإدراج المتكرر.",
        "نافذة مع set."
      ]
    },
    "ds.analysis.arrays-hashing": {
      "goal": "التعرف على متى يحوّل hash map البحث إلى O(1).",
      "learn": "مراجعة قصيرة ثم NeetCode Arrays & Hashing: frequency counting، complement lookup، grouping بمفتاح مشتق.",
      "apply": "حل المسائل بمحاولة مستقلة 25 دقيقة لكل مسألة ثم اكتب تعقيد كل حل وبديله الأبطأ.",
      "recall": "متى يكفي set ومتى تحتاج map؟ ما مفتاح التجميع؟",
      "evidence": "ثلاثة حلول مستقلة بتعقيد مكتوب وحالات حدية (فارغ، تكرار).",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "اختر مسائل Arrays & Hashing الأساسية."
      ],
      "problems": [
        "عدّ التكرار.",
        "complement lookup بخريطة عدّ.",
        "تجميع بمفتاح مشتق."
      ]
    },
    "ds.linear": {
      "goal": "تنفيذ list بمؤشرات والحفاظ على invariants.",
      "learn": "Weiss 3.1–3.3 (اقرأها بتركيز): ADT list، المصفوفة مقابل linked list (3.2.2 القوائم المترابطة البسيطة)، إدراج وحذف وعقدة head، وvector/list والـ iterators في STL؛ و3.4–3.5 (تنفيذ vector وlist) كمرجع.",
      "apply": "نفذ singly linked list بـ push_front وpush_back وremove وfind واختبر الفارغة والعقدة الواحدة.",
      "recall": "ما invariant القائمة؟ أين يحدث تسرب الذاكرة؟",
      "evidence": "اختبارات empty/single/remove head/tail مع sanitizer نظيف.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "ADT list والتنفيذ المترابط. (القراءة الأساسية للجلسة)"
      ],
      "problems": [
        "عكس المؤشرات تكراريًا وبالاستدعاء الذاتي.",
        "كشف الدورة بمؤشرين سريع وبطيء."
      ],
      "optionalProblems": [
        "تبديل المؤشرات بحذر.",
        "حذف العقدة الوسطى مع dummy."
      ]
    },
    "ds.linear.dll": {
      "goal": "استخدام sentinel nodes لتبسيط الحالات الحدية.",
      "learn": "Weiss 3.3 و3.5: doubly linked list، header/tail nodes، circular lists، وiterator invalidation.",
      "apply": "أعد تنفيذ list بـ sentinels ثنائية الاتجاه مع iterator بسيط وقارن عدد الحالات الشرطية.",
      "recall": "ما الذي تلغيه sentinels؟ متى يبطل iterator؟",
      "evidence": "نسخة بلا شروط خاصة لـ head/tail واختبارات إدراج وحذف في الأطراف.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "القوائم الثنائية والتنفيذ مع iterators. (القراءة الأساسية للجلسة)"
      ],
      "problems": [
        "مؤشران بسرعتين.",
        "حذف دون head."
      ]
    },
    "ds.linear.vector": {
      "goal": "فهم كلفة النسخ والنقل داخل حاوية ديناميكية.",
      "learn": "Weiss 3.4: تنفيذ Vector class، rule of five، resize وcapacity، وتبرير move.",
      "apply": "نفذ Vector<T> مع push_back وoperator[] وcopy/move وتحقق من عدم تسريب الذاكرة.",
      "recall": "متى يبطل iterator في vector؟ ما فائدة move؟",
      "evidence": "اختبارات نسخ ونقل وتجاوز السعة مع sanitizer نظيف.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "تنفيذ vector ومنطق السعة. (القراءة الأساسية للجلسة)"
      ],
      "problems": [
        "تعديل في المكان بمؤشرين.",
        "كتابة بمؤشرين مع حد التكرار."
      ]
    },
    "ds.linear.stack": {
      "goal": "التعرف على مسائل LIFO وتنفيذ stack بمصفوفة وبقائمة.",
      "learn": "Weiss 3.6: stack ADT، التنفيذان، balancing symbols، postfix evaluation، ومكدس الاستدعاءات.",
      "apply": "نفذ stack بنسختين واحسب تعبير postfix، واختبر underflow.",
      "recall": "لماذا ترتبط الأقواس والاستدعاءات بالـ stack؟",
      "evidence": "تقييم postfix صحيح وفحص أقواس بحالات مشوهة.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "الـ stack ADT وتطبيقاته. (القراءة الأساسية للجلسة)"
      ],
      "problems": [
        "مطابقة الأقواس الكلاسيكية بالـ stack.",
        "حفظ حالة إضافية مع stack.",
        "postfix مباشر."
      ],
      "optionalProblems": [
        "stack لموازنة الأقواس وحذف الزائد."
      ]
    },
    "ds.linear.queue": {
      "goal": "تنفيذ queue بكلفة O(1) وفهم الطابور الدائري.",
      "learn": "Weiss 3.7: queue ADT، array circular implementation، تطبيقات الطوابير؛ وstd::deque وstd::queue.",
      "apply": "نفذ queue دائريًا بـ capacity ثابتة، واختبر الامتلاء والفراغ والالتفاف.",
      "recall": "ما invariant الطابور الدائري؟ كيف تميز الممتلئ من الفارغ؟",
      "evidence": "اختبارات full/empty/wrap-around مع تبرير اختيار الـ capacity.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "الطابور وتنفيذه الدائري. (القراءة الأساسية للجلسة)"
      ],
      "problems": [
        "نفس invariant مع واجهة LeetCode.",
        "كلفة O(1) مطفأة لعمليات الطابور."
      ]
    },
    "ds.linear.lists-practice": {
      "goal": "التعامل مع المؤشرات بأمان عبر dummy node ومؤشرين.",
      "learn": "NeetCode Linked List: reverse، merge، fast/slow، dummy head، وإزالة العقدة النونية من النهاية.",
      "apply": "ارسم الذاكرة قبل كل حل؛ نفذ مع dummy node وحدد حالات القائمة الفارغة والعقدة الواحدة.",
      "recall": "متى تحتاج dummy node؟ كيف يكشف fast/slow الدورة؟",
      "evidence": "أربعة حلول مستقلة مع رسم مؤشرات واختبار للقائمة الفارغة.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مسائل Linked List الأساسية."
      ],
      "problems": [
        "دمج قائمتين بمؤشر رأس وهمي (dummy head).",
        "مؤشران بفاصل ثابت.",
        "دمج إيجاد المنتصف والعكس والدمج.",
        "عكس مجموعات k مع إعادة توصيل المؤشرات (الأصعب؛ حدد لها وقتًا)."
      ],
      "optionalProblems": [
        "dummy node وتجميع العقد بين الأصفار."
      ]
    },
    "ds.linear.lru": {
      "goal": "دمج hash map مع قائمة ثنائية لتصميم بنية O(1).",
      "learn": "ابدأ بالقائمة مزدوجة الربط (Weiss 3.5: عقد sentinel للرأس والذيل، وحذف O(1) بمعلومية العقدة)، ثم LRU cache = hash map + doubly linked list، وcopy list with random pointer بخريطة، وجمع الأرقام بالـ carry على القوائم؛ مراجعة invariants.",
      "apply": "نفذ LRU مع اختبار eviction وتحديث المفتاح الموجود وcapacity=1.",
      "recall": "لماذا تحتاج الخريطة والقائمة معًا؟ ما invariant ترتيب الاستخدام؟",
      "evidence": "LRU يجتاز اختبار تعاقب get/put والـ eviction بالترتيب الصحيح.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مسائل Linked List المتقدمة والتصميم."
      ],
      "problems": [
        "carry على قوائم.",
        "خريطة نسخ.",
        "تصميم cache بكلفة O(1) باستخدام بنيتين."
      ]
    },
    "ds.linear.monotonic-stack": {
      "goal": "استخدام stack رتيب لإيجاد next greater/smaller بكلفة O(n).",
      "learn": "NeetCode Stack: daily temperatures، next greater element، largest rectangle in histogram، car fleet؛ invariant ترتيب المكدس.",
      "apply": "اكتب invariant المكدس قبل الكود لكل مسألة وتتبّع مثالًا من 8 عناصر.",
      "recall": "لماذا كل عنصر يُدفع ويُسحب مرة واحدة فقط؟",
      "evidence": "أربعة حلول O(n) مع trace للمكدس وتبرير التعقيد.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مسائل Stack وmonotonic stack."
      ],
      "problems": [
        "next greater.",
        "monotonic decreasing.",
        "مكدس مع ترتيب.",
        "حد صعب للنمط."
      ]
    },
    "ds.review.linear": {
      "goal": "ترسيخ ما سبق بإعادة حل غير مألوف دون النظر للملاحظات.",
      "learn": "راجع ملاحظاتك عن Weiss 2–3 وجدول الكلفة؛ اختر مسائل متعثرة من الأيام السابقة.",
      "apply": "أعد حل مسألتين تعثرت بهما من الصفر ثم حل مسألة جديدة؛ حدّث جدول Big-O للبنى الخطية.",
      "recall": "ما البنية الأنسب للإدراج في المنتصف؟ للـ LIFO؟ للوصول العشوائي؟",
      "evidence": "ثلاث مسائل بتعقيد مكتوب وجدول مقارنة بنى مكتمل.",
      "sessionScope": "تقدير محتوى الجلسة: 120 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "اختر مسائل unseen من Linked List وStack."
      ],
      "problems": [
        "مراجعة stack مع recursion.",
        "جمع الأنماط: المنتصف والعكس."
      ]
    },
    "ds.recursion": {
      "goal": "صياغة base case وتقليل حجم المسألة ومنع stack overflow.",
      "learn": "Weiss 1.3: مقدمة recursion؛ قواعد الأربع (base case, progress, assume it works, no duplicate work) وعمق الاستدعاء.",
      "apply": "اكتب factorial وfibonacci وsum digits عوديًا، ثم trace مع حالة عميقة لرؤية الـ stack.",
      "recall": "ما الذي يضمن التقدم نحو base case؟ لماذا fib الساذج أسّي؟",
      "evidence": "trace صحيح لثلاثة مدخلات واختبار مدخل عميق.",
      "sessionScope": "تقدير محتوى الجلسة: 120 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مقدمة recursion وقواعده. (القراءة الأساسية للجلسة)"
      ],
      "problems": [
        "تقسيم المسألة للنصف في كل استدعاء: base case وprogress وعمق O(log n).",
        "recursion وbase case وعمق الاستدعاء (أصعب: ارسم الصفوف الأولى)."
      ]
    },
    "ds.recursion.divide": {
      "goal": "تقسيم مسألة إلى أجزاء مستقلة وفهم كلفة المكدس.",
      "learn": "Weiss 2.4 (divide and conquer) وتطبيقات pow وbinary search العودي؛ التحويل إلى iteration بمكدس صريح.",
      "apply": "اكتب pow(x,n) بـ O(log n) عوديًا ثم تكراريًا، وقارن العمق.",
      "recall": "متى تكون المسألة divide and conquer؟ متى تفضل iteration؟",
      "evidence": "نسختان متكافئتان واختبار n سالب ومدخل كبير.",
      "sessionScope": "تقدير محتوى الجلسة: 120 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "تحليل recursion وdivide-and-conquer. (القراءة الأساسية للجلسة)"
      ],
      "problems": [
        "تقسيم n بالنصف.",
        "مدخل لدمج مرتب."
      ]
    },
    "ds.trees": {
      "goal": "تطبيق preorder/inorder/postorder وفهم الارتفاع والعمق.",
      "learn": "Weiss 4.1–4.2: preliminaries، تنفيذ الشجرة، traversals، ارتفاع الشجرة وعدد العقد، والأشجار الثنائية وأشجار التعبيرات.",
      "apply": "ابنِ شجرة ثنائية يدويًا واكتب traversals الثلاثة عوديًا وارتفاعها واختبر الشجرة الفارغة.",
      "recall": "ما علاقة الارتفاع بالتعقيد؟ ما ترتيب كل traversal؟",
      "evidence": "ترتيب traversal صحيح لثلاثة أشجار واختبار عقدة واحدة وشجرة مائلة.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مفاهيم الأشجار والـ traversals. (القراءة الأساسية للجلسة)"
      ],
      "problems": [
        "تعديل روابط.",
        "ارتفاع عودي."
      ]
    },
    "ds.trees.traversal": {
      "goal": "تنفيذ traversal بمكدس وطابور بدل recursion.",
      "learn": "DFS بمكدس صريح، BFS للمستويات بطابور، ودمج عدّ المستوى؛ Morris traversal كاطلاع فقط.",
      "apply": "نفذ inorder وpreorder تكراريًا وlevel order وتحقق من تطابقها مع النسخ العودية.",
      "recall": "متى تفضل BFS؟ ما الذي يحفظه المكدس في النسخة التكرارية؟",
      "evidence": "نسخ تكرارية تطابق العودية على 5 أشجار منها شجرة مائلة عميقة.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مرجع traversals والتنفيذ. (القراءة الأساسية للجلسة)"
      ],
      "problems": [
        "مكدس صريح.",
        "طابور بالمستويات.",
        "BFS بآخر عقدة."
      ]
    },
    "ds.trees.bst": {
      "goal": "تنفيذ بحث وإدراج وfindMin/findMax مع invariant الترتيب.",
      "learn": "Weiss 4.3.1–4.3.4 (contains وfindMin/Max وinsert وremove) و4.3.6 (تحليل الحالة المتوسطة): خاصية BST والعمليات الأساسية، ولماذا يعطي الإدراج العشوائي عمقًا متوسطًا O(log n).",
      "apply": "نفذ BST يدعم insert وcontains وremove (ورقة، ابن واحد، ابنان عبر inorder successor) وفحص invariant؛ اختبر إدخال مرتب وعشوائي وقارن الارتفاع.",
      "recall": "لماذا يسوء BST عند إدخال مرتب؟",
      "evidence": "اختبارات تكرار/فارغ/مرتب مع قياس الارتفاع.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "خصائص BST والعمليات الأساسية والعمق المتوسط. (القراءة الأساسية للجلسة)"
      ],
      "problems": [
        "بحث BST بخاصية الترتيب.",
        "إدراج.",
        "الحالات الثلاث للحذف.",
        "invariant بحدود."
      ]
    },
    "ds.trees.bst-delete": {
      "goal": "حذف عقدة بحالاتها الثلاث دون كسر الترتيب.",
      "learn": "Weiss 4.3.4 وWeiss 4.3.6: حذف عقدة بلا ابن/بابن/بابنين، successor، lazy deletion، ومتوسط العمق.",
      "apply": "ارسم الحالات الثلاث على ورق ثم نفذ remove؛ اختبر حذف الجذر والورقة وعقدة بابنين.",
      "recall": "لماذا نستبدل بالـ successor؟ ما كلفة lazy deletion؟",
      "evidence": "اختبارات حذف الجذر/الورقة/عقدة بابنين مع invariant سليم بعد كل حذف.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "حذف العقدة وتحليل متوسط العمق. (القراءة الأساسية للجلسة)"
      ],
      "problems": [
        "inorder مرتب.",
        "إعادة هيكلة عودية مع الحفاظ على invariant."
      ]
    },
    "ds.trees.avl": {
      "goal": "الحفاظ على التوازن بدورانات single وdouble.",
      "learn": "Weiss 4.4: AVL property، الحالات الأربع للدوران، تحديث الارتفاع، وتحليل O(log n).",
      "apply": "ارسم الدورانات الأربع على أمثلة، ثم نفذ insert مع rebalance وتحقق من فرق الارتفاع ≤ 1.",
      "recall": "ما الحالات الأربع؟ كيف تحدد النوع من توازن العقدتين؟",
      "evidence": "إدخال تسلسل مرتب من 1000 عنصر مع ارتفاع ≈ log n وinvariant سليم.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "شجرة AVL والدوران. (القراءة الأساسية للجلسة)"
      ],
      "problems": [
        "إعادة بناء متوازن.",
        "ارتفاع متوازن."
      ]
    },
    "ds.trees.setmap": {
      "goal": "اختيار std::set/std::map وفهم ما خلفها.",
      "learn": "Weiss 4.7–4.8: set وmap في المكتبة (red-black عمليًا)، lower_bound، ومقدمة B-tree للقواعد والأقراص.",
      "apply": "استخدم std::map لفهرس معرفات وlower_bound لاستعلام نطاق؛ قارن مع unordered_map.",
      "recall": "متى تختار map بدل unordered_map؟ ما مبرر B-tree للتخزين؟",
      "evidence": "برنامج يجيب استعلامات نطاق بـ lower_bound مع تحليل كلفة.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "set وmap وB-tree. (القراءة الأساسية للجلسة)",
        "ضمانات الكلفة والـ iterators."
      ],
      "problems": [
        "ordered map لفحص تداخل.",
        "ordered set لنافذة."
      ]
    },
    "ds.trees.practice": {
      "goal": "حل مسائل الأشجار بصياغة ما يعيده كل استدعاء.",
      "learn": "NeetCode Trees: DFS يعيد معلومة (height/bool)، same tree وsubtree وdiameter وLCA في BST.",
      "apply": "قبل الكود اكتب: ماذا يعيد الاستدعاء؟ وكيف نجمع نتيجة الأبناء؟ نفذ أربع مسائل.",
      "recall": "متى تحتاج تمرير حالة للأسفل ومتى تعيدها للأعلى؟",
      "evidence": "أربعة حلول مستقلة مع تعريف قيمة الإرجاع لكل منها.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مسائل Trees الأساسية."
      ],
      "problems": [
        "مقارنة متوازية.",
        "DFS داخل DFS.",
        "قيمة عالمية وإرجاع محلي.",
        "خاصية BST."
      ]
    },
    "ds.trees.practice2": {
      "goal": "حل مسائل متوسطة تتطلب مسارًا أو بناء شجرة.",
      "learn": "NeetCode Trees: تمرير حالة للأسفل (count good nodes)، وبناء شجرة من preorder+inorder، وmax path sum (أفضل قيمة عالمية مقابل ما يُرجَع من الفرع).",
      "apply": "نفذ ثلاث مسائل وفسّر لماذا ينجح التقسيم باستخدام inorder map.",
      "recall": "كيف يحدد preorder الجذر وinorder حجم اليسار؟",
      "evidence": "ثلاثة حلول مع تعقيد مكتوب وحالات شجرة فارغة/مائلة.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مسائل Trees المتوسطة."
      ],
      "problems": [
        "حالة تُمرر للأسفل.",
        "تقسيم بالفهرس.",
        "مسار عالمي."
      ]
    },
    "ds.trees.tries": {
      "goal": "تنفيذ trie واستخدامه لمسائل البادئات.",
      "learn": "Trie node بمصفوفة أو map، insert/search/startsWith، وكلفة الذاكرة؛ NeetCode Tries.",
      "apply": "نفذ Trie بدون تسريب، ثم حل مسألة wildcard؛ قارن مع unordered_set للبادئات.",
      "recall": "متى يتفوق trie على hash set؟ ما كلفة ذاكرته؟",
      "evidence": "Trie يجتاز اختبارات prefix/كلمة فارغة/حروف مكررة.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مسائل Tries."
      ],
      "problems": [
        "تنفيذ أساسي.",
        "wildcard مع DFS."
      ]
    },
    "ds.review.trees": {
      "goal": "تثبيت BST/AVL/traversals عبر إعادة حل غير مألوف.",
      "learn": "راجع ملاحظاتك عن Weiss 4 وأخطاء الأيام السابقة؛ لخّص invariants لـ BST وAVL.",
      "apply": "أعد حل مسألتين متعثرتين من الصفر وارسم دوران AVL لتسلسل جديد بلا مساعدة.",
      "recall": "ما invariants BST وAVL وTrie؟ متى تختار كل واحدة؟",
      "evidence": "مسألتان معادتان وثالثة جديدة وورقة invariants مكتوبة.",
      "sessionScope": "تقدير محتوى الجلسة: 120 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "اختر مسائل unseen من Trees."
      ],
      "problems": [
        "تعميم LCA.",
        "ترميز الشجرة."
      ]
    },
    "ds.hashheap": {
      "goal": "فهم كيف تُبنى hash table وما الذي يسبب التصادم.",
      "learn": "Weiss 5.1–5.4: hash function، collision، separate chaining، load factor، والعنونة المفتوحة (linear وquadratic وdouble hashing)؛ ثم rehashing (Weiss 5.5، ولماذا النمو amortized O(1)) وكيف يعرض std::unordered_map الـ buckets وload_factor وreserve (Weiss 5.6 وcppreference).",
      "apply": "نفذ hash table بسلاسل واختبر توزيع المفاتيح على أطوال buckets مختلفة.",
      "recall": "متى لا يحافظ hash map على ترتيب؟ كيف يؤثر load factor؟",
      "evidence": "اختبارات تصادم وحذف وبحث عن غير موجود مع إحصاء أطوال السلاسل.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "دوال hash والسلاسل. (القراءة الأساسية للجلسة)"
      ],
      "problems": [
        "تنفيذ separate chaining.",
        "خريطتان متقابلتان."
      ]
    },
    "ds.hash.probing": {
      "goal": "مقارنة استراتيجيات التصادم وclustering.",
      "learn": "Weiss 5.4: linear probing، quadratic probing، double hashing، lazy deletion وclustering.",
      "apply": "نفذ probing خطيًا وتربيعيًا وقارن متوسط عدد المحاولات عند load 0.5 و0.9.",
      "recall": "لماذا يسبب linear probing primary clustering؟ لماذا الحذف lazy؟",
      "evidence": "جدول قياس لعدد المحاولات حسب load factor لنسختين.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "Open addressing وتحليله. (القراءة الأساسية للجلسة)"
      ],
      "problems": [
        "عدّ بخريطة.",
        "خريطتان متقابلتان."
      ]
    },
    "ds.hash.rehash": {
      "goal": "إدارة نمو الجدول وفهم سلوك unordered_map عمليًا.",
      "learn": "Weiss 5.5–5.8: rehashing، hash tables في المكتبة، universal/cuckoo hashing مفاهيميًا؛ custom hash لـ unordered_map.",
      "apply": "أضف rehash عند load > 0.7، واكتب hash مخصص لـ pair<int,int> واختبر الأداء مع مفاتيح عدائية.",
      "recall": "لماذا يكلف rehash O(n) لكنه مطفأ؟ ما خطر anti-hash؟",
      "evidence": "قياس قبل/بعد rehash وhash مخصص يعمل بلا تصادم جماعي.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "Rehashing والتطبيقات. (القراءة الأساسية للجلسة)",
        "خصائص buckets وload factor في المكتبة."
      ],
      "problems": [
        "خريطة مع vector.",
        "عدّ بخريطة."
      ]
    },
    "ds.hash.practice": {
      "goal": "استخدام hash مع prefix وfrequency لحل مسائل متوسطة.",
      "learn": "NeetCode Arrays & Hashing المتوسطة: product except self، longest consecutive، prefix + hash.",
      "apply": "حل ثلاث مسائل بمحاولة مستقلة ثم سجّل البديل الأبطأ وسبب اختيار hash.",
      "recall": "كيف تتحول مسألة المجموع الجزئي إلى lookup في hash؟",
      "evidence": "ثلاثة حلول O(n) مع اختبارات سالب/صفر/تكرار.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مسائل Arrays & Hashing المتوسطة."
      ],
      "problems": [
        "hash set مع بداية السلسلة.",
        "prefix وsuffix.",
        "prefix sum وخريطة."
      ]
    },
    "ds.heap": {
      "goal": "تنفيذ heap وفهم invariant الترتيب.",
      "learn": "Weiss 6.1–6.3: priority queue ADT، binary heap بمصفوفة، insert (percolate up) وdeleteMin (percolate down)، وbuildHeap بزمن O(n) (6.3.4)؛ وstd::priority_queue هو max-heap افتراضيًا.",
      "apply": "نفذ min-heap واختبر الفارغ والعنصر الواحد والتكرار، وتحقق من heap-order بعد كل عملية.",
      "recall": "ما invariant heap؟ لماذا الفهرسة 2i+1/2i+2؟",
      "evidence": "heap يجتاز اختبار 1000 عملية عشوائية مقارنًا بـ std::priority_queue.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "ADT وbinary heap. (القراءة الأساسية للجلسة)"
      ],
      "problems": [
        "heap بحجم k.",
        "max heap مباشر."
      ]
    },
    "ds.heap.build": {
      "goal": "بناء heap بـ O(n) وفهم heapsort وتطبيقات المكتبة.",
      "learn": "Weiss 6.3.4–6.5 وheapsort في 7.5: buildHeap، تطبيقات مثل selection، d-heaps، comparator في std::priority_queue.",
      "apply": "نفذ buildHeap وقارنه بـ n insertions؛ اكتب priority_queue بـ comparator لأزواج.",
      "recall": "لماذا buildHeap هو O(n) وليس n log n؟",
      "evidence": "قياس يوضح فرق buildHeap وinsertions واختبار comparator صحيح.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "buildHeap والتطبيقات. (القراءة الأساسية للجلسة)"
      ],
      "problems": [
        "heap أو selection.",
        "heap مع تكرار."
      ]
    },
    "ds.heap.practice": {
      "goal": "اختيار min/max heap وحجمه لمسائل top-k.",
      "learn": "NeetCode Heap: top-k، closest points، task scheduling؛ متى heap بحجم k يفضل على الفرز.",
      "apply": "حل ثلاث مسائل وقارن حل heap بالفرز زمنًا وذاكرة.",
      "recall": "متى heap بحجم k أفضل من الفرز الكامل؟",
      "evidence": "ثلاثة حلول مع مقارنة التعقيد مع الفرز.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مسائل Heap / Priority Queue."
      ],
      "problems": [
        "heap بحجم k.",
        "تكرار مع heap أو bucket.",
        "max heap وتبريد."
      ]
    },
    "ds.heap.twoheaps": {
      "goal": "استخدام heap مزدوج لحالة متحركة مثل الوسيط.",
      "learn": "two heaps للـ median، مشكلة k-way merge، وتصميم بنية بتحديثات مستمرة.",
      "apply": "نفذ MedianFinder بـ heap مزدوجة واختبر التبادل بين الكومتين عند كل إدراج.",
      "recall": "ما invariant التوازن بين الكومتين؟",
      "evidence": "MedianFinder صحيح لتسلسل زوجي وفردي ومكرر.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مسائل Heap المتقدمة."
      ],
      "problems": [
        "k-way merge.",
        "كومتان.",
        "دمج مع heap."
      ]
    },
    "ds.review.hash-heap": {
      "goal": "مقارنة hash وheap وmap بحسب نمط الاستعلام.",
      "learn": "راجع ملاحظاتك عن Weiss 5–6 وجدول الكلفة.",
      "apply": "أعد حل مسألتين متعثرتين، ثم اكتب جدول: أي بنية لأي استعلام (lookup، min، range، ترتيب).",
      "recall": "ما الاستعلامات التي لا يدعمها hash؟ ولا يدعمها heap؟",
      "evidence": "جدول اختيار بنية مكتمل ومسألة جديدة بحل مبرر.",
      "sessionScope": "تقدير محتوى الجلسة: 120 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "اختر مسائل unseen من Hash وHeap."
      ],
      "problems": [
        "heap مع قيد التجاور.",
        "heap لتوليد المتسلسلة."
      ]
    },
    "ds.sorting": {
      "goal": "فهم الفرز البسيط وحدّه الأدنى n log n.",
      "learn": "Weiss 7.1–7.3 و7.8: insertion sort، inversions، lower bound للفرز بالمقارنة.",
      "apply": "نفذ insertion sort وعدّ inversions وقارن الزمن مع sort المكتبة لمدخل شبه مرتب.",
      "recall": "لماذا insertion sort ممتاز لمدخل شبه مرتب؟ لماذا n log n حد أدنى؟",
      "evidence": "قياسات لثلاثة أنواع مدخل مع شرح العلاقة بين inversions والكلفة.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "الفرز البسيط والحد الأدنى. (القراءة الأساسية للجلسة)"
      ],
      "problems": [
        "حل ببديل غير المكتبة.",
        "insertion على قائمة."
      ]
    },
    "ds.sorting.shell": {
      "goal": "فهم تحسين الفجوات وما هو stable sort.",
      "learn": "Weiss 7.4: Shellsort وتأثير تسلسل الفجوات؛ stable مقابل unstable ومتى يهم.",
      "apply": "نفذ Shellsort بتسلسلين من الفجوات وقارن الأداء؛ اختبر الاستقرار على سجلات بمفتاحين.",
      "recall": "ما معنى stable؟ لماذا قد يهم؟",
      "evidence": "جدول زمن لتسلسلين واختبار استقرار على سجلات.",
      "sessionScope": "تقدير محتوى الجلسة: 120 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "Shellsort وتحليله. (القراءة الأساسية للجلسة)"
      ],
      "problems": [
        "مقارنة مع المرتب.",
        "فرز بمفتاح مخصص."
      ]
    },
    "ds.sorting.merge": {
      "goal": "تنفيذ merge sort ودمج مرتب بذاكرة مساعدة.",
      "learn": "Weiss 7.6: divide and conquer، دمج مصفوفتين مرتبتين، تحليل O(n log n) وذاكرة O(n).",
      "apply": "نفذ mergesort على vector وعلى linked list وقارن الذاكرة وسهولة الدمج.",
      "recall": "ما كلفة الذاكرة؟ لماذا merge sort مناسب للقوائم؟",
      "evidence": "نسختان صحيحتان مع اختبارات التكرار والفارغ.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "Mergesort وتحليله. (القراءة الأساسية للجلسة)"
      ],
      "problems": [
        "merge sort على قائمة.",
        "فرز ثم دمج."
      ]
    },
    "ds.sorting.quick": {
      "goal": "تنفيذ quicksort وتجنب أسوأ حالة.",
      "learn": "Weiss 7.7: pivot (median-of-three)، partitioning، cutoff للـ insertion، وتحليل متوسط وأسوأ حالة.",
      "apply": "نفذ quicksort مع median-of-three وجرب مدخلًا مرتبًا ومتساويًا؛ تعامل مع duplicates بـ 3-way.",
      "recall": "كيف تتفادى O(n²)؟ لماذا duplicates مشكلة؟",
      "evidence": "اختبارات مرتب/عكسي/متساوٍ مع قياس الزمن.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "Quicksort والـ partitioning. (القراءة الأساسية للجلسة)"
      ],
      "problems": [
        "3-way partition.",
        "مقارن مخصص."
      ]
    },
    "ds.sorting.quickselect": {
      "goal": "إيجاد k-th بدون فرز كامل.",
      "learn": "Weiss 7.7.1–7.7.2 (اختيار pivot والـ partitioning) ثم 7.7.6: quickselect بمتوسط O(n)؛ مقارنة مع heap وnth_element.",
      "apply": "نفذ quickselect وقارنه بـ heap وبـ std::nth_element على 10^6 عنصر.",
      "recall": "ما كلفة quickselect المتوقعة وأسوأ حالتها؟",
      "evidence": "قياس لثلاث طرق مع شرح اختيار الأنسب.",
      "sessionScope": "تقدير محتوى الجلسة: 120 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "اختيار pivot والـ partitioning في Quicksort (7.7.1–7.7.2) ثم quickselect (7.7.6)؛ تصفّح 7.7.3–7.7.5. (القراءة الأساسية للجلسة)"
      ],
      "problems": [
        "Quickselect أو min-heap لاختيار العنصر k.",
        "فرز أو counting."
      ],
      "optionalProblems": [
        "selection على نصوص رقمية."
      ]
    },
    "ds.sorting.radix": {
      "goal": "اختيار فرز خطي عندما يسمح مجال المفاتيح.",
      "learn": "Weiss 7.11: bucket/radix sort؛ counting sort وشروطه ومتى يتفوق.",
      "apply": "نفذ counting sort لمجال صغير وradix لأعداد؛ حدد متى يخسر أمام quicksort.",
      "recall": "ما الشرط لتجاوز حد n log n؟",
      "evidence": "تنفيذ صحيح مع جدول متى يصلح ومتى لا يصلح.",
      "sessionScope": "تقدير محتوى الجلسة: 120 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "الفرز الخطي. (القراءة الأساسية للجلسة)"
      ],
      "problems": [
        "bucket/radix.",
        "مؤشران بدل فرز."
      ]
    },
    "ds.practice.two-pointers": {
      "goal": "التعرف على متى يستبدل مؤشران حلقة متداخلة.",
      "learn": "NeetCode Two Pointers: مصفوفة مرتبة، تقليص من الطرفين، invariant تحريك الطرف.",
      "apply": "حل مسائل بمحاولة مستقلة؛ لكل حل اكتب شرط تحريك كل مؤشر وسبب عدم فوات الحل.",
      "recall": "ما الذي يضمن عدم تفويت الحل عند تحريك المؤشر؟",
      "evidence": "أربعة حلول مع إثبات موجز لسبب صحة التحريك.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مسائل Two Pointers."
      ],
      "problems": [
        "تقليص مجال.",
        "مؤشران من الطرفين.",
        "قرار تحريك الحد.",
        "فرز ثم two-pointers."
      ]
    },
    "ds.practice.sliding-window": {
      "goal": "تحويل البحث عن نطاق متصل إلى نافذة O(n).",
      "learn": "NeetCode Sliding Window: نافذة ثابتة ومتغيرة، invariant النافذة، حالة بـ map أو عدّاد.",
      "apply": "حدد invariant النافذة قبل الكود لكل مسألة ثم نفذ واختبر النافذة الفارغة والتكرار.",
      "recall": "متى توسّع النافذة ومتى تضيّقها؟ ما الحالة المحفوظة؟",
      "evidence": "أربعة حلول O(n) مع invariant مكتوب.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مسائل Sliding Window."
      ],
      "problems": [
        "نافذة بسيطة.",
        "نافذة متغيرة.",
        "حالة بعدّاد.",
        "نافذة ثابتة."
      ]
    },
    "ds.practice.binary-search": {
      "goal": "صياغة predicate رتيب وتجنب off-by-one.",
      "learn": "NeetCode Binary Search: على مصفوفة مرتبة/مدورة، وعلى مجال الإجابة؛ اكتب المجال المرشح بعد كل خطوة.",
      "apply": "اكتب نسخة lower_bound ثم طبقها على rotated array وعلى مسألة إجابة؛ اختبر مدخلًا واحدًا وغير موجود.",
      "recall": "ما المجال المرشح بعد كل خطوة؟ لماذا mid بهذه الصيغة؟",
      "evidence": "أربعة حلول مع invariant واختبارات الحدود.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مسائل Binary Search."
      ],
      "problems": [
        "الأساس.",
        "موضع الإدراج بدلالة lower_bound.",
        "تحديد النصف المرتب.",
        "binary search على الإجابة."
      ]
    },
    "ds.disjoint": {
      "goal": "تمثيل مجموعات منفصلة وتنفيذ union وfind.",
      "learn": "Weiss 8.1–8.5: equivalence relations، الـ forest representation، smart unions (8.4)، وpath compression (8.5).",
      "apply": "نفذ DSU بـ union by size؛ احسب المكونات بعد كل اتصال واختبر union مكررًا.",
      "recall": "ما فائدة union by size؟ ما كلفة find بدونه؟",
      "evidence": "DSU يجتاز اختبارات union مكرر ومكون واحد وجميع الأفراد منفصلون.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "علاقات التكافؤ وتمثيل الغابة. (القراءة الأساسية للجلسة)"
      ],
      "problems": [
        "مكونات متصلة.",
        "اتصال بـ DSU."
      ]
    },
    "ds.disjoint.compression": {
      "goal": "فهم لماذا يصبح find شبه ثابت.",
      "learn": "Weiss 8.4–8.6: path compression، union by rank، Ackermann/α(n) مفاهيميًا.",
      "apply": "أضف path compression وقارن متوسط طول المسار قبل وبعد.",
      "recall": "ما الذي يجعل find قريبًا من amortized constant؟",
      "evidence": "قياس طول المسار قبل/بعد مع اختبار صحة.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "ضغط المسار وتحليل الكلفة. (القراءة الأساسية للجلسة)"
      ],
      "problems": [
        "DSU على grid.",
        "دمج مجموعات."
      ]
    },
    "ds.disjoint.practice": {
      "goal": "التعرف على مسائل DSU مقابل DFS.",
      "learn": "مسائل مكونات ديناميكية، equivalence، وgrouping؛ متى DSU أنسب من DFS؟",
      "apply": "حل ثلاث مسائل؛ لكل واحدة اكتب هل DFS كافٍ أم تحتاج DSU ولماذا.",
      "recall": "متى DSU أفضل من DFS؟ متى لا يصلح؟",
      "evidence": "ثلاثة حلول مع مقارنة DSU/DFS مكتوبة.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مسائل DSU/Graphs."
      ],
      "problems": [
        "كشف الدورة: union يرجع false إذا كانا متصلين أصلًا.",
        "تقسيم إلى مجموعات.",
        "ربط صفوف وأعمدة."
      ]
    },
    "ds.graphs": {
      "goal": "تمثيل graph واختيار البنية المناسبة.",
      "learn": "مصطلحات graph (directed/weighted/connected)، adjacency list مقابل matrix وكلفتهما؛ MIT 6.006 وCPH 11 للتفاصيل لأن Weiss 9 خارج النطاق.",
      "apply": "ابنِ graph من قائمة حواف واحسب الدرجات؛ قارن الذاكرة للتمثيلين لرسم كثيف ومتناثر.",
      "recall": "ما فرق adjacency list عن matrix؟ متى تختار كلًا منهما؟",
      "evidence": "تحويل صحيح لمدخلين مع جدول كلفة الذاكرة.",
      "sessionScope": "تقدير محتوى الجلسة: 120 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "محاضرة تمثيل الرسوم وتمهيد BFS.",
        "أساسيات الرسوم والتمثيل. (القراءة الأساسية للجلسة)"
      ],
      "problems": [
        "درجات داخلة وخارجة.",
        "اجتياز بسيط."
      ]
    },
    "ds.graphs.traversal": {
      "goal": "اختيار BFS أو DFS والتعامل مع visited والدورات.",
      "learn": "BFS بطابور وDFS بمكدس/recursion، visited، والمكونات؛ MIT 6.006 لمحاضرة graph search.",
      "apply": "نفذ فحص وصول في grid/خريطة واختبر دورة ومكوّنًا منفصلًا.",
      "recall": "متى يعطي BFS أقصر مسار؟ لماذا نضع visited عند الدخول للطابور؟",
      "evidence": "trace BFS/DFS صحيح مع حالات disconnected/cycle.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "محاضرة graph search."
      ],
      "problems": [
        "تحويل grid إلى graph.",
        "اجتياز grid.",
        "مساحة المكوّن."
      ]
    },
    "ds.review.stage": {
      "goal": "التحقق من معايير gate قبل بدء الخوارزميات.",
      "learn": "راجع ملاحظاتك وجداول الكلفة وinvariants من كل الفصول (Weiss 2–8).",
      "apply": "نفذ بنية واحدة (heap/BST/DSU) باختبارات حدودية واكتشف invariant مكسورًا عمدًا؛ حل مسألتين مقارنتين بين بنيتين.",
      "recall": "اشرح بنية دون النظر: invariant، تعقيد، متى تختارها؟",
      "evidence": "ملاحظات gate مكتوبة وتنفيذ باختبارات حدودية وتبرير مقارنتين.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مسائل مقارنة بين البنى."
      ],
      "problems": [
        "مراجعة البنى الخطية.",
        "مسألة مقارنة بنى جديدة."
      ]
    },
    "alg.complexity": {
      "goal": "اختيار خوارزمية مناسبة من حجم المدخل قبل الكتابة.",
      "learn": "CPH 2: time complexity، أنواع النمو، تقدير ما يلائم n=10^5 وn=10^6 وn=20، worst case والذاكرة.",
      "apply": "لعشر قيود مختلفة اكتب أكبر تعقيد مقبول، ثم قدّر زمن brute force لمسألة معروفة واكسر التقدير بقياس.",
      "recall": "ما أكبر n لـ O(n²) ولـ O(2^n) في ثانية تقريبًا؟",
      "evidence": "جدول قيود إلى تعقيد مكتوب وقياس يؤيد تقدير brute force.",
      "sessionScope": "تقدير محتوى الجلسة: 120 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "التعقيد وقواعد التقدير. (القراءة الأساسية للجلسة)"
      ],
      "problems": [
        "حلول بتعقيدات مختلفة.",
        "من O(n log n) إلى O(n)."
      ]
    },
    "alg.sorting": {
      "goal": "استخدام الفرز لتبسيط المسألة قبل الحل الرئيسي.",
      "learn": "CPH 3.1–3.3: نظرية الفرز، الفرز في C++ مع comparators مخصصة، والبحث الثنائي على مصفوفة مرتبة؛ فكرة sweep line (حوّل الفترات إلى أحداث +1/-1 ثم رتبها بالزمن وامسحها) تتدرب عليها عبر Car Pooling.",
      "apply": "حل مسائل تصبح أسهل بعد الفرز، واكتب لكل منها ما الذي يضمنه الفرز وكلفته.",
      "recall": "ما الخاصية التي يوفرها الفرز هنا؟",
      "evidence": "ثلاثة حلول مع تبرير الفرز وتعقيده.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "الفرز وتطبيقاته. (القراءة الأساسية للجلسة)"
      ],
      "problems": [
        "فرز بالقيمة لكل صندوق.",
        "أحداث مرتبة.",
        "فرز بفارق الكلفة.",
        "فرز بالتكرار."
      ]
    },
    "alg.ds-stl": {
      "goal": "استخدام الحاويات القياسية بسرعة وصحة.",
      "learn": "CPH 4: dynamic arrays، sets، maps، iterators، priority queue، bitset، وpolicy-based كاطلاع.",
      "apply": "اكتب قالب ملف حل سريع واستخدم multiset وmap::lower_bound لمسألة نافذة متحركة.",
      "recall": "متى multiset؟ ما كلفة erase بقيمة مقابل iterator؟",
      "evidence": "قالب مجرب وحلان باستخدام multiset/map.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "البنى القياسية. (القراءة الأساسية للجلسة)"
      ],
      "problems": [
        "multiset أو deque.",
        "ترتيب مركب."
      ]
    },
    "alg.search": {
      "goal": "تعداد الحلول بشكل منهجي وتقدير فضاء البحث.",
      "learn": "CPH 5: complete search، توليد subsets بـ recursion وbitmask، permutations، وأمثلة pruning.",
      "apply": "ولّد subsets بالطريقتين وpermutations بـ next_permutation وبـ recursion وقارن كلفة كل منها.",
      "recall": "كم عدد subsets وpermutations؟ ما حد n العملي؟",
      "evidence": "ثلاث طرق تعداد صحيحة مع حد n مبرر.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "البحث الشامل. (القراءة الأساسية للجلسة)"
      ],
      "problems": [
        "تعداد بكل الطرق.",
        "اختيار k."
      ]
    },
    "alg.backtrack": {
      "goal": "كتابة backtracking بقالب choose-explore-unchoose.",
      "learn": "NeetCode Backtracking: بناء حل جزئي، حالة الإنهاء، تجنب التكرار بفرز وتخطي.",
      "apply": "اكتب القالب العام ثم حل ثلاث مسائل وارسم شجرة الاستدعاء لأحدها.",
      "recall": "ما الحالة المحفوظة؟ كيف تتجنب النتائج المكررة؟",
      "evidence": "ثلاثة حلول وشجرة استدعاء مرسومة لحل واحد.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مسائل Backtracking."
      ],
      "problems": [
        "تخطي المكرر.",
        "إعادة استخدام العنصر.",
        "فرز وتخطي."
      ]
    },
    "alg.backtrack.permutations": {
      "goal": "تعداد ترتيبات مع used وقيود.",
      "learn": "permutations بمصفوفة used، word search على grid، وN-Queens مع تقليم القيود.",
      "apply": "نفذ N-Queens بتقليم بالأعمدة والأقطار وقِس العقد المزارة بدونه وبه.",
      "recall": "كيف يقلل التقليم الفضاء؟ ما شرط الإنهاء؟",
      "evidence": "حلول صحيحة مع عدّاد عقد يظهر أثر التقليم.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "توليد permutations ثم Backtracking مع مثال N-Queens وتقليم البحث. (القراءة الأساسية للجلسة)",
        "مسائل Backtracking المتوسطة."
      ],
      "problems": [
        "permutations بمصفوفة used.",
        "backtracking على grid ثنائية الأبعاد (2D).",
        "تقليم القيود."
      ]
    },
    "alg.backtrack.partition": {
      "goal": "اختيار نقاط قطع وتوليد سلاسل من قيود.",
      "learn": "palindrome partitioning، letter combinations، restore IP؛ حدّد المتغير الذي يتقدم في كل مستوى.",
      "apply": "حل ثلاث مسائل وسجل التعقيد الأسي المتوقع لكل منها وأين يمكن التقليم.",
      "recall": "ما الذي يختلف في كل مستوى من الشجرة؟",
      "evidence": "ثلاثة حلول مع التعقيد الأسي وموضع التقليم.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "تقليم البحث: أعد قراءته وحدّد أي قيود للتجزئة تسمح بقطع مبكر. (القراءة الأساسية للجلسة)",
        "مسائل Backtracking للتجزئة."
      ],
      "problems": [
        "مستوى لكل رقم.",
        "قطع وتحقق.",
        "قيود على القطع."
      ]
    },
    "alg.greedy": {
      "goal": "تمييز greedy صحيح ببرهان تبادل أو counterexample.",
      "learn": "CPH 6.1–6.3: coin problem، scheduling، tasks and deadlines، exchange argument.",
      "apply": "لكل مسألة: اكتب قاعدة اختيار ثم برهنها أو اكسرها بمثال مضاد قبل الكود.",
      "recall": "ما الخاصية التي تبرر القرار المحلي؟",
      "evidence": "برهان موجز أو counterexample قبل كل تنفيذ.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "الجشع والـ scheduling. (القراءة الأساسية للجلسة)"
      ],
      "problems": [
        "مطابقة جشعة.",
        "invariant كادين (Kadane) الجشع للمصفوفة الفرعية.",
        "جمع المكاسب."
      ],
      "optionalProblems": [
        "اختيار محلي لتبادل الفكة."
      ]
    },
    "alg.greedy.intervals": {
      "goal": "حل مسائل الفترات بفرز وقاعدة اختيار.",
      "learn": "CPH 6.2: interval scheduling؛ NeetCode Intervals: insert، merge، non-overlapping، arrows.",
      "apply": "اختر معيار الفرز (النهاية أم البداية) وبرهن لماذا يعمل، ثم نفذ.",
      "recall": "لماذا الفرز بنهاية الفترة في interval scheduling؟",
      "evidence": "ثلاثة حلول مع برهان معيار الفرز.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "الفترات والجدولة. (القراءة الأساسية للجلسة)",
        "مسائل Intervals."
      ],
      "problems": [
        "ثلاث مراحل.",
        "فرز بالنهاية.",
        "تقاطع فترات."
      ]
    },
    "alg.greedy.neetcode": {
      "goal": "تطبيق الجشع على القفز والمحطات والتقسيم.",
      "learn": "NeetCode Greedy: jump game بجزأيه، gas station، partition labels؛ أما hand of straights وvalid parenthesis string فإضافتان اختياريتان.",
      "apply": "حل أربع مسائل وكتابة سبب صحة كل قاعدة اختيار.",
      "recall": "كيف تكشف أن الحل الجشع خاطئ؟",
      "evidence": "أربعة حلول مع تعليل الصحة.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مسائل Greedy."
      ],
      "problems": [
        "أبعد وصول.",
        "نافذة مستويات.",
        "مجموع تراكمي.",
        "آخر ظهور."
      ],
      "optionalProblems": [
        "تجميع جشع بخريطة عدّادات مرتبة.",
        "تتبع نطاق الأقواس المفتوحة."
      ]
    },
    "alg.review.1": {
      "goal": "ترسيخ الفرق بين التعداد والجشع عبر حل غير مألوف.",
      "learn": "راجع ملاحظات CPH 5–6 وأخطائك في الأيام السابقة.",
      "apply": "أعد حل مسألتين متعثرتين من الصفر ثم حل مسألة جديدة؛ قرر لكل مسألة: greedy أم backtracking ولماذا.",
      "recall": "كيف أعرف أن الحل الجشع يكفي؟",
      "evidence": "ثلاث مسائل مع قرار نمط مكتوب لكل منها.",
      "sessionScope": "تقدير محتوى الجلسة: 120 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "اختر مسائل unseen."
      ],
      "problems": [
        "مرور من الاتجاهين.",
        "تخطي المكرر."
      ]
    },
    "alg.dp": {
      "goal": "تعريف state وانتقال وbase case قبل كتابة الكود.",
      "learn": "CPH 7.1: coin problem بـ DP، memoization مقابل tabulation؛ MIT 6.006 لمراجعة recurrence.",
      "apply": "حل مسائل 1-D بكتابة state وانتقال، ثم حول recursion إلى tabulation.",
      "recall": "ما معنى state؟ ما ترتيب ملء الجدول؟",
      "evidence": "انتقال مبرر واختبارات أصغر/أكبر حالة مع تحليل التعقيد.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "بناء حالات وانتقالات DP. (القراءة الأساسية للجلسة)",
        "اختر محاضرة DP المرتبطة بالفجوة."
      ],
      "problems": [
        "recurrence فيبوناتشي.",
        "state بسيط.",
        "قرار أخذ/تخطي."
      ]
    },
    "alg.dp.coins": {
      "goal": "حل مسائل min/count بـ unbounded knapsack.",
      "learn": "CPH 7.1: min coins وعدد الطرق؛ الفرق بين الترتيب والتركيب في ترتيب الحلقات.",
      "apply": "نفذ coin change بالحالتين (الأقل والعدد) ولاحظ أثر ترتيب الحلقتين.",
      "recall": "لماذا ترتيب الحلقتين يغير combinations مقابل permutations؟",
      "evidence": "حلان صحيحان مع جدول dp لمثال صغير.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مسائل العملات. (القراءة الأساسية للجلسة)"
      ],
      "problems": [
        "أقل عدد.",
        "نفس القالب.",
        "ترتيب مهم."
      ]
    },
    "alg.dp.lis": {
      "goal": "صياغة state بالفهرس وحل LIS بـ O(n²) وO(n log n).",
      "learn": "CPH 7.2: علاقة LIS بكلفة O(n²) (الكتاب يلمّح فقط إلى O(n log n))؛ تعلّم مصفوفة tails مع lower_bound من شرح LeetCode؛ وCPH 7.3 مسارات الـ grid كتمهيد لجلسة Grid DP.",
      "apply": "نفذ LIS بالطريقتين وقارن على اختبارات عشوائية؛ ثم اكتب بيدك علاقة مسار الـ grid من CPH 7.3 على grid بحجم 4×4.",
      "recall": "لماذا تعمل طريقة tails للـ O(n log n)؟",
      "evidence": "نسختا LIS متطابقتان على اختبارات عشوائية.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "LIS ومسارات الـ grid. (القراءة الأساسية للجلسة)",
        "LIS: طريقة مصفوفة tails."
      ],
      "problems": [
        "الطريقتان.",
        "state مزدوج.",
        "عدّ مع الطول."
      ]
    },
    "alg.dp.knapsack": {
      "goal": "حل 0/1 knapsack وتخفيض الذاكرة لبعد واحد.",
      "learn": "CPH 7.4: المجاميع الممكنة (subset sum) وعلاقة knapsack؛ اشتق نسخة البعد الواحد بنفسك ولماذا تعمل حلقتها الداخلية عكسيًا حتى لا يُستخدم عنصر مرتين (اختصار bitset نصيحة اختيارية في C++).",
      "apply": "نفذ 0/1 knapsack ببعدين ثم بمصفوفة واحدة، واختبر التطابق.",
      "recall": "لماذا نعكس الحلقة في النسخة ذات البعد الواحد؟",
      "evidence": "نسختان متطابقتان واختبار أن العنصر لا يُستخدم مرتين.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "Knapsack وsubset sum. (القراءة الأساسية للجلسة)"
      ],
      "problems": [
        "subset sum.",
        "تحويل إلى subset.",
        "أقرب نصف."
      ]
    },
    "alg.dp.strings": {
      "goal": "بناء جداول 2D على سلسلتين وإعادة بناء الحل الأمثل.",
      "learn": "CPH 7.5 (edit distance) واشتق LCS بالأسلوب نفسه؛ كتابة recurrence وإعادة بناء الحل.",
      "apply": "نفذ LCS وedit distance مع reconstruction واختبر السلاسل الفارغة.",
      "recall": "ما معنى خلية dp[i][j]؟ كيف تعيد بناء الحل؟",
      "evidence": "جدولا 2D صحيحان مع إعادة بناء المسار على مثال محدد.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "DP ثنائي الأبعاد (2D) على سلسلتين. (القراءة الأساسية للجلسة)",
        "محاضرة DP للـ sequence alignment."
      ],
      "problems": [
        "DP كلاسيكي ثنائي الأبعاد على السلاسل.",
        "ثلاث عمليات.",
        "LCS مقنّع."
      ]
    },
    "alg.dp.grid": {
      "goal": "مسائل عدّ المسارات وأقل تكلفة على grid ثنائية الأبعاد (2D).",
      "learn": "unique paths (بعوائق وبدونها)، minimum path sum، maximal square؛ تخفيض الذاكرة لصف واحد.",
      "apply": "نفذ الأربع، وسجل ترتيب الملء وكيف تتعامل مع العوائق.",
      "recall": "ما حالات الأساس عند الحدود؟ كيف تقلل الذاكرة إلى بعد واحد (1D)؟",
      "evidence": "أربعة حلول مع base cases واختبار العوائق.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مسارات الـ grid: العلاقة وترتيب الملء. (القراءة الأساسية للجلسة)",
        "مسائل 2-D DP."
      ],
      "problems": [
        "عدّ مسارات.",
        "عوائق على المسار.",
        "تكلفة دنيا.",
        "state بالمربع."
      ]
    },
    "alg.dp.2d-patterns": {
      "goal": "حل مسائل 2-D متوسطة وصعبة.",
      "learn": "NeetCode 2-D DP: coin change II (جدول بعدين ثم بعد واحد)، best time with cooldown (آلة حالات)، interleaving string؛ وdistinct subsequences تمرين إضافي اختياري.",
      "apply": "حل ثلاث مسائل واكتب state وانتقال لكل منها قبل الكود.",
      "recall": "متى تحتاج بعدًا ثانيًا للحالة؟",
      "evidence": "ثلاثة حلول مع تعريف state وtransition وbase case مكتوبة لكل واحد.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مسائل 2-D DP."
      ],
      "problems": [
        "عدّ تركيبات.",
        "آلة حالات.",
        "state بفهرسين."
      ],
      "optionalProblems": [
        "عدّ تطابقات subsequence في جدول ثنائي."
      ]
    },
    "alg.dp.1d-patterns": {
      "goal": "حل مسائل 1-D من المقابلات.",
      "learn": "NeetCode 1-D DP: house robber II، decode ways، word break، palindromic substrings.",
      "apply": "حل أربع مسائل وكتابة recurrence لكل منها.",
      "recall": "كيف تختار state في السلاسل؟",
      "evidence": "أربعة حلول مع recurrence مكتوب.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مسائل 1-D DP."
      ],
      "problems": [
        "دائرية.",
        "عدّ تفسيرات.",
        "قاموس.",
        "التوسيع من المركز أو DP ثنائي الأبعاد (2D)."
      ]
    },
    "alg.dp.counting": {
      "goal": "عدّ الحلول بـ DP وتمثيل مجموعات بـ bitmask.",
      "learn": "CPH 7.6 (counting tilings) وتعميم حالة الصف كقناع bitmask؛ حدود n≤20.",
      "apply": "نفذ مثال bitmask DP (مثل أقل تكلفة لزيارة عقد) وقارن بالـ brute force.",
      "recall": "متى يكفي n≤20 لـ bitmask؟",
      "evidence": "حل bitmask يطابق brute force على مدخل صغير.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "DP متقدم. (القراءة الأساسية للجلسة)"
      ],
      "problems": [
        "bitmask أو backtracking.",
        "حالة بقناع."
      ]
    },
    "alg.review.2": {
      "goal": "تثبيت صياغة state والانتقال عبر مسائل جديدة.",
      "learn": "راجع state/transition لكل نمط (1-D، knapsack، strings، grid، bitmask).",
      "apply": "أعد حل مسألتين من الصفر، وحل مسألة جديدة مع كتابة recurrence أولًا.",
      "recall": "ما نمط DP هنا؟ ما state؟",
      "evidence": "ثلاث مسائل مع recurrence مكتوب قبل الكود.",
      "sessionScope": "تقدير محتوى الجلسة: 120 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "اختر مسائل unseen من DP."
      ],
      "problems": [
        "DP بتخفيض ذاكرة.",
        "knapsack ببعدين.",
        "LIS بعد الفرز."
      ]
    },
    "alg.prefix": {
      "goal": "الإجابة عن استعلامات نطاق بكلفة منخفضة.",
      "learn": "CPH 9.1: استعلامات المصفوفة الثابتة (prefix sums وprefix ثنائي)؛ difference arrays للتحديثات الدفعية على النطاقات؛ Fenwick tree (9.2) اختياري عند تحديثات واستعلامات متكررة.",
      "apply": "ابنِ prefix sum لاستعلامات الحجوزات اليومية واختبر حدود النطاق.",
      "recall": "كيف تتحول [l,r) إلى عمليتين؟ متى لا تكفي prefix ثابتة؟ متى تستخدم difference array؟",
      "evidence": "إثبات فهرسة صحيح واختبارات نطاق بطول صفر ونطاق كامل.",
      "sessionScope": "تقدير محتوى الجلسة: 120 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "استعلامات المصفوفة الثابتة والـ prefix sums؛ أوقف قبل binary indexed tree إن لم يلزم. (القراءة الأساسية للجلسة)"
      ],
      "problems": [
        "بناء prefix.",
        "prefix ثنائي.",
        "مجموع يمين/يسار.",
        "difference array للتحديثات الدفعية."
      ]
    },
    "alg.prefix.practice": {
      "goal": "تحويل مسائل المجموع الجزئي إلى فروق prefix.",
      "learn": "prefix مع hash لعدّ المصفوفات الجزئية حسب المجموع أو الباقي.",
      "apply": "حل ثلاث مسائل وسجل كيف تتحول إلى prefix[r]-prefix[l].",
      "recall": "متى يتفوق prefix مع hash على النافذة المتحركة؟",
      "evidence": "ثلاثة حلول مع إثبات الفهرسة.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "ارجع للـ prefix والاستعلامات. (القراءة الأساسية للجلسة)",
        "مسائل prefix/hash."
      ],
      "problems": [
        "تحويل 0 إلى -1.",
        "باقي القسمة.",
        "باقي القسمة مع طول لا يقل عن 2."
      ]
    },
    "alg.bits": {
      "goal": "استخدام bit operations بأمان وفي مسائل المقابلات.",
      "learn": "CPH 10: bit operations، masks، subsets، XOR؛ NeetCode Bit Manipulation.",
      "apply": "نفذ أربع مسائل ثم اكتب جدول العمليات (set/clear/toggle/lowbit) مع أمثلة.",
      "recall": "ماذا يفعل x & (x-1)؟ لماذا xor مفيد؟",
      "evidence": "أربعة حلول وجدول عمليات البتات.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "العمليات على البتات. (القراءة الأساسية للجلسة)",
        "مسائل Bit Manipulation."
      ],
      "problems": [
        "XOR لإلغاء الأزواج.",
        "x&(x-1).",
        "dp على البتات.",
        "xor أو جمع."
      ]
    },
    "alg.math": {
      "goal": "حل مسائل الرياضيات والمصفوفات من المقابلات.",
      "learn": "NeetCode Math & Geometry: rotate image، spiral matrix، happy number، pow، count primes.",
      "apply": "حل أربع مسائل مع حالات الحدود والفيض.",
      "recall": "أين يحدث overflow؟ كيف تعدل في المكان؟",
      "evidence": "أربعة حلول مع اختبارات overflow وحدود.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مسائل Math & Geometry."
      ],
      "problems": [
        "تدوير في المكان.",
        "حدود متحركة.",
        "كشف دورة.",
        "غربال."
      ]
    },
    "alg.math.counting": {
      "goal": "استخدام التوافيق والاحتمال لتحليل المسائل وتصميم خوارزميات عدّ وعشوائية صحيحة.",
      "learn": "الجداء والجمع في العدّ، التباديل والتوافيق، factorial number system، الاحتمال الشرطي والتوقع (linearity of expectation)، rejection sampling وuniform sampling، وربط ذلك بـ DP للعدّ.",
      "apply": "لكل مسألة اكتب أولًا صيغة العدّ أو الاحتمال بالورقة وتحقق منها على مثال صغير بـ brute force، ثم نفذ الحل؛ اشرح بالإنجليزية لماذا التوزيع منتظم أو لماذا العدّ لا يكرر.",
      "recall": "ما الفرق بين التباديل والتوافيق؟ لماذا يعطي rejection sampling توزيعًا منتظمًا؟ كيف أتحقق من صيغة عدّ؟",
      "evidence": "ثلاثة حلول مع صيغة كل منها وتحقق brute force على n صغير وشرح الصحة.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "أساس العدّ والاحتمال في مصدر الجلسة الأساسي. (القراءة الأساسية للجلسة)",
        "مرجع مجاني لعدّ واحتمال للحاسوب؛ اقرأ الفصول ذات الصلة فقط.",
        "مسائل Math & Geometry."
      ],
      "problems": [
        "factorial number system لإيجاد التبديل رقم k دون توليد الكل.",
        "DP احتمالي: ضرب الاحتمالات وجمعها عبر الخطوات.",
        "rejection sampling لتوزيع منتظم صحيح."
      ]
    },
    "alg.math.bits": {
      "goal": "التفكير في الأعداد بالبتات والمودولو: masks وshifts وحدود overflow وقوة modular.",
      "learn": "bitwise tricks (common prefix، shift، mask)، تمثيل المكمّل الثنائي (two complement) وحالات الحدود، modular arithmetic: خصائص الجمع والضرب، fast exponentiation، modular inverse عند وجود modulus أولي، وحذر overflow بين 32/64 بت.",
      "apply": "لكل مسألة اكتب الثابت (invariant) على البتات أو الباقي، واختبر الحالات الحدية (INT_MIN، 0، 1، سالب)؛ اشرح بالإنجليزية لماذا لا يحدث overflow وكيف يُختصر التعقيد إلى O(log n).",
      "recall": "لماذا abs(INT_MIN) خطر؟ كيف يعمل fast exponentiation؟ متى أطبق mod داخل الحلقة؟",
      "evidence": "ثلاثة حلول مع جدول حالات حدية (INT_MIN وصفر وسالب) وشرح تعقيد O(log n) لكل منها.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "العمليات على البتات والحساب المودولي والقسمة السريعة. (القراءة الأساسية للجلسة)",
        "شرح الأسّ السريع مع التطبيقات المودولية.",
        "مسائل Bit Manipulation."
      ],
      "problems": [
        "البادئة المشتركة للبتات؛ الإزاحة حتى يتساوى الطرفان.",
        "قسمة بالطرح المضاعف بالإزاحة مع حالات INT_MIN.",
        "أسّ مودولي سريع مع أسّ ضخم يُعطى كمصفوفة أرقام."
      ]
    },
    "alg.math.proofs": {
      "goal": "إثبات صحة خوارزمية بـ invariant واستقراء قبل الكتابة وصياغة الإثبات بالإنجليزية بإيجاز.",
      "learn": "loop invariant (initialization، maintenance، termination)، induction البسيط والقوي، exchange argument للـ greedy، واستخدام recurrence على مسألة كبيرة مبنية من أصغر منها.",
      "apply": "لكل مسألة اكتب الـ invariant أو خطوة الاستقراء بجملتين قبل الكود، ثم اختبر الحل على مثال صغير يدويًا؛ سجل أين كاد الإثبات أن يفشل ولماذا.",
      "recall": "ما الـ invariant هنا؟ كيف أثبت maintenance؟ هل يصلح الاستقراء على n الأصغر؟",
      "evidence": "ثلاثة حلول مع كتابة invariant أو خطوة استقراء وتحقق يدوي على n صغير.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "نماذج لإثبات صحة greedy والتعاود. (القراءة الأساسية للجلسة)",
        "محاضرات تركز على الإثبات بالاستقراء والـ invariants.",
        "فصول الاستقراء والـ invariants من مرجع مجاني."
      ],
      "problems": [
        "استقراء على أول عنصر وخطوة المضاعفة؛ يُشتق recurrence ويُثبت.",
        "إثبات أن المصباح يبقى مضاءً إن كان عدد قواسمه فرديًا أي مربعًا كاملًا.",
        "invariant greedy: أكبر رقم متأخر يُبدَّل مع أول رقم أصغر منه."
      ]
    },
    "alg.two-pointers": {
      "goal": "حل مسائل نافذة صعبة بحالة مركبة.",
      "learn": "CPH 8.1–8.3 مراجعة two pointers وsliding window؛ NeetCode: minimum window substring، sliding window maximum، trapping rain water.",
      "apply": "اكتب invariant النافذة والحالة (عدّادات) قبل الكود لكل مسألة.",
      "recall": "ما invariant النافذة؟ متى يلزم فرز المدخل؟",
      "evidence": "ثلاثة حلول من الصفر مع اختبار empty/duplicate/negative.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مراجعة two pointers وsliding window. (القراءة الأساسية للجلسة)",
        "مسائل نافذة صعبة."
      ],
      "problems": [
        "أصغر نافذة تغطي الأحرف.",
        "monotonic deque على نافذة منزلقة.",
        "مؤشران بحدين من اليسار واليمين."
      ],
      "optionalProblems": [
        "نافذة بحد أقصى k تقلبات."
      ]
    },
    "alg.binary": {
      "goal": "صياغة predicate رتيب على مجال القيم.",
      "learn": "CPH 3.3: binary search on answer؛ capacity/time problems، والفرق بين first true وlast false.",
      "apply": "اكتب predicate صريحًا واختر المجال الأدنى والأقصى ثم اختبر حدود المجال.",
      "recall": "ما المجال الذي يظل مرشحًا بعد كل خطوة؟",
      "evidence": "ثلاثة حلول مع predicate مكتوب واختبارات الحدود.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "البحث الثنائي وفضاء الإجابة. (القراءة الأساسية للجلسة)"
      ],
      "problems": [
        "predicate على نطاق المقسوم عليه.",
        "predicate للسعة.",
        "minimize max.",
        "تقسيم ثنائي."
      ]
    },
    "alg.graph": {
      "goal": "تمثيل graph وفهم المكونات والدورات في الخوارزميات.",
      "learn": "CPH 11: graph terminology، adjacency، components، trees؛ MIT عند الحاجة.",
      "apply": "ابنِ رسمًا من حواف وحدّد المكونات والدورات؛ جرّب grid كرسم ضمني.",
      "recall": "ما الفرق بين رسم ضمني وصريح؟",
      "evidence": "حساب صحيح للمكونات والدورات في ثلاثة مدخلات.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "أساسيات الرسوم. (القراءة الأساسية للجلسة)"
      ],
      "problems": [
        "نسخ مع visited.",
        "درجات الرأس."
      ]
    },
    "alg.graph.bfs": {
      "goal": "استخدام BFS لأقصر مسار بعدد الحواف وعلى grid.",
      "learn": "CPH 12.2: BFS ومصفوفات المسافات؛ وmulti-source BFS (rotting oranges) والرسم الضمني (word ladder) امتدادان تتدرب عليهما عبر المسائل.",
      "apply": "نفذ BFS مع مصفوفة مسافات ومسار سابق، واختبر multi-source.",
      "recall": "لماذا يعطي BFS أقصر مسار غير موزون؟",
      "evidence": "ثلاثة حلول مع مسافات صحيحة واختبار multi-source.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "BFS والمسافات. (القراءة الأساسية للجلسة)"
      ],
      "problems": [
        "multi-source.",
        "BFS على grid بـ 8 اتجاهات.",
        "رسم ضمني."
      ]
    },
    "alg.graph.dfs": {
      "goal": "استخدام DFS للمكونات والدورات وأوقات الدخول والخروج.",
      "learn": "CPH 12.1 و12.3: DFS، connected components، وكشف الدورات؛ أما حالات الألوان الثلاث (غير مزار/جارٍ/منتهٍ) وأوقات الدخول والخروج tin/tout فامتدادات تشتقها بنفسك.",
      "apply": "نفذ DFS بثلاث حالات/ألوان (غير مزار/جارٍ/منتهٍ) لكشف الدورة في رسم موجه، وDFS مع تتبع الأب لرسم غير موجه.",
      "recall": "ما معنى اللون الرمادي في DFS؟",
      "evidence": "كشف دورة صحيح في رسم موجه وغير موجه.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "DFS وتطبيقاته. (القراءة الأساسية للجلسة)"
      ],
      "problems": [
        "دورة في رسم موجه.",
        "DFS من الحدود.",
        "DFS عكسي."
      ]
    },
    "alg.graph.neetcode": {
      "goal": "حل مسائل رسوم متوسطة بتمثيل مناسب.",
      "learn": "NeetCode Graphs: 01 matrix (multi-source BFS)، فحص bipartite (تلوين بلونين)، وعدّ الاتصال؛ اختيار BFS/DFS/DSU (flood fill وkeys and rooms غُطّيتا في مرحلة هياكل البيانات).",
      "apply": "لكل مسألة اكتب التمثيل ونوع الاجتياز ومبرر اختياره.",
      "recall": "متى أختار BFS ومتى DFS ومتى DSU لمسألة اتصال؟",
      "evidence": "ثلاثة حلول مع جدول اختيار الاجتياز.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مسائل Graphs."
      ],
      "problems": [
        "multi-source.",
        "تلوين.",
        "عدّ المكونات: DSU أو DFS."
      ]
    },
    "alg.graph.shortest-bf": {
      "goal": "التعامل مع الأوزان السالبة وكشف الدورة السالبة.",
      "learn": "CPH 13.1: Bellman-Ford، relaxation، دورة سالبة، SPFA كاطلاع.",
      "apply": "نفذ Bellman-Ford على رسم بأوزان سالبة واكشف دورة سالبة.",
      "recall": "لماذا تكفي n-1 جولة؟ كيف تكشف الدورة السالبة؟",
      "evidence": "تنفيذ يعطي مسافات صحيحة ويكشف دورة سالبة.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "Bellman-Ford. (القراءة الأساسية للجلسة)"
      ],
      "problems": [
        "Bellman-Ford بحد k.",
        "مسافات من مصدر."
      ]
    },
    "alg.graph.dijkstra": {
      "goal": "تنفيذ Dijkstra بـ priority queue وفهم شرطه.",
      "learn": "CPH 13.1 (Bellman-Ford: relaxation، جولات n - 1، الدورات السالبة) ثم 13.2 (Dijkstra: priority queue، شرط الأوزان غير السالبة، إعادة بناء المسار)؛ تعلّم متى تفرض الحواف السالبة أو حد القفزات استخدام Bellman-Ford.",
      "apply": "نفذ Dijkstra واكسر الفكرة بوزن سالب لترى الفشل، ثم شغّل Bellman-Ford على نفس الرسم.",
      "recall": "ما شرط Dijkstra؟ لماذا نتجاهل المدخل المتقادم؟ متى تستخدم Bellman-Ford بدلًا منه؟",
      "evidence": "تنفيذ صحيح، ومثال فشل بوزن سالب، وتشغيل Bellman-Ford يعالجه.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "Bellman-Ford: جولات relaxation والدورات السالبة. (القراءة الأساسية للجلسة)",
        "Dijkstra. (القراءة الأساسية للجلسة)"
      ],
      "problems": [
        "Dijkstra بالضرب.",
        "minimax.",
        "جولات Bellman-Ford كحد للقفزات."
      ]
    },
    "alg.graph.floyd": {
      "goal": "حل مسائل كل الأزواج وحدود n الصغيرة.",
      "learn": "CPH 13.3: Floyd-Warshall، O(n³)، مقارنة مع Dijkstra لكل مصدر.",
      "apply": "نفذ Floyd-Warshall وقارنه بـ Dijkstra لكل مصدر على n=100.",
      "recall": "متى Floyd أنسب من تكرار Dijkstra؟",
      "evidence": "تطابق النتيجتين على اختبارات عشوائية.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "Floyd-Warshall. (القراءة الأساسية للجلسة)"
      ],
      "problems": [
        "كل الأزواج.",
        "Eulerian path."
      ]
    },
    "alg.graph.advanced": {
      "goal": "اختيار الخوارزمية في مسائل رسوم متقدمة.",
      "learn": "CPH 15 (الأشجار الممتدة: Kruskal مع union-find وPrim)، ثم NeetCode Advanced Graphs: min cost to connect points وتنويعات أقصر المسارات؛ والجسور بـ Tarjan تمرين إضافي.",
      "apply": "لكل مسألة قرر Dijkstra أم MST أم BFS/DFS ولماذا؛ ونفذ Kruskal مع union-find مرة من الصفر.",
      "recall": "ما معيار الاختيار بين Dijkstra وMST؟",
      "evidence": "ثلاثة حلول مع سبب اختيار MST أو Dijkstra أو غيرهما مكتوبًا لكل واحد.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "Kruskal وunion-find وPrim: الأشجار الممتدة الدنيا. (القراءة الأساسية للجلسة)",
        "مسائل Advanced Graphs."
      ],
      "problems": [
        "MST بـ Kruskal أو Prim.",
        "أقل أقصى ارتفاع.",
        "Dijkstra مع عدّ المسارات."
      ],
      "optionalProblems": [
        "جسور في الرسم."
      ]
    },
    "alg.graph.trees": {
      "goal": "حل مسائل الأشجار الخوارزمية عبر DFS والقطر وLCA.",
      "learn": "CPH 14.1–14.3: اجتياز الأشجار والقطر وأطول المسارات؛ وLCA العام لشجرة ثنائية بـ DFS بعدي يُشرح هنا (مرحلة هياكل البيانات غطت حالة BST فقط؛ وCPH 18.3 وbinary lifting إضافات اختيارية لـ Kth Ancestor).",
      "apply": "احسب قطر شجرة بطريقتين (DFS مرتين وDP) ونفذ Lowest Common Ancestor.",
      "recall": "لماذا يجد DFS مرتين القطر؟ كيف يحسب DFS البعدي LCA (ومتى يفيد binary lifting)؟",
      "evidence": "قطر بطريقتين متطابقتين وLCA يجتاز اختبارات عشوائية.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "خوارزميات الأشجار. (القراءة الأساسية للجلسة)"
      ],
      "problems": [
        "LCA عبر DFS بعدي (Post-order).",
        "الشجرة كرسم: خريطة الأب ثم BFS.",
        "مركز الشجرة عبر إزالة الأوراق."
      ],
      "optionalProblems": [
        "قفزات binary lifting."
      ]
    },
    "alg.graph.mst": {
      "goal": "اختيار Kruskal أو Prim وربطهما بـ DSU.",
      "learn": "CPH 15: spanning trees، Kruskal مع DSU، Prim مع priority queue.",
      "apply": "نفذ Kruskal وPrim وقارن النتائج على رسوم عشوائية.",
      "recall": "لماذا يعمل Kruskal؟ متى Prim أفضل؟",
      "evidence": "تطابق وزن MST بين الخوارزميتين.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "Kruskal وPrim. (القراءة الأساسية للجلسة)"
      ],
      "problems": [
        "تحليل MST.",
        "DSU مع قواسم."
      ]
    },
    "alg.graph.directed": {
      "goal": "ترتيب الاعتماديات وحل DP على DAG.",
      "learn": "CPH 16.1 و16.2 و16.4: topological sorting (بـ DFS)، DP على DAG، وكشف الدورات؛ وخوارزمية Kahn تُشرح هنا: احسب indegree لكل عقدة، وضع كل عقدة indegree لها 0 في queue، ثم أخرج عقدة إلى الترتيب وأنقص indegree جيرانها وأضف من يصل إلى 0؛ لو الترتيب أقل من V عقدة فالرسم فيه دورة. ونمط alien dictionary يطبق نفس الفكرة بعد استخراج الحواف من أول حرف مختلف بين كل كلمتين متتاليتين.",
      "apply": "نفذ Kahn وDFS للترتيب الطوبولوجي وحل مسألة DP على DAG.",
      "recall": "متى لا يوجد ترتيب طوبولوجي؟",
      "evidence": "ترتيب صحيح وكشف دورة وحل DAG DP.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "الرسوم الموجهة. (القراءة الأساسية للجلسة)"
      ],
      "problems": [
        "ترتيب طوبولوجي للمتطلبات.",
        "DP على DAG.",
        "عقد خارج الدورات."
      ]
    },
    "alg.review.3": {
      "goal": "ترسيخ اختيار الخوارزمية على الرسوم.",
      "learn": "راجع جدولك: BFS، DFS، Dijkstra، Bellman-Ford، MST، topo، DSU مع شروط كل منها.",
      "apply": "أعد حل مسألتين متعثرتين وحل مسألة جديدة مع تبرير اختيار الخوارزمية.",
      "recall": "ما الخوارزمية المناسبة لكل نوع رسم؟",
      "evidence": "جدول اختيار مكتمل وثلاث مسائل مع تبرير.",
      "sessionScope": "تقدير محتوى الجلسة: 120 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "اختر مسائل unseen من Graphs."
      ],
      "problems": [
        "DFS على DAG.",
        "رسم موزون ضمني."
      ]
    },
    "alg.contest.1": {
      "goal": "التعود على حل مسائل بقيود زمنية وبلا تلميحات.",
      "learn": "اختر contest افتراضيًا من LeetCode أو 3 مسائل من CSES Problem Set بمجالات مختلفة؛ ثمانون دقيقة تقييد ثم مراجعة.",
      "apply": "حل المسائل بقيد زمن فعلي ثم اكتب لكل مسألة ما أخّرك وما النمط الذي فاتك.",
      "recall": "ما النمط الذي لم أتعرف عليه بسرعة؟",
      "evidence": "سجل النتيجة والوقت ونوع كل خطأ مع خطة إعادة بعد 7 أيام.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مسابقات أسبوعية أو virtual contests للتدريب الزمني.",
        "مسائل مصنفة بحسب الموضوع للتدريب."
      ],
      "problems": [
        "نافذة.",
        "monotonic stack."
      ]
    },
    "alg.contest.2": {
      "goal": "تدريب زمني ثانٍ مع التركيز على الأخطاء المتكررة.",
      "learn": "اختر contest افتراضيًا آخر أو CSES؛ ابدأ بمراجعة سجل أخطاء المسابقة السابقة.",
      "apply": "حل المسائل بقيد زمن وراجع كل خطأ مكرر مقابل المسابقة الأولى.",
      "recall": "هل تكررت أخطاء المسابقة السابقة؟",
      "evidence": "سجل النتيجة والوقت ومقارنة بالمسابقة الأولى.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "تدريب زمني على مسابقة جديدة.",
        "مسائل إضافية بحسب الفجوة."
      ],
      "problems": [
        "histogram على صفوف.",
        "DP أو stack."
      ]
    },
    "alg.contest.3": {
      "goal": "قياس التقدم قبل مرحلة المقابلات.",
      "learn": "اختر contest افتراضيًا ثالثًا؛ قارن نتيجتك بالمسابقتين السابقتين.",
      "apply": "حل المسائل بقيد زمن وحدّد أي أنماط ما زالت ضعيفة لتركز عليها في أيام المقابلات.",
      "recall": "ما أضعف نمط لدي الآن؟",
      "evidence": "سجل النتائج الثلاث وقائمة أنماط الضعف.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مسابقة جديدة لقياس التقدم.",
        "مسائل إضافية للأنماط الضعيفة."
      ],
      "problems": [
        "stack مع recursion.",
        "trie مع backtracking."
      ]
    },
    "alg.interview.arrays": {
      "goal": "حل أسئلة CTCI فصول 1 و10 بأسلوب المقابلة.",
      "learn": "CTCI فصول 1 (Arrays and Strings) والمنهجية: اشرح بصوت عالٍ، brute force، تحسين، اختبار.",
      "apply": "حل مسألتين تحت 35 دقيقة لكل منهما مع شرح شفهي مسجل وتسجيل الأخطاء.",
      "recall": "هل شرحت القيود والتعقيد قبل الكتابة؟",
      "evidence": "تسجيل شرح مكتوب أو صوتي وتقييم ذاتي بقائمة المقابلة.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مسائل unseen من Arrays/Strings."
      ],
      "problems": [
        "تعديل في المكان.",
        "تحسين الذاكرة."
      ]
    },
    "alg.interview.lists": {
      "goal": "حل أسئلة CTCI فصول 2–3 بأسلوب المقابلة.",
      "learn": "CTCI فصل 2 (Linked Lists) و3 (Stacks and Queues): runner، partition، intersection، stack min.",
      "apply": "اختر مسألتي lists/stacks من CTCI فصل 2–3 وحلهما بزمن 25 دقيقة لكل منهما، ثم اختبر القائمة الفارغة وعقدة واحدة ودورة.",
      "recall": "ما حالات الحدود للقائمة الفارغة؟",
      "evidence": "حلان بزمن مسجل ومؤشرا runner/dummy موثقان وحالات: قائمة فارغة، عقدة واحدة، دورة.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مسائل unseen من Lists/Stacks."
      ],
      "problems": [
        "مؤشران.",
        "نقطة بداية الدورة."
      ]
    },
    "alg.interview.trees": {
      "goal": "حل أسئلة CTCI فصل 4 بأسلوب المقابلة.",
      "learn": "CTCI فصل 4 (Trees and Graphs): route between nodes، build order، validate BST، successor، common ancestor.",
      "apply": "اختر مسألتي trees/graphs من CTCI فصل 4 وحلهما بزمن 25 دقيقة لكل منهما، ثم اختبر شجرة فارغة وشجرة مائلة وقيم مكررة.",
      "recall": "ما حدود validate BST؟",
      "evidence": "حلان بزمن مسجل مع تعقيد DFS/BFS مكتوب وحالات: شجرة فارغة، مائلة، قيم مكررة.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مسائل unseen من Trees/Graphs."
      ],
      "problems": [
        "prefix على شجرة.",
        "level order متغيّر."
      ]
    },
    "alg.interview.recursion": {
      "goal": "حل أسئلة CTCI فصلي 8 و9 بأسلوب المقابلة.",
      "learn": "CTCI فصل 8 (Recursion and DP) وفصل 7 (OO design) اختياريًا: power set، permutations، coins، parens، magic index.",
      "apply": "حل مسألتين بزمن محدد، مع الانتقال من brute force إلى memoization.",
      "recall": "كيف تنتقل من recursion إلى memoization؟",
      "evidence": "حلان بزمن مسجل ومرحلتي brute force وتحسين مكتوبتين.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مسائل unseen من Recursion/DP."
      ],
      "problems": [
        "عوائق.",
        "تعداد."
      ]
    },
    "alg.mock": {
      "goal": "إدارة مسألة medium من الفهم حتى التحقق في 45 دقيقة.",
      "learn": "راجع CPH 2–8 و10–16 وفق أخطائك؛ استخدم NeetCode patterns لتحديد فجوة واحدة.",
      "apply": "نفذ 3 مسائل unseen timed: صغ القيود، brute force، تحسين، برهان، كود واختبارات.",
      "recall": "هل تستطيع شرح التعقيد والحالات الحدية دون تلميح؟",
      "evidence": "سجل النتيجة والوقت ونوع الخطأ؛ أعد مسألة بعد 7 أيام.",
      "sessionScope": "تقدير محتوى الجلسة: 180 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "اختر مسائل غير محلولة من أنماط مختلفة."
      ],
      "problems": [
        "تقييم DP أو توسيع من المركز.",
        "نافذة متقدمة."
      ]
    },
    "eng.git": {
      "goal": "استخدم commits صغيرة وقابلة للفهم والتراجع.",
      "learn": "Pro Git 2.1–2.4: init/clone، staging area، status/diff/diff --staged، log وتصفية التاريخ، تراجع آمن (restore/amend).",
      "apply": "في repo تجريبي أنشئ 5 commits صغيرة بنية واضحة، وافحص كل واحد بـ diff --staged قبل commit، ثم تراجع عن تعديل واحد بأمان.",
      "recall": "ما الفرق بين working tree وstaging area وHEAD؟ كيف أكتشف الملفات staged؟",
      "evidence": "تاريخ commits واضح بعناوين وصفية وdiff لا يحتوي ملفات غير مقصودة.",
      "sessionScope": "تقدير محتوى الجلسة: 135 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "تدفق staged/unstaged وdiff قبل commit.",
        "قراءة التاريخ بـ log وخياراته.",
        "تراجع آمن عن التعديلات."
      ],
      "problems": [
        "مراجعة حمل carry خطوة بخطوة."
      ]
    },
    "eng.git.branching": {
      "goal": "اعمل على feature في branch معزول ثم ادمجه بلا فقدان.",
      "learn": "Pro Git 3.1–3.3: branch كمؤشر، switch/checkout، fast-forward مقابل three-way merge، حذف الفروع وإدارتها.",
      "apply": "أنشئ فرعي feature يعدلان ملفات مختلفة، ادمجهما، ثم ارسم graph بـ log --graph واشرح كل merge commit.",
      "recall": "لماذا يكون الفرع رخيصًا؟ متى يحدث fast-forward ومتى merge commit؟",
      "evidence": "log --graph يظهر الفرعين والدمج، مع تفسير مكتوب لنوع كل دمج.",
      "sessionScope": "تقدير محتوى الجلسة: 135 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "نموذج الفرع كمؤشر.",
        "تطبيق عملي على feature وhotfix.",
        "قوائم الفروع وحذف المدموج."
      ],
      "problems": [
        "مراجعة stack بسيط يحاكي تعارض عناصر."
      ]
    },
    "eng.git.rebase": {
      "goal": "نظّف تاريخ فرعك وحل تعارضًا دون إسقاط تعديل.",
      "learn": "Pro Git 3.6 وقراءة 7.x Advanced Merging: rebase مقابل merge، قاعدة عدم إعادة كتابة تاريخ مشترك، علامات conflict وطرق الحل.",
      "apply": "افتعل تعارضًا بين فرعين على السطر نفسه، حله مرة بـ merge ومرة بـ rebase، ثم نظّف 4 commits إلى 2 بـ rebase تفاعلي محلي.",
      "recall": "متى يكون rebase خطرًا؟ ما معنى علامات <<<<<<< و>>>>>>>؟",
      "evidence": "نتيجة الحلّين متطابقة في المحتوى، وتاريخ نظيف لا يفقد تعديلًا.",
      "sessionScope": "تقدير محتوى الجلسة: 140 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "rebase والقاعدة الذهبية.",
        "تعارضات وأدوات الحل.",
        "amend وrebase تفاعلي محلي."
      ],
      "problems": [
        "تمرين مؤشرين/stack بحالات حدّية."
      ]
    },
    "eng.git.pr": {
      "goal": "قدّم تغييرًا صغيرًا بوصف يسهّل مراجعته.",
      "learn": "Pro Git 5.1–5.2 (distributed workflows وcontributing)، وGitHub: about pull requests وreviews؛ إرشادات حجم PR ووصفه.",
      "apply": "افتح PR على repo تجريبي: وصف (لماذا/ماذا/كيف اختبرت/المخاطر)، راجع diff بنفسك، وأجب عن 3 تعليقات مراجعة.",
      "recall": "ما الذي يجعل PR سهل المراجعة؟ متى أقسّمه؟",
      "evidence": "PR بوصف كامل، ثلاث ملاحظات ذاتية، وتاريخ نظيف قبل الدمج.",
      "sessionScope": "تقدير محتوى الجلسة: 140 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "إرشادات commit وprivate/public workflows.",
        "مفهوم PR وحالاته.",
        "أنواع المراجعة وطلب التغييرات."
      ],
      "problems": [
        "مراجعة recursion على الأشجار."
      ]
    },
    "eng.review.git": {
      "goal": "ثبّت تدفق Git الكامل من الذاكرة قبل الانتقال للاختبارات.",
      "learn": "أعد قراءة ملاحظاتك من جلسات Git الأربع؛ اختر 3 مواضع ضعف (rebase، reset، تعارض).",
      "apply": "نفذ تدفقًا كاملًا بلا مراجع: clone، branch، 3 commits، تعارض متعمد، حل، rebase، PR، وصفه.",
      "recall": "اشرح بصوت عال الفرق بين merge وrebase وreset --soft/--hard.",
      "evidence": "سجل أوامر (أو شاشة) لتدفق كامل بلا أخطاء، وقائمة مراجعة Git شخصية من 10 بنود.",
      "sessionScope": "تقدير محتوى الجلسة: 120 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مراجعة push/pull وتتبع الفروع البعيدة.",
        "عمل remotes يوميًا."
      ],
      "problems": [
        "مراجعة DFS وتجميع المسارات."
      ]
    },
    "eng.tests": {
      "goal": "اختيار unit أو integration أو feature test بحسب الحد المراد تثبيته.",
      "learn": "Clean Code 9: tests نظيفة وقاعدة F.I.R.S.T؛ Laravel testing: PHPUnit/Pest أساسيات؛ صيغة arrange/act/assert.",
      "apply": "اكتب 5 unit tests لقاعدة حجز (مدة، تداخل، إلغاء) بأسماء تصف السلوك، واحذف اختبارًا يعتمد على ترتيب داخلي هش.",
      "recall": "ما السلوك العام الذي يثبته الاختبار؟ لماذا الاسم الجيد جزء من الاختبار؟",
      "evidence": "خمسة اختبارات سريعة (<1ث) مستقلة، وكل منها يفشل عند كسر القاعدة المقصودة.",
      "sessionScope": "تقدير محتوى الجلسة: 135 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "اختبارات نظيفة وF.I.R.S.T.",
        "تشغيل الاختبارات وكتابة أول unit test."
      ],
      "problems": [
        "ممارسة حالات حدّية تُختبر بنمط AAA."
      ]
    },
    "eng.tests.integration": {
      "goal": "اختبر مسارًا كاملًا عبر HTTP وقاعدة بيانات اختبار.",
      "learn": "unit مقابل integration وهرم الاختبارات؛ قواعد F.I.R.S.T. (سريع، مستقل، قابل للتكرار، يتحقق ذاتيًا، في وقته) وبنية Arrange-Act-Assert؛ ثم Laravel: HTTP Tests وDatabase Testing (RefreshDatabase، assertDatabaseHas، assertStatus، assertJson).",
      "apply": "اكتب 4 feature tests لـ endpoint حجز: نجاح، validation، تعارض، غير مصرح، مع قاعدة اختبار معزولة.",
      "recall": "متى يكفي unit ومتى أحتاج integration؟ ما كلفة كل منهما؟",
      "evidence": "اختبارات HTTP تغطي success/validation/conflict/auth وتبقى مستقلة عند تغيير الترتيب.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "طلبات واستجابات واختبار JSON.",
        "إعادة تهيئة القاعدة واختبار الحالة."
      ],
      "problems": [
        "مراجعة تجزئة نصوص وحالات حدّية."
      ]
    },
    "eng.tests.tdd": {
      "goal": "أعد إنتاج bug باختبار قبل إصلاحه.",
      "learn": "Clean Code 9: قوانين TDD الثلاثة؛ دورة red/green/refactor؛ regression test.",
      "apply": "خذ bug متعمدًا (إلغاء حجز يحرر slot خطأ): اكتب اختبارًا يفشل، أصلح، ثم أعد هيكلة والاختبار أخضر.",
      "recall": "لماذا يجب أن أرى الاختبار يفشل أولًا؟ متى لا يناسب TDD؟",
      "evidence": "commit يضم اختبار الفشل ثم commit للإصلاح، وتاريخ يظهر red ثم green.",
      "sessionScope": "تقدير محتوى الجلسة: 135 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "القوانين الثلاثة ودورة التطوير.",
        "تشغيل اختبار محدد أثناء TDD."
      ],
      "problems": [
        "تمرين تكراري تُبنى حالاته تدريجيًا باختبارات."
      ]
    },
    "eng.tests.mocks": {
      "goal": "عزل الاعتمادات الخارجية دون اختبار الـ mock نفسه.",
      "learn": "Laravel: Eloquent Factories، Mocking (Mail/Queue/Http fake)؛ Clean Code 9: اختبار واحد لمفهوم واحد؛ الفرق بين stub وfake وmock.",
      "apply": "استبدل إرسال بريد التأكيد بـ fake وأنشئ factory لحجوزات متعددة الحالات؛ اختبر أن الإشعار يُرسل مرة واحدة.",
      "recall": "متى يصبح mock عبئًا؟ ما الذي يجب ألا أمزقه (mock) أبدًا؟",
      "evidence": "اختبارات لا تلمس خدمة خارجية، وfactories تُنشئ بيانات مقروءة.",
      "sessionScope": "تقدير محتوى الجلسة: 135 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "Mail/Queue/Http fakes.",
        "بيانات اختبار مقروءة.",
        "قاعدة المفهوم الواحد."
      ],
      "problems": [
        "مراجعة DFS على grid مع شرط مشترك."
      ]
    },
    "eng.http": {
      "goal": "تصميم endpoint واضح في method/status/body/error semantics.",
      "learn": "MDN HTTP: methods (safe/idempotent)، status classes (2xx/3xx/4xx/5xx)، headers الأساسية؛ Gio PHP السابق يبقى أساسًا ولا يعاد.",
      "apply": "لكل عملية على resource booking اختر method وstatus ونفّذ 6 طلبات بـ curl وسجّل الاستجابات.",
      "recall": "متى 201 مقابل 200؟ كيف يختلف 401 عن 403؟ ما معنى idempotent؟",
      "evidence": "جدول عمليات مع method/status/أمثلة request/response تغطي success وvalidation وconflict وauth.",
      "sessionScope": "تقدير محتوى الجلسة: 135 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "GET/POST/PUT/PATCH/DELETE وخصائصها.",
        "دلالات الأكواد.",
        "مرجع framework للاستجابات."
      ],
      "problems": [
        "مراجعة تصميم بنية بسيطة تحاكي تاريخ التصفح."
      ]
    },
    "eng.http.rest": {
      "goal": "صمم resource API متسقًا يسهل استهلاكه.",
      "learn": "دلالات الـ methods (safe مقابل idempotent: GET وHEAD وPUT وDELETE مقابل POST وPATCH) وأكواد الحالة (200/201/204/400/401/403/404/409/422/429)؛ تسمية resources، pagination (page/cursor)، filtering، صيغة أخطاء موحدة (problem details)، Laravel API Resources وValidation.",
      "apply": "ارسم API كامل لـ bookings: routes، pagination بـ cursor، شكل خطأ موحد، واكتب Resource class.",
      "recall": "متى cursor أفضل من offset؟ كيف أعبّر عن خطأ validation بشكل ثابت؟",
      "evidence": "تصميم routes مكتوب وأمثلة JSON تتطابق مع تنفيذ Resource واختبار واحد.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "تحويل النماذج إلى JSON ثابت.",
        "قواعد وأخطاء 422.",
        "simple/cursor pagination.",
        "دلالات safe وidempotent للـ methods."
      ],
      "problems": [
        "نافذة منزلقة وعدّ تكرارات (مراجعة)."
      ]
    },
    "eng.http.auth": {
      "goal": "افهم حدود الثقة بين المتصفح والخادم.",
      "learn": "MDN: Cookies (SameSite/HttpOnly/Secure)، Authentication، CORS؛ Laravel Sanctum: session مقابل token وCSRF.",
      "apply": "اشرح طلب مصادقة كاملًا في SPA مقابل mobile token، وجرّب 401/403 وCORS preflight على endpoint حجز محلي.",
      "recall": "لماذا HttpOnly؟ ما الفرق بين CSRF وCORS؟ متى token وليس cookie؟",
      "evidence": "مخطط تدفق مصادقة لحالتين واختبار 401 وآخر 403 ينجحان.",
      "sessionScope": "تقدير محتوى الجلسة: 135 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "خصائص الأمان.",
        "المخططات والـ headers.",
        "مرجع tokens وSPA auth."
      ],
      "problems": [
        "عدّادات hash وحالات حدّية."
      ]
    },
    "eng.http.contracts": {
      "goal": "وثّق API بحيث يمكن اختباره والتحقق منه آليًا.",
      "learn": "OpenAPI: paths/components/schemas، أمثلة request/response، idempotency key، versioning وتوافق عكسي.",
      "apply": "اكتب OpenAPI مصغرًا لثلاث عمليات حجز مع أمثلة conflict وidempotency، وتحقق أن الأمثلة تطابق اختبار feature.",
      "recall": "ما التغيير الذي يكسر العميل؟ كيف يمنع idempotency-key الحجز المزدوج؟",
      "evidence": "ملف OpenAPI صالح وأمثلة قابلة للتنفيذ ذهنيًا تغطي success/validation/conflict/auth.",
      "sessionScope": "تقدير محتوى الجلسة: 135 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مقدمة رسمية لبنية وثيقة OpenAPI.",
        "تعريف الخاصية.",
        "ربط العقد بالمسارات."
      ],
      "problems": [
        "مراجعة تصميم واجهة ثابتة (عقد API) وحالات حدّية."
      ]
    },
    "eng.review.http": {
      "goal": "اربط اختبارات الجلسات السابقة بعقد API فعلي.",
      "learn": "أعد قراءة ملاحظات الاختبارات وHTTP؛ راجع أخطاءك في status/validation.",
      "apply": "خذ endpoint واحدًا: اكتب عقده، اختباره (unit + feature)، وراجع PR ذاتيًا بقائمة تحقق.",
      "recall": "اذكر 5 حالات ترد بها 4xx وسبب كل واحد.",
      "evidence": "endpoint موثق بأربعة اختبارات تمر ووصف PR يشرح القرارات.",
      "sessionScope": "تقدير محتوى الجلسة: 120 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مراجعة تشغيل الاختبارات.",
        "مراجعة الأكواد."
      ],
      "problems": [
        "مراجعة XOR أو عدّ بـ hash"
      ]
    },
    "eng.debug": {
      "goal": "تتبع خلل من الأثر إلى السبب الجذري.",
      "learn": "Clean Code 7–8: معالجة الأخطاء والحدود؛ المنهج: reproduce ثم isolate ثم فرضية ثم إصلاح ثم regression test؛ قراءة stack traces وصفحات أخطاء Laravel؛ واستخدام git bisect لإيجاد الـ commit الذي أدخل الانحدار.",
      "apply": "خذ عطلًا متعمدًا: ثبّت خطوات إعادة الإنتاج، حدد السبب الجذري من stack trace، أصلح وأضف اختبار منع رجوع.",
      "recall": "ما الفرق بين symptom وroot cause؟ كيف أقسّم المشكلة بالنصف؟",
      "evidence": "إعادة إنتاج واضحة، تشخيص قابل للمراجعة واختبار منع رجوع.",
      "sessionScope": "تقدير محتوى الجلسة: 135 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "استثناءات وحدود الأنظمة الخارجية.",
        "سلوك الاستثناءات وتقاريرها في Laravel."
      ],
      "problems": [
        "تمرين تتبع حالة بحذر وتحقق بعدّاد."
      ]
    },
    "eng.debug.logging": {
      "goal": "اجعل الأعطال قابلة للتتبع دون تسريب بيانات.",
      "learn": "Laravel Logging: channels، levels، context؛ structured logs وcorrelation/request ID وما لا يُسجَّل (أسرار وPII).",
      "apply": "أضف middleware يولّد request id، وسجّل طلبًا فاشلًا بسياق مفيد ومنقّح، واستخرج الخط الزمني للطلب من السجل.",
      "recall": "ما البيانات التي لا ينبغي تسجيلها؟ متى warning وليس error؟",
      "evidence": "سطر log واحد يكفي لإعادة بناء طلب فاشل دون بيانات حساسة.",
      "sessionScope": "تقدير محتوى الجلسة: 135 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "channels وcontext.",
        "إضافة request id."
      ],
      "problems": [
        "مراجعة Floyd وتتبع حالة."
      ]
    },
    "eng.debug.tools": {
      "goal": "استخدم tinker وquery log وdebugger لتقليص زمن التشخيص.",
      "learn": "tinker، DB::listen/query log، N+1 كعطل شائع، وXdebug/Telescope كمفاهيم تتبع؛ قراءة EXPLAIN أساسًا.",
      "apply": "اكتشف N+1 متعمدًا بـ query log، أصلحه بـ eager loading، وسجّل العدد قبل/بعد.",
      "recall": "كيف أثبت أن الإصلاح أزال المشكلة؟ ما أول خطوة عند بطء endpoint؟",
      "evidence": "تقرير قصير: عدد الاستعلامات قبل/بعد واختبار يحمي من الرجوع.",
      "sessionScope": "تقدير محتوى الجلسة: 135 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "حل مشكلة N+1 بالتحميل المسبق.",
        "مفهوم أداة تشخيص محلية."
      ],
      "problems": [
        "تتبع حالة داخل المصفوفة."
      ]
    },
    "eng.cli": {
      "goal": "أنجز عمل اليوم من الطرفية بثقة.",
      "learn": "ls/cd/find/grep، pipes وredirection، less/head/tail، chmod/chown، متغيرات البيئة وPATH.",
      "apply": "حلّل ملف log ضخمًا: عدّ 5xx لكل مسار بـ grep/sort/uniq، وعدّل صلاحيات سكربت.",
      "recall": "ماذا تفعل | و> و>>؟ ما معنى 755؟",
      "evidence": "سطر pipeline واحد يجيب 3 أسئلة عن ملف log.",
      "sessionScope": "تقدير محتوى الجلسة: 130 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مرجع canonical لأوامر النصوص والملفات.",
        "مرجع man الرسمي لكل أمر."
      ],
      "problems": [
        "مراجعة تحويل الأساس (base-26)"
      ]
    },
    "eng.cli.scripts": {
      "goal": "أتمت مهمة متكررة بسكربت آمن.",
      "learn": "bash: متغيرات، شروط، حلقات، set -euo pipefail، exit codes؛ cron/ssh كمفهوم فقط دون اتصال بخوادم.",
      "apply": "اكتب سكربت setup محلي: يفحص المتطلبات، ينسخ .env.example، يشغل migrate/seed، ويفشل بوضوح.",
      "recall": "ماذا يفعل set -e؟ لماذا نقتبس المتغيرات؟",
      "evidence": "سكربت قابل لإعادة التشغيل (idempotent) مع رسائل خطأ مفهومة.",
      "sessionScope": "تقدير محتوى الجلسة: 130 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مرجع رسمي لصياغة bash.",
        "مرجع الخيارات."
      ],
      "problems": [
        "مراجعة التحكم بالتدفق وشروط modulo"
      ]
    },
    "eng.docker": {
      "goal": "شغّل التطبيق في container قابل للتكرار.",
      "learn": "Docker docs: ما هو container، image layers، Dockerfile لتطبيق PHP، volumes وports.",
      "apply": "ابنِ image لتطبيق Laravel صغير، شغّله محليًا، واربط volume للشيفرة، واشرح كل سطر في Dockerfile.",
      "recall": "ما الفرق بين image وcontainer؟ لماذا ترتيب طبقات Dockerfile مهم؟",
      "evidence": "container يخدم الصفحة الرئيسية محليًا وDockerfile معلّق السطور.",
      "sessionScope": "تقدير محتوى الجلسة: 135 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مفهوم container.",
        "مرجع تعليمات Dockerfile.",
        "تدريب أساسي."
      ],
      "problems": [
        "بحث ثنائي بالمراجعة لعزل إصدار معيب (نفس تفكير bisect)."
      ]
    },
    "eng.docker.compose": {
      "goal": "شغّل app + MySQL + queue بأمر واحد.",
      "learn": "Docker Compose: services، networks، volumes، env، depends_on وhealthcheck؛ أسرار خارج الصورة.",
      "apply": "اكتب compose.yaml بخدمة app وmysql، شغّل migrate وseed، واحذف البيئة وأعد بناءها من الصفر.",
      "recall": "كيف يجد app قاعدة البيانات؟ ما الذي يجب ألا يوضع داخل الصورة؟",
      "evidence": "أمر up واحد يعيد البيئة كاملة وREADME يوثق الخطوات.",
      "sessionScope": "تقدير محتوى الجلسة: 135 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مرجع compose.yaml.",
        "مثال عملي لتشغيل خدمتين معًا."
      ],
      "problems": [
        "مراجعة تحديث حالة grid بالتزامن."
      ]
    },
    "eng.ci": {
      "goal": "اجعل كل PR يُفحص آليًا قبل الدمج.",
      "learn": "GitHub Actions: workflow، jobs، steps، cache، matrix؛ ما يستحق أن يفشل البناء.",
      "apply": "اكتب workflow يثبت PHP/Composer، يشغل الاختبارات وlint، ويفشل عند كسر الاختبار؛ جرّب PR فاشلًا ثم ناجحًا.",
      "recall": "لماذا يجب أن يكون CI سريعًا ومحدد النتيجة؟ أين تُحفظ الأسرار؟",
      "evidence": "ملف workflow ونتيجتان (أحمر ثم أخضر) على PR تجريبي.",
      "sessionScope": "تقدير محتوى الجلسة: 120 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "أول workflow.",
        "مرجع صياغة workflow."
      ],
      "problems": [
        "مراجعة مسح خطي مع max"
      ]
    },
    "eng.design": {
      "goal": "تقسيم المسؤوليات دون هندسة زائدة.",
      "learn": "Clean Code 2–4 و12: أسماء، دوال، تعليقات وemergent design.",
      "apply": "خذ controller متضخمًا وقسم orchestration/domain/persistence مع الحفاظ على السلوك.",
      "recall": "ما أصغر abstraction تحسن التغيير التالي؟",
      "evidence": "قبل/بعد مع tests، وقرار موثق يربط abstraction بحاجة فعلية.",
      "sessionScope": "تقدير محتوى الجلسة: 135 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مراجعة الأسماء والدوال والشكل."
      ],
      "problems": [
        "مراجعة سلاسل وتحقق بحالات حدّية."
      ]
    },
    "eng.process": {
      "goal": "إعداد تشغيل محلي ومراجعة مساهمة يمكن لزميل تنفيذها.",
      "learn": "راجع Git workflow، README، config عبر environment، migrations وrollback awareness، وربط Docker وCI.",
      "apply": "اكتب خطوات setup وseed/test، أنشئ PR description مع API examples، وشغّل CI عليها.",
      "recall": "هل يستطيع شخص جديد تشغيل المشروع دون أسرار محلية؟",
      "evidence": "README مختصر وتشغيل واختبارات موثقة مع خطوات تعافٍ، وPR يمرّ CI.",
      "sessionScope": "تقدير محتوى الجلسة: 120 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مرجع الإعداد؛ لا تنفذ نشرًا في هذا التدريب.",
        "إعداد عبر environment."
      ],
      "problems": [
        "تمرين hash set بسيط."
      ]
    },
    "design.domain": {
      "goal": "استخراج الكيانات والقواعد من وصف منتج دون ربطها بقاعدة البيانات.",
      "learn": "اقرأ وصف الحجوزات وحدد actors, resource, slot, booking, states وinvariants؛ Clean Code 1: لماذا الجودة مهمة.",
      "apply": "ارسم state transitions للحجز واكتب قواعد منع الحجز المزدوج والإلغاء.",
      "recall": "أي قواعد تبقى صحيحة مهما كان endpoint؟",
      "evidence": "نموذج يحدد مالك كل قاعدة وحالات غير صالحة.",
      "sessionScope": "تقدير محتوى الجلسة: 135 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "تكلفة الكود السيئ ومعنى الجودة.",
        "اقرأه لتميز نموذج المجال عن persistence."
      ],
      "problems": []
    },
    "design.cc.names": {
      "goal": "اجعل الأسماء تروي نية الكود.",
      "learn": "Clean Code 2: أسماء تكشف النية، تجنب التضليل، تمييز مفيد، أسماء قابلة للنطق والبحث.",
      "apply": "أعد تسمية 15 متغيرًا ودالة في ملف حجوزات واقعي، واكتب قاموس مصطلحات المجال.",
      "recall": "ما الاسم الذي يخبرني بما لا يخبره التعليق؟",
      "evidence": "قاموس مصطلحات من 10 كلمات وdiff إعادة تسمية يمر بالاختبارات.",
      "sessionScope": "تقدير محتوى الجلسة: 120 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "قواعد التسمية."
      ],
      "problems": [
        "مراجعة binary search على شرط"
      ]
    },
    "design.strategy": {
      "goal": "عزل سياسة متغيرة حين يكون لها أكثر من تطبيق حقيقي.",
      "learn": "HFDP 1: Strategy، composition مقابل الوراثة، مبدأ تغليف ما يتغير.",
      "apply": "اعزل سياسة التسعير أو إتاحة الموارد في الحجز إلى strategies؛ لا تنشئ interfaces احتياطية.",
      "recall": "أي نوع تغير يبرر الحد؟ ما كلفة abstraction؟",
      "evidence": "اختباران لسياسات مختلفة دون شرط متشعب مركزي.",
      "sessionScope": "تقدير محتوى الجلسة: 140 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "Strategy وأول مبادئ التصميم. (القراءة الأساسية للجلسة)",
        "مخطط مصور. (مرجع ثانٍ مصور)"
      ],
      "problems": [
        "اختيار خوارزمية حسب بنية البيانات (فكرة strategy)."
      ]
    },
    "design.cc.functions": {
      "goal": "اكتب دوال صغيرة تفعل شيئًا واحدًا.",
      "learn": "Clean Code 3: حجم الدالة، شيء واحد، مستوى تجريد واحد، عدد الوسائط، الآثار الجانبية، command-query separation.",
      "apply": "قسّم دالة حجز طويلة إلى دوال بمستوى تجريد واحد ثم قارن القراءة.",
      "recall": "كيف أعرف أن الدالة تفعل أكثر من شيء؟",
      "evidence": "قبل/بعد للدالة، واختبارات تمر دون تعديل.",
      "sessionScope": "تقدير محتوى الجلسة: 130 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "قواعد الدوال."
      ],
      "problems": [
        "دالة صغيرة بنية واضحة وحالات حدّية."
      ]
    },
    "design.observer": {
      "goal": "فصل الحدث عن المستجيبين له.",
      "learn": "HFDP 2: Observer، push مقابل pull؛ ربطه بـ Laravel events/listeners.",
      "apply": "أطلق حدث BookingConfirmed بمستمعين (إشعار، تقويم)، واختبر كل مستمع بمفرده.",
      "recall": "متى يصبح observer مخفيًا يصعب تتبعه؟",
      "evidence": "حدث ومستمعان واختبار يثبت أن فشل أحدهما لا يوقف الآخر.",
      "sessionScope": "تقدير محتوى الجلسة: 135 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "Observer. (القراءة الأساسية للجلسة)",
        "مرجع events/listeners.",
        "مخطط مصور. (مرجع ثانٍ مصور)"
      ],
      "problems": [
        "تمرين دمج مؤشرين."
      ]
    },
    "design.cc.comments": {
      "goal": "اجعل الكود يشرح نفسه واحتفظ بالتعليقات المفيدة فقط.",
      "learn": "Clean Code 4–5: تعليقات جيدة وسيئة، vertical/horizontal formatting، قواعد الفريق.",
      "apply": "احذف أو حوّل 10 تعليقات إلى أسماء/دوال، وأبقِ تعليقات النية فقط.",
      "recall": "متى يكون التعليق ضروريًا؟",
      "evidence": "diff يبيّن إزالة التعليقات الزائدة مع بقاء الفهم.",
      "sessionScope": "تقدير محتوى الجلسة: 120 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "تعليقات وتنسيق."
      ],
      "problems": [
        "تمرين تنسيق نصوص."
      ]
    },
    "design.decorator": {
      "goal": "أضف سلوكًا بالتركيب دون تضخم الوراثة.",
      "learn": "HFDP 3: Decorator، open-closed، الفرق عن الوراثة.",
      "apply": "ابنِ decorators لسعر الحجز (خصم، ضريبة، رسوم) وقارنها بشروط if متراكمة.",
      "recall": "متى يكون decorator أثقل من الحاجة؟",
      "evidence": "ثلاث decorators قابلة للتركيب باختبار لترتيب مختلف.",
      "sessionScope": "تقدير محتوى الجلسة: 135 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "Decorator. (القراءة الأساسية للجلسة)",
        "مخطط مصور. (مرجع ثانٍ مصور)"
      ],
      "problems": [
        "stack يزيل عناصر متقابلة (فكرة التراكم)."
      ]
    },
    "design.review1": {
      "goal": "قارن الأنماط الثلاثة بحسب نوع التغير الذي تعالجه.",
      "learn": "أعد قراءة ملاحظاتك عن HFDP 1–3 وClean Code 2–5.",
      "apply": "اكتب جدولًا: مشكلة/نمط/كلفة/بديل أبسط، وطبقه على 3 مواضع في كود الحجز.",
      "recall": "متى أفضل if بسيطًا على نمط؟",
      "evidence": "جدول مقارنة وقرار موثق لكل موضع.",
      "sessionScope": "تقدير محتوى الجلسة: 120 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مراجعة انتقائية. (القراءة الأساسية للجلسة)"
      ],
      "problems": [
        "مراجعة two pointers على نصين"
      ]
    },
    "design.creation": {
      "goal": "فصل إنشاء الاعتمادات عن استعمالها عند وجود كلفة أو بدائل.",
      "learn": "HFDP 4: Factory Method وAbstract Factory وdependency inversion؛ Laravel service container؛ مع Singleton (HFDP 5: لماذا تضر الـ globals بالاختبار، وlazy initialization آمن للـ threads) وBuilder كأنماط متكررة في المقابلات.",
      "apply": "اختبر خدمة الحجز عبر fake notifier/repository من غير قاعدة بيانات حية.",
      "recall": "كيف يحسن injection الاختبار؟ متى يصير factory عبئًا؟",
      "evidence": "اختبار unit سريع لا يعتمد على خدمة خارجية.",
      "sessionScope": "تقدير محتوى الجلسة: 170 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "Factory وdependency inversion. (القراءة الأساسية للجلسة)",
        "Singleton: النسخة الكلاسيكية والمتزامنة والمبكرة، ولماذا يضر بالاختبار.",
        "حقن الاعتماد في Laravel.",
        "مخطط مصور. (مرجع ثانٍ مصور)",
        "Singleton ومخاطره في الاختبار والـ threads.",
        "بناء الكائنات المعقدة خطوة بخطوة."
      ],
      "problems": [
        "مراجعة تجريد خوارزمي."
      ]
    },
    "design.cc.objects": {
      "goal": "ميّز الكائن (سلوك) عن بنية البيانات (قيم).",
      "learn": "Clean Code 6: data abstraction، قانون Demeter، DTO وActive Record.",
      "apply": "راجع نموذجي Booking وSlot: أين يظهر train wreck؟ أعد توزيع المسؤوليات.",
      "recall": "متى أستخدم DTO وليس كائنًا غنيًا؟",
      "evidence": "قائمة انتهاكات Demeter وإصلاح واحد على الأقل بالاختبارات.",
      "sessionScope": "تقدير محتوى الجلسة: 130 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "تجريد البيانات."
      ],
      "problems": [
        "إعادة ترتيب بنية مع الحفاظ على المحتوى."
      ]
    },
    "design.singleton": {
      "goal": "افهم Singleton وبدائله (container).",
      "learn": "HFDP 5: Singleton، مشاكل الحالة العامة والاختبار، بدائل service container.",
      "apply": "ابحث عن global state في الحجز واستبدله بحقن اعتماد يُسجَّل كـ singleton في container.",
      "recall": "لماذا يضر global state بالاختبار؟",
      "evidence": "اختبار كان يتأثر بترتيب التشغيل صار مستقلًا.",
      "sessionScope": "تقدير محتوى الجلسة: 125 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "Singleton. (القراءة الأساسية للجلسة)",
        "ملاحظات النقد. (مرجع ثانٍ مصور)"
      ],
      "problems": [
        "تتبع حالة ثابتة قليلة."
      ]
    },
    "design.command": {
      "goal": "غلّف الطلب كعملية قابلة للتنفيذ والتراجع والطابور.",
      "learn": "HFDP 6: Command، undo، queue؛ Laravel jobs كتطبيق.",
      "apply": "نفذ CancelBooking كـ command مع undo (استرجاع slot) أو كـ job، واختبر التنفيذ والتراجع.",
      "recall": "متى أحتاج command وليس استدعاء دالة؟",
      "evidence": "اختبار تنفيذ ثم undo يعيد الحالة نفسها.",
      "sessionScope": "تقدير محتوى الجلسة: 135 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "Command. (القراءة الأساسية للجلسة)",
        "jobs كـ commands.",
        "مخطط مصور. (مرجع ثانٍ مصور)"
      ],
      "problems": [
        "تنفيذ عمليات واجهة معرّفة بترتيب محدد."
      ]
    },
    "design.cc.errors": {
      "goal": "تعامل مع الأخطاء والتبعيات الخارجية بحدود واضحة.",
      "learn": "Clean Code 7–8: exceptions بدل codes، لا ترجع null، wrapping مكتبات خارجية، boundary tests.",
      "apply": "غلّف عميل خدمة خارجية، واستبدل null returns في الحجز بـ exceptions أو Result.",
      "recall": "لماذا لا أمرر null؟ أين أضع حد المكتبة الخارجية؟",
      "evidence": "استثناءات مجالية مسماة واختبار يغطي مسار الفشل.",
      "sessionScope": "تقدير محتوى الجلسة: 130 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "استثناءات وحدود."
      ],
      "problems": [
        "التعامل مع API خارجي (black box) بحدود واضحة."
      ]
    },
    "design.adapters": {
      "goal": "تطويق API خارجي بواجهة تناسب المجال.",
      "learn": "HFDP 7: Adapter وFacade؛ مبدأ least knowledge؛ Laravel facades كمثال مختلف.",
      "apply": "لف خدمة تقويم أو بريد في adapter؛ اختبر mapping للنجاح والفشل.",
      "recall": "ما الذي تمنعه الطبقة من التسرب إلى المجال؟",
      "evidence": "تغيير fake provider لا يغير قواعد الحجز.",
      "sessionScope": "تقدير محتوى الجلسة: 135 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "Adapter وFacade. (القراءة الأساسية للجلسة)",
        "مخطط مصور. (مرجع ثانٍ مصور)",
        "مخطط مصور. (مرجع ثانٍ مصور)"
      ],
      "problems": [
        "تحويل بين تمثيلين (فكرة adapter)."
      ]
    },
    "design.template": {
      "goal": "ثبّت هيكل خوارزمية واترك خطواتها متغيرة.",
      "learn": "HFDP 8: Template Method، hooks، Hollywood principle، مقارنته بـ strategy.",
      "apply": "وحّد تدفق التأكيد في أنواع حجز مختلفة بـ template method واشرح لماذا ليس strategy.",
      "recall": "متى يفضّل strategy على template؟",
      "evidence": "اختباران لنوعين يمرّان من الهيكل نفسه.",
      "sessionScope": "تقدير محتوى الجلسة: 130 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "Template Method. (القراءة الأساسية للجلسة)",
        "مخطط مصور. (مرجع ثانٍ مصور)"
      ],
      "problems": [
        "خوارزمية ثابتة بخطوات واضحة."
      ]
    },
    "design.cc.tests": {
      "goal": "اكتب tests وclasses صغيرة متماسكة.",
      "learn": "Clean Code 9–10: F.I.R.S.T، تنظيم classes، single responsibility، cohesion.",
      "apply": "قسّم class حجوزات كبيرًا بحسب المسؤولية، واكتب اختبارًا لكل مسؤولية.",
      "recall": "ما علامات class بأكثر من سبب للتغير؟",
      "evidence": "قبل/بعد للـ class وتغطية اختبارات للمسؤوليات الجديدة.",
      "sessionScope": "تقدير محتوى الجلسة: 130 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "اختبارات وclasses."
      ],
      "problems": [
        "عدّ حدود بتماسك حلقة واحدة."
      ]
    },
    "design.iterator": {
      "goal": "اجتز هياكل وتسلسلات دون كشف بنيتها.",
      "learn": "HFDP 9: Iterator وComposite؛ مجموعات Laravel وgenerators في PHP.",
      "apply": "ابنِ composite لحزم حجز (حجز مفرد/مجموعة) واجتزها بـ iterator/generator.",
      "recall": "متى يصبح composite تعقيدًا زائدًا؟",
      "evidence": "اختبار يجمع السعر لمجموعة متداخلة بالطريقة نفسها كحجز مفرد.",
      "sessionScope": "تقدير محتوى الجلسة: 135 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "Iterator وComposite. (القراءة الأساسية للجلسة)",
        "مخطط مصور. (مرجع ثانٍ مصور)",
        "مخطط مصور. (مرجع ثانٍ مصور)"
      ],
      "problems": [
        "مراجعة inorder بمكدس (iterator)"
      ]
    },
    "design.state": {
      "goal": "اجعل سلوك الحجز يتبع حالته دون شروط متشعبة.",
      "learn": "HFDP 10: State، مقارنة مع strategy، state machine.",
      "apply": "حوّل حالات الحجز (pending/confirmed/cancelled) إلى state objects أو enum مع انتقالات محكومة.",
      "recall": "متى يكفي enum مع match؟",
      "evidence": "اختبارات انتقالات صالحة وغير صالحة.",
      "sessionScope": "تقدير محتوى الجلسة: 135 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "State. (القراءة الأساسية للجلسة)",
        "مخطط مصور. (مرجع ثانٍ مصور)"
      ],
      "problems": [
        "تتبع حالة على المستويات."
      ]
    },
    "design.review2": {
      "goal": "ثبّت الأنماط الثمانية وقيّم الحاجة الفعلية لكل منها.",
      "learn": "أعد قراءة ملاحظات HFDP 4–10 وClean Code 6–10.",
      "apply": "ارسم خريطة الأنماط المستخدمة فعليًا في كود الحجز وما يمكن إزالته.",
      "recall": "أي نمط وضعته قبل الحاجة؟",
      "evidence": "خريطة أنماط وقرار إبقاء/إزالة لكل نمط.",
      "sessionScope": "تقدير محتوى الجلسة: 120 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مراجعة انتقائية. (القراءة الأساسية للجلسة)"
      ],
      "problems": [
        "مراجعة greedy مع عدّ بخريطة مرتبة"
      ]
    },
    "design.proxy": {
      "goal": "تحكم بالوصول أو التحميل أو التخزين المؤقت خلف واجهة واحدة.",
      "learn": "HFDP 11: Proxy أنواعه (virtual/protection/remote)؛ caching proxy.",
      "apply": "أضف caching proxy لاستعلام إتاحة المواعيد واختبر hit وmiss وإبطال الكاش.",
      "recall": "ما الفرق بين proxy وdecorator؟",
      "evidence": "اختبار يثبت ضربة كاش وإبطال بعد حجز جديد.",
      "sessionScope": "تقدير محتوى الجلسة: 135 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "Proxy. (القراءة الأساسية للجلسة)",
        "مخطط مصور. (مرجع ثانٍ مصور)",
        "مرجع التخزين المؤقت."
      ],
      "problems": [
        "بحث مع حدود دقيقة."
      ]
    },
    "design.compound": {
      "goal": "افهم كيف تتعاون الأنماط في بنية MVC.",
      "learn": "HFDP 12: Compound patterns وMVC (strategy+observer+composite)؛ ربطه بـ Laravel MVC.",
      "apply": "ارسم تدفق طلب حجز عبر route/controller/service/model/view وحدّد الأنماط المستعملة.",
      "recall": "أي نمط يعمل داخل Laravel دون أن أكتبه؟",
      "evidence": "مخطط تدفق بتحديد 4 أنماط حاضرة في الإطار.",
      "sessionScope": "تقدير محتوى الجلسة: 135 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "Compound patterns وMVC. (القراءة الأساسية للجلسة)",
        "قراءة بنية Laravel."
      ],
      "problems": [
        "نموذج مجال تداخل المواعيد (قاعدة الحجز)."
      ]
    },
    "design.solid.srp": {
      "goal": "طبّق مسؤولية واحدة ومفتوح للتوسعة مغلق للتعديل.",
      "learn": "SRP وOCP بأمثلة PHP؛ ربط Clean Code 10 بـ SRP وHFDP strategy/decorator بـ OCP.",
      "apply": "اعثر على class ينتهك SRP في الحجز، قسّمه، وأضف سلوكًا جديدًا دون تعديل الكود القديم.",
      "recall": "ما المقصود بـ سبب واحد للتغيير؟",
      "evidence": "قبل/بعد مع إضافة ميزة بلا تعديل الأصل.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مبدأ المسؤولية الواحدة.",
        "تركيب الأجزاء.",
        "عرض موجز لمبادئ SOLID الخمسة مع أمثلة."
      ],
      "problems": [
        "تمرين يحتاج تقسيم مسؤوليات داخل الحل."
      ]
    },
    "design.solid.lsp": {
      "goal": "اضمن بدائل صالحة وواجهات صغيرة وتبعية للتجريد.",
      "learn": "LSP (الأنواع الفرعية تحافظ على عقد الأب: لا precondition أقوى ولا postcondition أضعف؛ فخ Square/Rectangle)، وISP، وDIP (الاعتماد على abstractions؛ وهو غير dependency injection)؛ وربط DIP بـ bindings في Laravel container وواجهة مزود الإشعارات.",
      "apply": "راجع interface كبيرة وقسّمها، وتأكد أن fake provider يحقق العقد نفسه (اختبار عقد).",
      "recall": "ما علامة انتهاك LSP؟",
      "evidence": "اختبار عقد مشترك يمر على التطبيق الحقيقي والـ fake.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "تبعيات وحدود.",
        "ربط التجريد بالتنفيذ.",
        "عرض موجز لمبادئ SOLID الخمسة مع أمثلة."
      ],
      "problems": [
        "مراجعة sliding window متغيرة"
      ]
    },
    "design.cc.systems": {
      "goal": "افصل البناء عن الاستخدام وابقِ التصميم ناشئًا ومبسطًا.",
      "learn": "Clean Code 11–12: separation of construction, DI, قواعد Kent Beck للتصميم البسيط.",
      "apply": "طبّق قواعد التصميم البسيط على module الحجز: tests pass، no duplication، expressive، minimal.",
      "recall": "ما ترتيب أولويات قواعد التصميم البسيط؟",
      "evidence": "قائمة قبل/بعد بأربع قواعد وتغيير صغير بالاختبارات.",
      "sessionScope": "تقدير محتوى الجلسة: 130 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "بنية النظام والتصميم الناشئ."
      ],
      "problems": [
        "مراجعة عدّ التكرار بـ hash"
      ]
    },
    "design.refactor": {
      "goal": "تحسين بنية صغيرة مع إبقاء السلوك مثبتًا باختبارات.",
      "learn": "Clean Code 7–11 مراجعة، وRefactoring Guru: code smells وtechniques الأساسية (extract method، move method).",
      "apply": "نفذ refactor على endpoint: سجّل السبب والاختبارات وخطوة rollback.",
      "recall": "هل التغيير بنيوي أم وظيفي؟ كيف تثبت عدم تغير السلوك؟",
      "evidence": "Diff صغير، اختبارات قبل/بعد، وشرح tradeoff.",
      "sessionScope": "تقدير محتوى الجلسة: 135 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مرجع تطبيقي لمراجعة الحدود والاختبارات.",
        "قائمة الروائح وكيف تُكتشف."
      ],
      "problems": [
        "مراجعة bit manipulation والتوليد"
      ]
    },
    "design.refactor.patterns": {
      "goal": "اعرف متى يقود الـ smell إلى نمط ومتى لا.",
      "learn": "Refactoring Guru: techniques (replace conditional with polymorphism، extract class، introduce parameter object)، والعكس: إزالة نمط غير لازم.",
      "apply": "خذ switch متشعبًا في الحجز، ثبّته باختبارات، ثم أعد هيكلته إلى strategy أو state، أو برر عدم فعل ذلك.",
      "recall": "كيف أتجنب over-engineering أثناء refactor؟",
      "evidence": "سلسلة commits صغيرة، كل واحد أخضر، مع قرار مكتوب.",
      "sessionScope": "تقدير محتوى الجلسة: 135 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "قائمة technique وأمثلتها.",
        "ربط الروائح بالحلول."
      ],
      "problems": [
        "مراجعة bit manipulation وتحويل الأساس"
      ]
    },
    "design.booking": {
      "goal": "اجمع المجال والأنماط والمبادئ في نموذج متماسك.",
      "learn": "راجع ملاحظاتك: invariants، state، policies، adapters، events؛ اختر الأنماط المبررة فقط.",
      "apply": "ارسم class/sequence diagram لنموذج الحجز النهائي وعلّق على كل نمط: لماذا هنا؟ ما البديل الأبسط؟",
      "recall": "أي جزء سيكسر أولًا إذا تغير المتطلب؟",
      "evidence": "مخطط نهائي وقائمة 5 قرارات بتكلفة كل واحد.",
      "sessionScope": "تقدير محتوى الجلسة: 140 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مراجعة الخريطة العامة. (القراءة الأساسية للجلسة)",
        "مراجعة مبادئ الجودة."
      ],
      "problems": [
        "مراجعة مسح نص بحالات حدية"
      ]
    },
    "design.booking.review": {
      "goal": "راجع تصميمك كأنك تراه أول مرة.",
      "learn": "قائمة مراجعة: مسؤوليات، أسماء، أخطاء، اختبارات، قابلية التوسع.",
      "apply": "اكتب 3 ملاحظات قابلة للتنفيذ على نموذجك ونفذ واحدة منها بـ commit صغير.",
      "recall": "ما القرار الذي ستغيره لو زاد الاستخدام عشرة أضعاف؟",
      "evidence": "ثلاث ملاحظات ملموسة وcommit ينفذ واحدة.",
      "sessionScope": "تقدير محتوى الجلسة: 125 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "قائمة مراجعة جودة."
      ],
      "problems": [
        "مراجعة sliding window بنوعين"
      ]
    },
    "design.review": {
      "goal": "مقارنة تصميمين واختيار الأقل تعقيدًا الذي يحقق المتطلبات.",
      "learn": "أعد قراءة ملاحظات HFDP المختارة وClean Code 2–4؛ اكتب فرضيات التغيير.",
      "apply": "راجع feature حجز كأنك مراجع: مسؤوليات، أسماء، أخطاء، اختبارات، توسع.",
      "recall": "أي قرار تصميمي في مشروعك أقل مرونة أمام تغيير الاستخدام، وما نمط بديل مبرر؟",
      "evidence": "مراجعة مكتوبة بثلاث ملاحظات قابلة للتنفيذ وقرار تصميم واحد مبرر.",
      "sessionScope": "تقدير محتوى الجلسة: 120 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مراجعة انتقائية للفصول ذات الصلة. (القراءة الأساسية للجلسة)"
      ],
      "problems": [
        "مراجعة inorder على BST"
      ]
    },
    "sys.sql": {
      "goal": "اختيار نوع join الصحيح وقراءة نتيجته دون تكرار صفوف غير متوقع.",
      "learn": "راجع INNER/LEFT/RIGHT/FULL join وCROSS join وself join؛ ولماذا يضاعف join واحد-إلى-كثير الصفوف. Use The Index, Luke فصل Join: nested loops وhash join وsort-merge.",
      "apply": "اكتب 5 استعلامات join على جداول resources/slots/bookings لمشروع الحجز؛ كل استعلام يجيب سؤالًا مختلفًا (أحجز مورد؟ موارد بلا حجوزات؟).",
      "recall": "متى يعيد LEFT JOIN صفوفًا بـ NULL؟ ما الفرق بين شرط ON وشرط WHERE في LEFT JOIN؟",
      "evidence": "خمسة استعلامات صحيحة مع نتيجة متوقعة مكتوبة لكل منها واختبار على بيانات صغيرة.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "خوارزميات join وأثر الفهارس عليها.",
        "مرجع صياغة join في MySQL.",
        "تدريب مباشر على joins قبل الانتقال للجلسة التالية."
      ],
      "problems": [
        "LEFT JOIN أساسي يحافظ على الصفوف غير المطابقة.",
        "LEFT JOIN مع شرط NULL."
      ]
    },
    "sys.sql.agg": {
      "goal": "التمييز بين التجميع الذي يطوي الصفوف والـ window function التي تحافظ عليها.",
      "learn": "راجع GROUP BY/HAVING وCOUNT(DISTINCT)؛ ثم window functions: ROW_NUMBER وRANK وDENSE_RANK وLAG/LEAD وSUM() OVER (PARTITION BY ... ORDER BY ...). Use The Index, Luke فصل Sorting/Grouping.",
      "apply": "اكتب تقرير \"أكثر 3 حجوزات لكل مورد\" و\"الفارق الزمني بين حجزين متتاليين\" باستخدام window functions.",
      "recall": "لماذا لا يُسمح بعمود غير مجمّع في SELECT مع GROUP BY؟ متى يختلف RANK عن DENSE_RANK؟",
      "evidence": "تقريران يعملان على بيانات تحتوي تعادلًا، مع شرح مكتوب لاختيار الدالة.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "شرح مختصر ومرئي لـ OVER وPARTITION BY.",
        "كيف يستغل الـ index الفرز والتجميع.",
        "تمارين تجميع وحساب نسب."
      ],
      "problems": [
        "AVG وGROUP BY على مقاييس مشتقة.",
        "تجميع شرطي حسب شهر وبلد."
      ]
    },
    "sys.sql.cte": {
      "goal": "تفكيك استعلام معقد إلى خطوات مقروءة دون أثر أداء غير مقصود.",
      "learn": "راجع scalar/correlated subquery وEXISTS مقابل IN، وWITH ... AS (CTE) وrecursive CTE؛ ولماذا قد يُنفَّذ CTE كـ inline view أو يُخزَّن مؤقتًا (materialized) بحسب المحرك.",
      "apply": "أعد كتابة استعلام \"موارد متاحة اليوم\" بثلاث طرق (correlated subquery، LEFT JOIN ... IS NULL، NOT EXISTS) وقارن النتائج والخطة.",
      "recall": "متى يكون NOT IN خطرًا بوجود NULL؟ ما الذي يميز recursive CTE؟",
      "evidence": "ثلاث صيغ بنتيجة متطابقة وخطط EXPLAIN مسجلة لكل منها.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مرجع CTE وrecursive CTE بمثال.",
        "سلوك CTE في MySQL 8.",
        "استعلامات متعددة الخطوات."
      ],
      "problems": [
        "CTE مع dense_rank لكل قسم.",
        "window بإطار متحرك."
      ]
    },
    "sys.sql.schema": {
      "goal": "تحويل مجال الحجز إلى جداول مطبَّعة مع constraints تحمي الـ invariants.",
      "learn": "راجع 1NF/2NF/3NF، primary/foreign/unique/check constraints، وأنواع الأعمدة (timestamps بمنطقة زمنية، decimals للمال)، ومتى يكون denormalization مقبولًا (قراءة كثيفة/تقارير).",
      "apply": "صمم schema للحجز (resources, slots, bookings, users) مع unique(resource_id, slot_id) وcheck للمدة؛ وثق قرارًا واحدًا بالـ denormalization مع سبب.",
      "recall": "ما anomaly التي يمنعها كل مستوى تطبيع؟ ما invariant يستحق constraint في DB لا في الكود فقط؟",
      "evidence": "ملف migration/DDL يرفض صفوفًا مخالفة، واختبار إدراج مكرر يفشل كما هو مطلوب.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مرجع constraints والأنواع.",
        "كتابة الـ schema في migration مع foreign keys وunique.",
        "قراءة سريعة لعلاقة المفاتيح بالفهارس."
      ],
      "problems": [
        "تفكير علائقي بالقسمة (relational division).",
        "مفتاح مركب وعلاقة بين جدولين."
      ]
    },
    "sys.index.btree": {
      "goal": "شرح كيف يجد B-tree الصف دون مسح الجدول، وما يكلفه في الكتابة.",
      "learn": "فصل Anatomy of an Index: leaf nodes وdoubly linked list وB-tree balancing؛ وفصل The Where Clause: The Equals Operator (primary key و full table scan). اربط بـ clustered/secondary index في InnoDB.",
      "apply": "أنشئ جدول bookings بمليون صف تجريبي؛ قِس lookup بـ id وبعمود غير مفهرس ثم بعد index، وسجّل الأرقام.",
      "recall": "لماذا عمق الشجرة صغير حتى مع ملايين الصفوف؟ ما كلفة index على INSERT/UPDATE؟",
      "evidence": "جدول قياسات قبل/بعد وتفسير مكتوب لسبب الفرق.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "الفصل الأول كاملًا عن بنية الفهرس.",
        "الفرق بين الوصول بالـ PK والبحث بعمود عادي.",
        "clustered وsecondary index في InnoDB."
      ],
      "problems": [
        "self join يستفيد من index على التاريخ."
      ]
    },
    "sys.index.composite": {
      "goal": "اختيار ترتيب أعمدة index مركب بحسب أنماط الاستعلام.",
      "learn": "فصل The Where Clause: Concatenated Keys وRange Conditions وFunctions (function-based) وLIKE filters؛ قاعدة الأعمدة المتساوية أولًا ثم النطاق، ومفهوم selectivity/cardinality.",
      "apply": "أضف index مركبًا (resource_id, starts_at) لقائمة حجوزات بفلتر resource وتاريخ، وجرّب العكس وسجل أثره على الخطة.",
      "recall": "لماذا ترتيب الأعمدة مهم؟ متى يفقد WHERE function(col) إمكانية استخدام index؟",
      "evidence": "قياسان لترتيبين مختلفين وخطة تثبت اختيار الأفضل، مع ملاحظة عن الفلتر الذي لا يستفيد.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "قواعد الفهرس المركب.",
        "نظرة عامة على أنماط WHERE والفهرسة.",
        "مرجع MySQL للفهارس متعددة الأعمدة."
      ],
      "problems": [
        "تجميع بمفتاح مركب (player, date)."
      ]
    },
    "sys.index.explain": {
      "goal": "قراءة خطة EXPLAIN وتحديد scan مقابل seek وسبب اختيار المحسّن.",
      "learn": "EXPLAIN وEXPLAIN ANALYZE: type وkey وrows وfiltered في MySQL، وSeq Scan/Index Scan/Bitmap/Nested Loop في PostgreSQL؛ الفرق بين الخطة المقدّرة والمنفذة. Use The Index, Luke: Performance and Scalability وملحق Execution Plans.",
      "apply": "سجّل خطط EXPLAIN لثلاثة استعلامات من تطبيق الحجز؛ وجد واحدًا يمسح الجدول وأصلحه بـ index أو إعادة صياغة.",
      "recall": "ما معنى rows مقابل actual rows؟ لماذا قد يتجاهل المحسّن index موجودًا؟",
      "evidence": "ثلاث خطط قبل/بعد مع نص يشرح كل عقدة ودليل قياس مستقل.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "شرح تفصيلي لقراءة الخطة والتكلفة.",
        "شرح أعمدة EXPLAIN في MySQL.",
        "ربط الخطة بالفهارس المتاحة."
      ],
      "problems": [
        "window تراكمي؛ فسّر الفرز في الخطة."
      ]
    },
    "sys.index.pagination": {
      "goal": "تنفيذ pagination تتحمل الجداول الكبيرة دون OFFSET مكلف.",
      "learn": "فصل Sorting and Grouping: ORDER BY باستعمال index وتجنب filesort؛ وفصل Partial Results: Top-N queries وPagination Done Right (keyset/seek) مقابل OFFSET.",
      "apply": "نفذ endpoint قائمة الحجوزات بـ keyset pagination على (starts_at, id)، وقارن زمن الصفحة 1 والصفحة 5000 مع OFFSET.",
      "recall": "لماذا يزداد OFFSET بطءًا؟ ما عيب keyset (القفز لصفحة عشوائية)؟",
      "evidence": "قياسات الصفحة 1 والصفحة 5000 للطريقتين، واختبار يؤكد عدم تكرار أو فقد صفوف أثناء إدراج جديد.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "فصل النتائج الجزئية وTop-N وpagination.",
        "ORDER BY مع index.",
        "cursor pagination في Laravel."
      ],
      "problems": [
        "LIMIT/OFFSET بحدود صحيحة."
      ]
    },
    "sys.review.sql": {
      "goal": "التأكد من أن joins وwindow وCTE وschema وindex وEXPLAIN تعمل معًا في مسار حجز واحد.",
      "learn": "راجع ملاحظاتك عن الجلسات 1–8، وأعد قراءة ما أخطأت فيه فقط؛ لا مادة جديدة.",
      "apply": "ابنِ استعلام \"قائمة حجوزات المورد مع الصفحة التالية والإجمالي\" ثم حسّنه بـ index واحد مبرَّر وخطة EXPLAIN قبل/بعد.",
      "recall": "اشرح لشخص آخر لماذا اخترت ترتيب أعمدة الـ index وما الاستعلام الذي يتضرر منه.",
      "evidence": "استعلام نهائي مع خطة مسجلة، وجدول بأخطاء المراجعة وما تعلمته منها.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "تأكد من فهمك لبنية الفهرس قبل متابعة المعاملات.",
        "مراجعة مسائل SQL التي أخطأت فيها."
      ],
      "problems": [
        "window/self join للتتابع.",
        "DENSE_RANK وفرز."
      ]
    },
    "sys.transactions": {
      "goal": "تحديد حدود transaction اللازمة لحفظ invariants.",
      "learn": "ACID: atomicity وconsistency وisolation وdurability؛ BEGIN/COMMIT/ROLLBACK وsavepoints؛ WAL وfsync (durability)؛ DDIA 1st ed. الفصل 7 (The Slippery Concept of a Transaction).",
      "apply": "نفذ حجزًا داخل DB::transaction يخصم رصيد/سعة ويُدرج الحجز؛ اختبر فشلًا في منتصف التنفيذ والتحقق من rollback كامل.",
      "recall": "ما الذي يضمنه atomicity وما الذي لا يضمنه؟ ما الذي يعنيه consistency في ACID حقًا؟",
      "evidence": "اختبار rollback يثبت عدم بقاء أثر جزئي، وخريطة تحدد الكتابات داخل وخارج transaction.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "تعريف ACID وما يُبالغ فيه.",
        "مرجع API للمعاملات المستخدمة في التطبيق.",
        "سلوك autocommit وحدود المعاملة."
      ],
      "problems": [
        "مراجعة bit manipulation"
      ]
    },
    "sys.tx.isolation": {
      "goal": "تسمية anomaly (dirty read, non-repeatable read, phantom, lost update, write skew) وربطها بمستوى العزل.",
      "learn": "DDIA 1st ed. الفصل 7 (Weak Isolation Levels: read committed، snapshot isolation/MVCC، preventing lost updates، write skew وphantoms)؛ وثائق MySQL InnoDB isolation وPostgreSQL Transaction Isolation. فرق المحركات: REPEATABLE READ في PostgreSQL هو snapshot isolation ويُفشل التحديث المتزامن المتعارض بخطأ serialization، أما في InnoDB فقد يمر lost update من نمط قراءة ثم كتابة ما لم تقفل الصف أو تستخدم UPDATE ذريًا.",
      "apply": "اكتب جلستي SQL يدويتين تُظهران lost update وnon-repeatable read على REPEATABLE READ/READ COMMITTED، وسجل النتيجة لكل مستوى.",
      "recall": "ما الفرق بين snapshot isolation وserializable؟ لماذا write skew لا تمنعه snapshot isolation؟",
      "evidence": "جدول: anomaly × مستوى عزل × النتيجة الفعلية، مع سكربتات SQL قابلة لإعادة التشغيل.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "السلوك الفعلي في MySQL InnoDB.",
        "تعريف anomalies وجدول الضمانات في PostgreSQL.",
        "شرح مفصّل لكل anomaly بأمثلة."
      ],
      "problems": [
        "مراجعة عكس جزء من linked list"
      ]
    },
    "sys.concurrency": {
      "goal": "منع lost update وdouble booking باستخدام row locks أو version column.",
      "learn": "SELECT ... FOR UPDATE وFOR SHARE وlock scope (row/gap/next-key في InnoDB)؛ optimistic locking بعمود version؛ unique constraint كخط دفاع؛ DDIA 1st ed. الفصل 7 (Preventing Lost Updates).",
      "apply": "نفذ حجز slot بنسختين: pessimistic (lockForUpdate) وoptimistic (version)؛ اكتب اختبار تنافس بـ 20 طلبًا متزامنًا على slot واحد.",
      "recall": "متى يفيد lockForUpdate ومتى يسبب انتظارًا؟ ما الذي يحدث إذا لم يوجد الصف (gap lock)؟",
      "evidence": "الاختبار ينتج حجزًا واحدًا فقط عبر 20 تشغيلًا متتاليًا للطريقتين.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "FOR UPDATE وFOR SHARE في InnoDB.",
        "مرجع أنواع الأقفال في PostgreSQL.",
        "sharedLock وlockForUpdate في Laravel."
      ],
      "problems": [
        "مراجعة linked list: الطول ثم إعادة الوصل"
      ]
    },
    "sys.tx.deadlock": {
      "goal": "تحليل ترتيب الأقفال وكتابة مسار تعافٍ عند التعارض.",
      "learn": "الشروط الأربعة للـ deadlock (mutual exclusion, hold-and-wait, no preemption, circular wait)؛ ترتيب ثابت للأقفال؛ كشف deadlock في المحرك وSHOW ENGINE INNODB STATUS؛ retry محدود مع backoff؛ DB::transaction(..., attempts). مراجعة مادة Cambridge عن deadlock عند الحاجة.",
      "apply": "أنتج deadlock عمدًا بحجزين متبادلين على موردين، ثم أصلحه بترتيب ثابت للأقفال وretry محدود يسجل المحاولات.",
      "recall": "ما الذي يكسر الانتظار الدائري؟ لماذا يجب أن يكون retry محدودًا ومعه jitter؟",
      "evidence": "اختبار تزامن متكرر (50 تشغيلًا) بلا double booking وبلا deadlock غير معالج، وسجل retry.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "كيف يكتشف InnoDB ويحلل deadlock.",
        "معامل attempts لإعادة المحاولة عند deadlock.",
        "مراجعة نظرية deadlock عند الحاجة."
      ],
      "problems": [
        "مراجعة linked list بمؤشرين"
      ]
    },
    "sys.capacity": {
      "goal": "فهم process وaddress space وسبب تمييز CPU wait عن I/O wait عند تشخيص البطء.",
      "learn": "OSTEP الفصل 4 (The Abstraction: The Process) والفصل 13 (The Abstraction: Address Spaces) والفصل 14 (Memory API: malloc/free وأخطاؤه)؛ حالات العملية (running/ready/blocked) وstack/heap.",
      "apply": "قِس endpoint محليًا بأداة (ab/wrk/hey)، وفرّق بين زمن CPU وزمن انتظار DB باستخدام top/ps ولوج الاستعلامات؛ اكتب خطة dashboard/logs للتشخيص.",
      "recall": "أي قياس يميز CPU عن DB wait؟ متى تزيد workers الحمل بدل تخفيفه؟",
      "evidence": "تقرير baseline محلي وتغيير واحد مع مقارنة صحيحة، وجدول states لعملية PHP-FPM أو worker.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "الفصول المحددة عن العمليات والذاكرة.",
        "نموذج العمليات في خدمة PHP يطابق ما تقرؤه."
      ],
      "problems": [
        "مراجعة linked list مع dummy node"
      ]
    },
    "sys.os.threads": {
      "goal": "شرح لماذا نحتاج threads وما يشاركه كل thread وما لا يشاركه، وكيف يظهر race.",
      "learn": "OSTEP الفصل 26 (Concurrency: An Introduction: thread vs process, shared data، race condition، critical section، atomicity) والفصل 27 (Thread API: create/join، locks، condition variables).",
      "apply": "اكتب برنامج C++ بخيطين (std::thread) يزيدان عدّادًا مشتركًا مليون مرة؛ سجل النتيجة الخاطئة ثم أصلحها بـ mutex، وقِس الفرق.",
      "recall": "ما race condition ولماذا count++ ليست atomic؟ ما الفرق بين process وthread؟",
      "evidence": "برنامج يعطي نتيجة متوقعة في 100 تشغيل، ورسم يبين تداخل التعليمات الذي أنتج الخطأ.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "قراءة الفصلين مع تشغيل أمثلتهما.",
        "مرجع C++ لإنشاء الخيوط وانضمامها."
      ],
      "problems": [
        "مراجعة two pointers على نص"
      ]
    },
    "sys.os.locks": {
      "goal": "تقييم قفل بالمعايير: mutual exclusion وfairness وperformance، وفهم spin مقابل sleep.",
      "learn": "OSTEP الفصل 28 (Locks: test-and-set، compare-and-swap، ticket lock، futex) والفصل 29 (Lock-based Concurrent Data Structures: counters، queues، hash tables).",
      "apply": "نفذ spin lock بـ std::atomic وقارنه بـ std::mutex على 4 خيوط؛ ثم اكتب counter بمستويات قفل مختلفة وقِس القابلية للتوسع.",
      "recall": "لماذا spin lock قد يضيع CPU؟ ما أثر قفل واحد كبير مقابل أقفال دقيقة؟",
      "evidence": "جدول قياس زمن لثلاث تنفيذات وتفسير مكتوب لأيها يتوسع ولماذا.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "من test-and-set إلى futex ثم البنى المقفلة.",
        "compare_exchange وatomic للتجربة."
      ],
      "problems": [
        "مراجعة two pointers بالكتابة في المكان"
      ]
    },
    "sys.os.cv": {
      "goal": "استعمال condition variable لانتظار شرط بدل busy waiting.",
      "learn": "OSTEP الفصل 30 (Condition Variables: wait/signal، while بدل if، producer/consumer مع buffer محدود، covering conditions).",
      "apply": "نفذ producer/consumer لطابور محدود بـ std::condition_variable؛ اكتب اختبارًا يكشف الخطأ حين تستعمل if بدل while.",
      "recall": "لماذا يُلف wait بحلقة while؟ ماذا يحدث عند missed signal؟",
      "evidence": "الطابور يمر 100 تشغيل بلا deadlock ولا فقد عناصر مع 2 منتجين و2 مستهلكين.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "الفصل كاملًا مع أمثلة producer/consumer.",
        "واجهة C++ وwait مع predicate."
      ],
      "problems": [
        "مؤشرات وشرط حد."
      ]
    },
    "sys.os.sema": {
      "goal": "استخدام semaphore كقفل وكـ ordering primitive وفهم علاقته بالـ condition variable.",
      "learn": "OSTEP الفصل 31 (Semaphores: binary semaphore، ordering، producer/consumer، reader-writer lock، dining philosophers، بناء semaphore من locks وcvs).",
      "apply": "حلّ مسألة reader-writer أو dining philosophers بـ semaphores في C++20 (std::counting_semaphore)؛ وثق شرط عدم الجوع.",
      "recall": "متى تختار semaphore على mutex+cv؟ ما خطر reader-writer lock (starvation)؟",
      "evidence": "تشغيل 100 مرة بلا deadlock مع تتبّع يثبت أن كل فيلسوف يأكل.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "من binary semaphore إلى dining philosophers.",
        "واجهة C++20 للتنفيذ."
      ],
      "problems": [
        "مراجعة DP على صفوف"
      ]
    },
    "sys.os.bugs": {
      "goal": "تصنيف أخطاء التزامن (atomicity violation, order violation, deadlock) وربطها بمسار الحجز.",
      "learn": "OSTEP الفصل 32 (Common Concurrency Problems: non-deadlock bugs، deadlock: الشروط الأربعة وطرق الوقاية والتجنب والكشف) والفصل 33 (Event-based Concurrency) كنظرة سريعة.",
      "apply": "اكتب 3 أخطاء متعمدة (atomicity/order/deadlock) في برنامج صغير، ثم حلّها واربط كل منها بمشكلة مماثلة في طبقة DB/queue.",
      "recall": "ما الفرق بين atomicity violation وorder violation؟ كيف يتجنب event-based model الأقفال؟",
      "evidence": "ثلاثة أخطاء قابلة لإعادة الإنتاج مع إصلاحاتها وجدول يربط كل خطأ بمكافئه في قاعدة البيانات.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "دراسة الأخطاء الحقيقية في برامج مفتوحة المصدر.",
        "مرجع إضافي للتزامن إن لزم."
      ],
      "problems": [
        "مراجعة معالجة الأرقام رياضيًا"
      ]
    },
    "sys.review.os": {
      "goal": "ربط ما تعلمته عن الأقفال والخيوط بقواعد البيانات والـ queues.",
      "learn": "راجع ملاحظاتك عن المعاملات والقفل والـ deadlocks وفصول OSTEP للتزامن؛ أعد الفصول التي لم تفهمها فقط.",
      "apply": "اشرح بخريطة واحدة كيف يتحول طلبا حجز متزامنان من thread race إلى unique constraint/lock داخل DB؛ وأعد تنفيذ اختبار التنافس على المسار الكامل.",
      "recall": "اشرح بدون ملاحظات: lost update, deadlock, condition variable, وكيف يمنع كل منها double booking.",
      "evidence": "خريطة مكتوبة وتشغيل اختبار التنافس 100 مرة بلا فشل.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "أعد قراءة العناوين وأمثلة الأخطاء.",
        "مراجعة أنواع الأقفال في المحرك."
      ],
      "problems": [
        "مراجعة carry على مصفوفة أرقام",
        "مراجعة DP بذاكرة O(k)"
      ]
    },
    "sys.build.shell": {
      "goal": "بناء shell صغير يشغّل أوامر ويدعم pipes وredirects وbuilt-ins، لتثبيت فهم العمليات وfile descriptors.",
      "learn": "OSTEP الفصل 5 (Process API: fork, exec, wait) والفصل 39 (Files and Directories)؛ فكرة pipe/dup2 وكيف يربط shell stdout لعملية بـ stdin لأخرى؛ معالجة الإشارات (SIGINT) وإعادة جمع العمليات الميتة (zombies).",
      "apply": "milestones: (1) حلقة prompt وقراءة سطر وتقطيعه، (2) fork/execvp/waitpid لأمر بسيط، (3) built-ins: cd وexit وexport وpwd، (4) redirects: > و>> و<، (5) pipes: a | b | c، (6) التعامل مع Ctrl-C دون إنهاء الـ shell. Tests: سكربت يقارن ناتج shell بناتج bash على 15 أمرًا (pipelines وredirects)، ومراجعة الـ fds المفتوحة بـ lsof بعد التنفيذ، وعدم وجود zombies. Stretch: background jobs بـ & مع jobs/fg، أو تاريخ الأوامر، أو الاقتباس والمتغيرات.",
      "recall": "لماذا يجب أن يكون cd built-in؟ ماذا يفعل dup2؟ لماذا نغلق أطراف pipe غير المستخدمة؟",
      "evidence": "مستودع C++ أو C يبني ويمرر سكربت 15 اختبارًا مقارنًا ببash، مع README يشرح كل milestone ونتيجة lsof وغياب zombies.",
      "sessionScope": "تقدير محتوى الجلسة: 180 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "القراءة الأساسية قبل البناء: fork/exec/wait وملفات الواصفات.",
        "شرح مختصر لحلقة shell الأساسية كنقطة بداية.",
        "تحدي بمراحل واختبارات جاهزة؛ بعضه مدفوع، والمحتوى المجاني كافٍ كمرجع.",
        "أفكار مشاريع backend إضافية للتوسع."
      ],
      "problems": []
    },
    "sys.net.tcp": {
      "goal": "فهم طبقات TCP/IP وكيف يعمل socket من الداخل وكتابة client/server بسيط.",
      "learn": "Beej Guide to Network Programming: socket, bind, listen, accept, connect, send, recv؛ TCP مقابل UDP، three-way handshake، flow control وcongestion control بشكل مبسط، وحدود الرسائل (framing) فوق stream.",
      "apply": "اكتب echo server وclient بـ C/C++ بالـ sockets، ثم عدّله ليتعامل مع رسائل مجزأة ويعالج أكثر من عميل بـ select/poll؛ التقط الحزم بـ tcpdump أو Wireshark وحدد SYN/ACK وFIN.",
      "recall": "لماذا لا يحافظ TCP على حدود الرسائل؟ ما الفرق بين listen وaccept؟ ماذا يحدث في TIME_WAIT؟",
      "evidence": "echo server يقبل عدة عملاء مع اختبار رسائل مجزأة، ولقطة حزم موسومة بالـ handshake والإغلاق.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "المرجع الأساسي المجاني لبرمجة sockets بـ C؛ اقرأ الفصول 2–7.",
        "مرجع poll لخدمة عدة عملاء في خيط واحد.",
        "مرجع خيارات TCP وسلوك النواة."
      ],
      "problems": []
    },
    "sys.net.web": {
      "goal": "تتبع طلب ويب كاملًا من الاسم إلى الاتصال المشفر إلى الاستجابة وفهم كل مرحلة وكلفتها.",
      "learn": "DNS (recursive resolver، TTL، سجلات A/CNAME)، HTTP/1.1 مقابل HTTP/2 وHTTP/3 (keep-alive، multiplexing)، حالات الاستجابة والـ headers (cache-control، content-length)، وTLS handshake وشهادات وrole الـ SNI.",
      "apply": "تتبع طلب حقيقي بـ dig وcurl -v وopenssl s_client وسجل زمن كل مرحلة (DNS، TCP، TLS، TTFB)؛ ثم اكتب جدولًا يشرح كيف يقلل keep-alive وcaching كل كلفة.",
      "recall": "ماذا يحدث بين كتابة الرابط ووصول أول byte؟ لماذا TLS 1.3 أسرع؟ متى يُعاد استخدام الاتصال؟",
      "evidence": "تتبع زمني لطلب حقيقي (DNS/TCP/TLS/TTFB) وجدول يشرح تأثير keep-alive وcache-control.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "شرح مصوّر لتسلسل الاستعلامات من resolver إلى authoritative.",
        "مرجع HTTP: methods، headers، caching، connection management.",
        "تفكيك byte-by-byte لـ TLS handshake.",
        "المواصفة الرسمية؛ ستحتاجها لمشروع HTTP server."
      ],
      "problems": []
    },
    "sys.net.scale": {
      "goal": "استخدام أرقام الكمون في التقدير وفهم موازنة الحمل وCDN كأدوات للتحجيم.",
      "learn": "Latency numbers every programmer should know (ذاكرة، SSD، شبكة داخل مركز البيانات وبين القارات)، موازنة L4 مقابل L7، خوارزميات round robin وleast connections وconsistent hashing، health checks، وCDN وcache hierarchy وinvalidation؛ وobject storage (مثل S3) للملفات المرفوعة مع تقديمها عبر CDN واستخدام pre-signed URLs للرفع المباشر.",
      "apply": "احسب زمن طلب يمر بـ CDN ثم LB ثم تطبيق ثم DB بأرقام الكمون، وقارن حالة cache hit وmiss؛ ثم صمم LB بسيطًا (reverse proxy) أو اضبط nginx بخادمين وأسقط أحدهما وراقب health check.",
      "recall": "ما الفرق بين L4 وL7 load balancing؟ متى يضر cache invalidation؟ كم يستغرق round trip عبر قارتين؟",
      "evidence": "جدول زمن طلب بأرقام الكمون لحالتي hit/miss، وتجربة nginx موثقة مع سقوط خادم وتعافيه.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "جدول مرجعي للتقدير السريع في التصميم.",
        "شرح مبسط لخوارزميات وأنواع الموازنة.",
        "كيف يخفض CDN الكمون ويخفف الحمل عن الأصل.",
        "تطبيق الأدوات على مسار تحجيم تدريجي."
      ],
      "problems": []
    },
    "sys.build.http": {
      "goal": "بناء خادم HTTP/1.1 من sockets بدون مكتبات جاهزة يدعم keep-alive وملفات ثابتة وتزامنًا.",
      "learn": "RFC 9112: صيغة request line وheaders وcontent-length وchunked، persistent connections، status codes؛ نماذج التزامن: thread-per-connection، thread pool، أو epoll/kqueue event loop، ومخاطر path traversal.",
      "apply": "milestones: (1) استقبال GET وإرجاع 200 ثابتًا، (2) تحليل request line وheaders بدقة مع 400 للمشوّه، (3) خدمة ملفات ثابتة مع content-type وETag و404، (4) keep-alive مع timeout، (5) concurrency بـ thread pool أو event loop، (6) حماية من ../ وحدود حجم الـ headers. Tests: curl وab/wrk على 100 اتصال متزامن بلا أخطاء، اختبار pipelined requests، اختبار path traversal يعيد 403 أو 404، اختبار request مجزأ على عدة packets. Stretch: دعم POST مع body، أو chunked responses، أو TLS عبر OpenSSL، أو HTTP/2 مبسط.",
      "recall": "كيف تعرف نهاية الـ request؟ متى تغلق الاتصال؟ كيف تمنع قراءة ملفات خارج الجذر؟",
      "evidence": "مستودع يبني ويمرر اختبارات curl/wrk الموثقة، مع قياس طلبات/ثانية قبل وبعد التزامن وREADME بالمفاضلات.",
      "sessionScope": "تقدير محتوى الجلسة: 180 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "المواصفة الرسمية لصيغة الرسائل والاتصالات المستمرة.",
        "مرجع sockets أثناء البناء.",
        "تحدي بمراحل واختبارات؛ بعض المحتوى مدفوع.",
        "أفكار مشاريع backend للتوسع."
      ],
      "problems": []
    },
    "sys.ddia.tradeoffs": {
      "goal": "التفريق بين OLTP وOLAP وبين single-node وdistributed قبل اختيار أداة.",
      "learn": "DDIA 1st ed. الفصل 1 (Thinking About Data Systems؛ Reliability)، والفصل 3 قسم Transaction Processing or Analytics? (OLTP مقابل OLAP وdata warehouses)، ومقدمة Part II (scale up مقابل scale out، shared-nothing، replication مقابل partitioning). قراءة سريعة؛ فصلا الـ trade-offs والأخلاقيات في الطبعة الثانية غير موجودين في ملف PDF عندك.",
      "apply": "صنّف مكونات مشروع الحجز (Laravel/MySQL/Redis/queue) إلى operational/analytical، واكتب سطرين يبرران بقاء النظام على node واحدة الآن.",
      "recall": "متى يبرر distributed system تعقيده؟ ما الفرق بين OLTP وOLAP؟",
      "evidence": "جدول مكونات المشروع بتصنيفها، وقرار مكتوب بحدود الانتقال إلى distributed.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "الفصل الافتتاحي وإطاره.",
        "مدخل نظري اختياري.",
        "مقدمة واضحة في 15 دقيقة تشرح لماذا نلجأ للأنظمة الموزعة ولماذا هي صعبة."
      ],
      "problems": [
        "مراجعة linked list مرتبة بمؤشر واحد"
      ]
    },
    "sys.ddia.requirements": {
      "goal": "قياس الأداء بالـ percentiles وربط reliability/scalability/maintainability بقرارات فعلية.",
      "learn": "DDIA 1st ed. الفصل 1: Reliability (أعطال hardware وأخطاء software وأخطاء بشرية)، Scalability (وصف الحمل بمثال Twitter timeline، وصف الأداء: response time مقابل throughput وpercentiles وtail latency amplification، التعامل مع الحمل)، Maintainability (operability وsimplicity وevolvability). عبّر عن الـ SLO بالـ percentiles.",
      "apply": "احسب p50/p95/p99 لـ endpoint من تشغيل محلي بتجربة حمل؛ حدد SLO واحدًا وأسوأ سيناريو فشل لمسار الحجز.",
      "recall": "لماذا percentiles أفضل من المتوسط؟ ما tail latency amplification؟",
      "evidence": "جدول percentiles وSLO مكتوب مع قرار ناتج عنه.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "كامل الفصل.",
        "ربط الأرقام بالتقدير."
      ],
      "problems": [
        "مراجعة مطابقة نصوص بدمج السلسلة مع نفسها"
      ]
    },
    "sys.ddia.models": {
      "goal": "اختيار نموذج (relational/document/graph) بحسب علاقات البيانات وأنماط القراءة.",
      "learn": "DDIA 1st ed. الفصل 2: Relational Model مقابل Document Model (object-relational mismatch، علاقات many-to-one وmany-to-many، schema-on-read مقابل schema-on-write، data locality)، Query Languages for Data (declarative مقابل imperative)، وGraph-Like Data Models (property graphs وtriple-stores).",
      "apply": "اكتب نموذج حجز بصيغتين (جداول مطبَّعة وdocument JSON) وقارن 3 استعلامات على كل منهما.",
      "recall": "متى يكون document model أنسب؟ ما كلفة denormalization عند التحديث؟",
      "evidence": "جدول مقارنة لنموذجين مع ثلاثة استعلامات وكلفة كل منها.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "الفصل كاملًا.",
        "حل وسط في MySQL (JSON column)."
      ],
      "problems": [
        "مراجعة مسح بتحويل أساس 26 (base-26) مع جدول قيم"
      ]
    },
    "sys.ddia.storage": {
      "goal": "شرح الفرق بين LSM-tree وB-tree وأثرهما على الكتابة والقراءة.",
      "learn": "DDIA 1st ed. الفصل 3: Data Structures That Power Your Database (append-only log وhash indexes وSSTables وLSM-trees وbloom filters وB-trees وWAL ومقارنة B-trees وLSM-trees)، بنى فهرسة أخرى (secondary وclustered وcovering وmulti-column وin-memory)، وTransaction Processing or Analytics (data warehouses وstar schema وcolumn-oriented storage).",
      "apply": "اربط ما تعلمته في Use The Index, Luke بهذا الفصل: صنّف InnoDB وPostgreSQL وRedis وRocksDB/Cassandra إلى B-tree أو LSM-tree أو in-memory وبرر.",
      "recall": "ما write amplification؟ لماذا يعيد compaction كتابة البيانات؟",
      "evidence": "جدول: محرك × بنية التخزين × نقطة قوة وضعف.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "الفصل الرابع بكامله.",
        "ربط بنية B-tree بما قرأته سابقًا."
      ],
      "problems": [
        "مراجعة stack على نص"
      ]
    },
    "sys.ddia.encoding": {
      "goal": "مقارنة JSON وProtobuf وAvro من حيث التوافق والحجم والـ schema.",
      "learn": "DDIA 1st ed. الفصل 4: Formats for Encoding Data (صيغ خاصة باللغات، JSON/XML ونسخها الثنائية، Thrift وProtocol Buffers، Avro، مزايا الـ schemas)، backward وforward compatibility.",
      "apply": "عرّف رسالة حجز بصيغتي JSON وProtobuf؛ أضف حقلًا جديدًا وتحقق من توافق القراءة القديمة/الجديدة.",
      "recall": "ما الفرق بين backward وforward compatibility؟ لماذا field tags في Protobuf؟",
      "evidence": "تجربة توافق موثقة (قديم يقرأ جديد وجديد يقرأ قديم) للصيغتين.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "الجزء الأول من الفصل.",
        "مرجع تعريف الرسائل والتطور."
      ],
      "problems": [
        "مراجعة عدّ البتات (bit manipulation)"
      ]
    },
    "sys.ddia.evolution": {
      "goal": "تصميم تغيير schema/API دون كسر العملاء أو العمل الخلفي.",
      "learn": "DDIA 1st ed. الفصل 4: Modes of Dataflow (عبر قواعد البيانات، عبر الخدمات: REST وRPC، عبر message passing غير متزامن: brokers وactors)، وrolling upgrades.",
      "apply": "ضع خطة migration آمنة (expand/contract) لإعادة تسمية عمود في جدول حجوزات مع queue يحمل رسائل قديمة.",
      "recall": "لماذا لا تُعاد تسمية عمود في خطوة واحدة؟ كيف تتعايش رسائل بإصدارين؟",
      "evidence": "خطة من 3 خطوات مع اختبار يثبت عمل النسخة القديمة والجديدة معًا.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "الجزء الثاني من الفصل.",
        "تنفيذ الخطوات في migrations.",
        "شرح واضح لآلية RPC والـ stubs والـ marshalling وفرقها عن استدعاء الدوال المحلي."
      ],
      "problems": [
        "مراجعة linked list مع dummy node"
      ]
    },
    "sys.replication": {
      "goal": "شرح قراءة قديمة محتملة بعد كتابة وتحديد حاجات النظام.",
      "learn": "DDIA 1st ed. الفصل 5: Leaders and Followers (synchronous/asynchronous/semi-synchronous، إعداد follower جديد، التعامل مع سقوط العقد، مخاطر failover، طرق تنفيذ replication log)، Problems with Replication Lag (read-your-writes وmonotonic reads وconsistent prefix reads). نظرة مسبقة على quorum لجلسة تصميم الـ key-value: مع n نسخ يجعل w + r > n مجموعتي القراءة والكتابة تتقاطعان (استخدم quorum widget)؛ المعالجة الكاملة لـ leaderless تأتي لاحقًا.",
      "apply": "اكتب سيناريو read-after-write لحجز جديد؛ قرر قراءة من primary أو آلية تحقق في الواجهة، وجرّب read replica محلية إن أمكن.",
      "recall": "ما الفرق بين availability وfreshness في هذا المسار؟ ما ضمان read-your-writes؟",
      "evidence": "قرار موثق يحدد الاتساق المطلوب وحدود قبوله مع مثال فشل.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "الجزء الأول من الفصل.",
        "مرجع النسخ في MySQL.",
        "شرح بصري للنسخ بقائد واحد، الـ failover، ومشاكل تأخر النسخ والاتساق.",
        "ربط سجلات العمليات الحتمية بنموذج State Machine Replication."
      ],
      "problems": [
        "مراجعة binary search على matrix ثنائية الأبعاد (2D) مرتبة"
      ]
    },
    "sys.ddia.multileader": {
      "goal": "مقارنة تصاميم النسخ وطرق حل التعارض.",
      "learn": "DDIA 1st ed. الفصل 5: Multi-Leader Replication (multi-datacenter وعملاء offline والتحرير التعاوني؛ تعارضات الكتابة: LWW والدمج وحل مخصص) وLeaderless Replication (read repair وanti-entropy وquorums وsloppy quorums وhinted handoff وكشف الكتابات المتزامنة وversion vectors).",
      "apply": "اختر لسيناريو واحد (حجز عبر منطقتين) بين single/multi/leaderless وبرر، مع اختبار ذهني لتعارض حجزين.",
      "recall": "متى يبرر multi-leader تعقيد حل التعارض؟ ما معنى w + r > n ولماذا لا يضمن linearizability مع ذلك؟",
      "evidence": "مذكرة قرار مع جدول تعارضات وحلها.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "الجزء الثاني من الفصل.",
        "مرجع نظري للنسخ والتوافق.",
        "استنتاج بصري لقاعدة تقاطع النصاب (w + r > n) وموازنات تحمل الأعطال.",
        "توضيح Strong Eventual Consistency وحل التعارضات وتقارب النسخ."
      ],
      "problems": [
        "مراجعة البحث من الزاوية على matrix ثنائية الأبعاد (2D) مرتبة"
      ]
    },
    "sys.review.repl": {
      "goal": "تثبيت الفصول 1–5 من DDIA قبل الانتقال إلى partitioning والمعاملات الموزعة.",
      "learn": "راجع ملاحظاتك عن الفصول 1–5 من DDIA فقط؛ لا قراءة جديدة.",
      "apply": "ارسم مخطط معمارية لمشروع الحجز يبين التخزين والنسخ والـ queue، واكتب 5 مخاطر وإجراء لكل منها.",
      "recall": "اشرح بدون ملاحظات: LSM vs B-tree، schema compatibility، replication lag.",
      "evidence": "مخطط موثق مع جدول مخاطر.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "أعد قراءة العناوين والملخصات."
      ],
      "problems": [
        "مراجعة hash sets للصفوف والأعمدة والمربعات",
        "مراجعة محاكاة نص بفهرس الصفوف"
      ]
    },
    "sys.ddia.sharding": {
      "goal": "اختيار shard key مناسب وفهم hot spots.",
      "learn": "DDIA 1st ed. الفصل 6: Partitioning and Replication، Partitioning of Key-Value Data (key range مقابل hash of key، skewed workloads وhot spots). يذكر الكتاب أن consistent hashing بالشكل المستخدم في CDNs نادرًا ما تستخدمه قواعد البيانات؛ والمعالجة بأسلوب المقابلات تأتي في جلسة Alex Xu.",
      "apply": "حلل جدول حجوزات: اقترح shard key بديلين، وحدد أي استعلام يصبح scatter-gather وأي hot spot ينتج.",
      "recall": "ما الفرق بين key-range وhash sharding؟ لماذا hot key خطر حتى مع hash؟",
      "evidence": "مقارنة كتابية لمفتاحين مع استعلامات متأثرة.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "الجزء الأول من الفصل.",
        "ربط الفكرة بتصميم عملي."
      ],
      "problems": [
        "مراجعة DFS على شجرة مع تمرير حالة"
      ]
    },
    "sys.ddia.routing": {
      "goal": "تصميم إعادة توازن وتوجيه طلبات وفهارس ثانوية على shards.",
      "learn": "DDIA 1st ed. الفصل 6: Partitioning and Secondary Indexes (document-partitioned/local مقابل term-partitioned/global)، Rebalancing Partitions (عدد ثابت من الـ partitions، dynamic partitioning، لماذا يفشل hash mod N، automatic مقابل manual)، Request Routing.",
      "apply": "ارسم خطة نقل shard دون توقف (dual write/copy/switch) وحدد كلفة الفهرس الثانوي المحلي مقابل العالمي.",
      "recall": "لماذا لا يصلح hash mod N للـ rebalancing؟ ما كلفة global secondary index؟",
      "evidence": "خطة نقل بخطوات ونقطة رجوع وتقدير زمن.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "الجزء الثاني.",
        "مثال عملي للـ partitioning داخل node واحدة."
      ],
      "problems": [
        "مراجعة مسح خطي لمقاطع متتالية"
      ]
    },
    "sys.ddia.tx": {
      "goal": "ربط ما طبقته في SQL بتفسير DDIA للعزل وللـ distributed transactions.",
      "learn": "DDIA 1st ed. الفصل 7: Weak Isolation Levels (read committed وsnapshot isolation وpreventing lost updates وwrite skew وphantoms)، ومن الفصل 9: Atomic Commit and Two-Phase Commit (2PC وXA وdistributed transactions عمليًا).",
      "apply": "أعد اختبار write skew على قاعدة بيانات ثم اشرح لماذا لا يكفي snapshot isolation؛ وصف سيناريو 2PC ونقطة فشل المنسّق.",
      "recall": "ما حدود 2PC؟ لماذا يتعطل المشاركون عند فشل المنسق؟",
      "evidence": "اختبار write skew موثق ومخطط 2PC مع حالات الفشل.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مراجعة معمقة للجزء النظري.",
        "ربط التعاريف بالتنفيذ الفعلي.",
        "تتبع خطوة بخطوة لمرحلتي Prepare/Commit في 2PC ومشكلة تعليق المنسّق عند التعطل."
      ],
      "problems": [
        "مراجعة bit manipulation (XOR وcarry)"
      ]
    },
    "sys.ddia.serial": {
      "goal": "شرح الطرق الثلاث لتحقيق serializability وكلفتها.",
      "learn": "DDIA 1st ed. الفصل 7: Serializability (actual serial execution وtwo-phase locking 2PL وserializable snapshot isolation SSI)، predicate locks وindex-range locks.",
      "apply": "شغّل transaction بـ SERIALIZABLE على PostgreSQL وأنتج خطأ serialization failure ثم نفذ retry ينجح.",
      "recall": "لماذا SSI optimistic؟ ما كلفة 2PL على التزامن؟",
      "evidence": "تجربة تظهر الخطأ وإعادة المحاولة الناجحة مع اختبار.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "القسم الأخير من الفصل.",
        "سلوك SSI وأخطاء 40001.",
        "تطبيق عملي للـ Serializability الموزعة في Google Spanner باستخدام TrueTime و2PL و2PC."
      ],
      "problems": [
        "مراجعة backtracking بقالب الاختيار"
      ]
    },
    "sys.ddia.faults": {
      "goal": "تحديد أعطال جزئية وشبكة وساعات لا يمكن الوثوق بها.",
      "learn": "DDIA 1st ed. الفصل 8: Faults and Partial Failures، Unreliable Networks (timeouts، network partitions، detecting faults)، Unreliable Clocks (time-of-day vs monotonic، clock sync، process pauses).",
      "apply": "اكتب جدول أعطال لطلب حجز يمر عبر API وDB وqueue (ما يحدث عند timeout بعد commit)، وخطة retry آمنة بـ idempotency key.",
      "recall": "لماذا timeout لا يعني فشل العملية؟ لماذا لا تقارن ساعات عقدتين؟",
      "evidence": "جدول أعطال بإجراء لكل حالة، وتنفيذ idempotency key واختباره.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "الجزء الأول.",
        "ربط بإعادة المحاولة العملية.",
        "شرح فقدان الحزم وتأخير الشبكة غير المحدود وسبب حدوث الانقسامات (Partitions).",
        "الإثبات الكلاسيكي لاستحالة الاتفاق المضمون فوق شبكة غير موثوقة.",
        "شرح انحراف الساعات الفيزيائية وUTC وLeap Seconds ولماذا تختلف ساعات العقد."
      ],
      "problems": [
        "مراجعة parsing نص وحدود overflow"
      ]
    },
    "sys.ddia.time": {
      "goal": "شرح leases وfencing tokens وكيف يمنعان split-brain.",
      "learn": "DDIA 1st ed. الفصل 8: Knowledge, Truth, and Lies (majority truth، distributed locks وleases، fencing tokens، Byzantine faults باختصار)، system model (synchronous/partially synchronous)، correctness وsafety/liveness.",
      "apply": "صمم lock موزع لعمل خلفي مع lease وfencing token يمنع عاملًا بطيئًا من الكتابة بعد انتهاء lease.",
      "recall": "ما مشكلة lock بلا fencing بعد GC pause؟ ما الفرق بين safety وliveness؟",
      "evidence": "رسم تسلسل زمني يوضح الفشل والإصلاح بالـ token.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "الجزء الثاني.",
        "مقارنة مع Cache::lock وحدوده.",
        "تعريف نماذج الأنظمة (متزامن، شبه متزامن، غير متزامن) وأنواع أعطال العقد.",
        "التفريق بين الأمان (Safety) والحيوية (Liveness) ودور كاشفات الأعطال.",
        "ملخص واضح للأعطال التعسفية (Byzantine) وحد الـ 3f + 1."
      ],
      "problems": [
        "مراجعة DFS/backtracking بقيد على الرقم السابق"
      ]
    },
    "sys.review.tx": {
      "goal": "تثبيت الفصول 6–8 من DDIA وربطها بتطبيق الحجز.",
      "learn": "راجع ملاحظاتك عن الفصول 6–8 من DDIA؛ دوّن الأسئلة المفتوحة.",
      "apply": "اكتب مذكرة قصيرة: لو تضاعف حجم الحجوزات 100 مرة، ما الذي ينكسر أولًا وكيف تعالجه (sharding/replica/queue)؟",
      "recall": "اشرح بدون ملاحظات: hot spot، 2PC، fencing token، write skew.",
      "evidence": "مذكرة بقرارين على الأقل مع قياسات تدعمهما.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مراجعة العناوين والملخصات."
      ],
      "problems": [
        "مراجعة DP (أعداد Catalan) على BST"
      ]
    },
    "sys.ddia.linear": {
      "goal": "شرح linearizability وما لا يضمنه eventual consistency.",
      "learn": "DDIA 1st ed. الفصل 9: Linearizability (التعريف، الاعتماد عليه في locks وleader election وuniqueness constraints، وكلفته: نظرية CAP) وOrdering Guarantees (causality وLamport timestamps وtotal order broadcast)؛ وversion vectors من الفصل 5. قارن linearizability (ضمان حداثة على كائن واحد) بـ serializability (ضمان عزل لمعاملات متعددة الكائنات).",
      "apply": "ضع جدولًا يصنف عمليات مشروع الحجز (unique booking، عرض القائمة، عدّاد المشاهدات) إلى تحتاج linearizability أو تكفيها eventual consistency.",
      "recall": "لماذا uniqueness constraint يحتاج linearizability؟ ماذا تتنازل عنه أثناء network partition (CAP)، وماذا يضيف PACELC (Abadi) عند عدم وجود partition؟ ما الفرق بين linearizability وserializability؟",
      "evidence": "جدول تصنيف مع تبرير سطر لكل عملية.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "الجزء الأول.",
        "تصور بصري لعلاقة Happens-Before والأحداث المتزامنة دون ساعات متطابقة.",
        "شرح ساعات لامبورت (Lamport) وVector Clocks بمخططات رسائل واضحة.",
        "تعريف بصري دقيق للـ Linearizability وتكلفتها على التأخير ونظرية CAP.",
        "الورقة التي تعرّف PACELC؛ الطبعة الأولى من DDIA لا تغطيها."
      ],
      "problems": [
        "مراجعة binary search على الإجابة"
      ]
    },
    "sys.ddia.consensus": {
      "goal": "فهم ما يحله consensus وأين يستخدم عمليًا (etcd/ZooKeeper).",
      "learn": "DDIA 1st ed. الفصل 9: Distributed Transactions and Consensus (atomic commit وإعادة النظر في 2PC، fault-tolerant consensus: total order broadcast وepoch numbering وquorums والحدود) وMembership and Coordination Services (ZooKeeper/etcd). Raft نفسه من موقع Raft ومحاضرات Kleppmann؛ الكتاب يذكره فقط.",
      "apply": "اقرأ شرح Raft البصري؛ ثم اشرح كيف يختار cluster leader ولماذا يحتاج أغلبية، وطبقه على سيناريو failover لقاعدة البيانات.",
      "recall": "ما الذي يضمنه consensus؟ لماذا يحتاج الأغلبية (2f+1)؟",
      "evidence": "شرح مكتوب لانتخاب قائد في 5 عقد مع فشل عقدتين.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "الجزء الثاني.",
        "مصدر الخوارزمية وتصور تفاعلي.",
        "مقارنة بث FIFO وCausal وTotal Order ولماذا يكافئ Total Order البثّ الإجماعي.",
        "شرح خصائص الإجماع (الاتفاق، الصلاحية، الإنهاء) وحدس استحالة FLP.",
        "شرح متكامل لانتخاب القائد وتكرار السجل وضمانات الأمان في خوارزمية Raft."
      ],
      "problems": [
        "مراجعة القسمة المتكررة (رياضيات)"
      ]
    },
    "sys.ddia.batch": {
      "goal": "تصميم job دفعي قابل لإعادة التشغيل والـ idempotency.",
      "learn": "DDIA 1st ed. الفصل 10: Batch Processing with Unix Tools، MapReduce and Distributed Filesystems (joins وgrouping ومخرجات الـ batch workflows)، وBeyond MapReduce (dataflow engines).",
      "apply": "صمم تقرير ليلي لإيرادات الحجوزات كـ job قابل لإعادة التشغيل (idempotent) وطبّقه كأمر Artisan مع اختبار إعادة التشغيل.",
      "recall": "لماذا مخرجات الـ batch immutable؟ كيف تعيد تشغيل job بلا تكرار أثر؟",
      "evidence": "اختبار يشغّل job مرتين وينتج نفس النتيجة.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "الفصل كاملًا.",
        "جدولة الأمر الدوري."
      ],
      "problems": [
        "مراجعة monotonic stack مع greedy"
      ]
    },
    "sys.ddia.stream": {
      "goal": "فهم event log وCDC وexactly-once مقابل idempotent consumers.",
      "learn": "DDIA 1st ed. الفصل 11: Transmitting Event Streams (message brokers مقابل partitioned logs وoffsets)، Databases and Streams (CDC وevent sourcing)، Processing Streams (الزمن وwindows وjoins)، وfault tolerance (exactly-once يتحقق عمليًا كـ effectively-once عبر idempotence).",
      "apply": "نفّذ outbox pattern: سجّل حدث الحجز في جدول outbox داخل نفس transaction وانشره بعد commit عبر job.",
      "recall": "لماذا outbox أفضل من dual write؟ ما الفرق بين at-least-once وexactly-once؟",
      "evidence": "اختبار فشل بين الـ commit والنشر لا يفقد حدثًا ولا يكرر أثره.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "الفصل كاملًا.",
        "تنفيذ النشر عبر job."
      ],
      "problems": [
        "مراجعة علاقة تراجعية مع prefix sums"
      ]
    },
    "sys.review.ddia": {
      "goal": "تثبيت DDIA قبل الانتقال إلى التصميم التطبيقي.",
      "learn": "راجع ملاحظاتك عن الفصول 9–11 من DDIA ثم لخص الكتاب كله في صفحة واحدة.",
      "apply": "اكتب ملخص صفحة واحدة: لكل فصل 1–11 قرار تصميم واحد تغيّر عندك في مشروع الحجز.",
      "recall": "اشرح بدون ملاحظات: linearizability، consensus، outbox، batch idempotency.",
      "evidence": "ملخص صفحة واحدة وقائمة 3 أسئلة تحتاج مراجعة لاحقة.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مراجعة العناوين."
      ],
      "problems": [
        "مراجعة رياضيات الأرقام وoverflow",
        "مراجعة two pointers على مصفوفة (next permutation)"
      ]
    },
    "sys.cachequeue": {
      "goal": "استخدام cache/queue مع فهم الاتساق والتكرار والفشل.",
      "learn": "Alex Xu الفصل 1 (Scale From Zero To Millions Of Users: load balancer، DB replication، cache، CDN، stateless web tier، message queue، sharding)؛ Laravel queues/cache. كذلك: أنماط الـ cache (cache-aside وread-through وwrite-through وwrite-behind)، وTTL وinvalidation وeviction (LRU) وcache stampede؛ ودلالات الـ queue: التسليم at-least-once وconsumers idempotent وdead-letter queue.",
      "apply": "أرسل إشعار الحجز بعد commit عبر job؛ اجعل handler idempotent مع retry/backoff؛ وأضف cache لقائمة الموارد مع invalidation واضح.",
      "recall": "ماذا يحدث إن نجح العمل وفشل ACK؟ متى cache قديم خطر؟",
      "evidence": "إعادة تنفيذ job لا تكرر الأثر؛ فشل مؤقت ينتج retry محدود ومرئي؛ cache يُبطل عند تغيير المورد.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "الأساس: اللبنات التي سيعاد استعمالها في بقية الفصول.",
        "مرجع framework للـ jobs والـ cache."
      ],
      "problems": [
        "مراجعة DFS على شجرة"
      ]
    },
    "sys.xu.estimation": {
      "goal": "تقدير QPS وتخزين وbandwidth بالأرقام وتطبيق إطار من 4 خطوات.",
      "learn": "Alex Xu الفصل 2 (Back-of-the-envelope Estimation: powers of two، latency numbers، availability)، والفصل 3 (A Framework For System Design Interviews: understand، propose high-level، deep dive، wrap up).",
      "apply": "قدّر QPS والتخزين لتطبيق الحجز لسنة بافتراضات مكتوبة؛ ثم طبّق الإطار ذا الخطوات الأربع على تصميم \"خدمة حجز\" لـ 10 دقائق يشمل نقاط الـ API ونموذج البيانات.",
      "recall": "ما أرقام latency التي يجب حفظها؟ ما خطوات الإطار الأربع وما الذي تسأله في الخطوة الأولى؟",
      "evidence": "ورقة تقدير بافتراضات، وتصميم من صفحة واحدة يتبع الإطار.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "التقدير والإطار.",
        "ربط الأرقام بالـ percentiles."
      ],
      "problems": [
        "مراجعة monotonic stack"
      ]
    },
    "sys.xu.ratelimit": {
      "goal": "تصميم rate limiter وتحديد الخوارزمية والتخزين.",
      "learn": "Alex Xu الفصل 4 (Design A Rate Limiter: token bucket، leaking bucket، fixed/sliding window، distributed rate limiting، Redis، race conditions).",
      "apply": "نفذ token bucket بـ Redis (Lua script ذري؛ GET ثم SET منفصلان أو INCR ثم EXPIRE منفصل يسببان race) أو Laravel RateLimiter لمسار الحجز، وأرجع HTTP 429 مع header اسمه Retry-After، واختبر سباق طلبين.",
      "recall": "ما الفرق بين token bucket وsliding window؟ أين يحدث race؟",
      "evidence": "اختبار يظهر رفض الطلبات الزائدة وسلوكًا صحيحًا تحت تنافس.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "التصميم الكامل.",
        "التنفيذ العملي."
      ],
      "problems": [
        "مراجعة DFS على شجرة بمجموع متبقٍّ"
      ]
    },
    "sys.xu.hashing": {
      "goal": "شرح consistent hashing والـ virtual nodes ولماذا يقلل نقل البيانات.",
      "learn": "Alex Xu الفصل 5 (Design Consistent Hashing: rehashing problem، hash ring، virtual nodes، إضافة/حذف server). ارجع لفصل 6 من DDIA 1st ed.",
      "apply": "نفذ hash ring بسيطًا مع virtual nodes، وقِس نسبة المفاتيح التي تتحرك عند إضافة node مقابل hash mod N.",
      "recall": "لماذا hash mod N سيء؟ كيف تحل virtual nodes عدم التوازن؟",
      "evidence": "سكربت يطبع نسبة المفاتيح المنقولة لكلتا الطريقتين (المتوقع تقريبًا 1/(N+1) من المفاتيح على الـ ring مقابل N/(N+1) مع hash mod N عند الانتقال من N إلى N+1 node).",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "الفصل كاملًا.",
        "مراجعة الفكرة."
      ],
      "problems": [
        "مراجعة linked list بقائمتين وdummy node"
      ]
    },
    "sys.xu.kv": {
      "goal": "تصميم key-value store موزع يطبّق replication وquorum وconflict resolution.",
      "learn": "Alex Xu الفصل 6 (Design A Key-value Store: CAP، data partition، replication، consistency quorum، vector clocks، failure detection gossip، write/read path، SSTable).",
      "apply": "اكتب مواصفة متسقة لـ KV بحدود N=3, W=2, R=2 واشرح سيناريو فشل عقدة وتعارض كتابتين.",
      "recall": "ما معنى sloppy quorum؟ كيف يكتشف vector clock التعارض؟",
      "evidence": "وثيقة تصميم من صفحتين تجيب على أسئلة الاتساق والفشل.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "الفصل كاملًا.",
        "الـ quorums وsloppy quorums واكتشاف الكتابات المتزامنة ودمج النسخ المتعارضة وversion vectors."
      ],
      "problems": [
        "مراجعة BFS على شجرة كاملة"
      ]
    },
    "sys.build.kv": {
      "goal": "بناء خادم key-value بـ C++ يتحدث RESP ويدعم GET/SET/DEL/EXPIRE مع append-only persistence.",
      "learn": "RESP: أنواع Simple Strings وErrors وIntegers وBulk Strings وArrays؛ أمر SET/GET/DEL/EXPIRE/TTL؛ انقضاء الصلاحية (lazy مقابل active)؛ AOF: كتابة كل أمر مغيّر وfsync policy وإعادة التشغيل بإعادة تنفيذ السجل وrewrite؛ استخدم ما تعلمته من Alex Xu عن KV وDDIA عن storage.",
      "apply": "milestones: (1) TCP server يرد PONG لـ PING، (2) parser لـ RESP arrays/bulk strings مع حدود الرسائل، (3) GET/SET/DEL في hash map، (4) EXPIRE/TTL بانقضاء lazy ثم مؤقّت active، (5) AOF يسجّل الأوامر المغيّرة ويعيد تحميلها عند التشغيل، (6) عدة عملاء بـ epoll/kqueue أو threads. Tests: اتصال redis-cli وتنفيذ 20 أمرًا، اختبار إعادة تشغيل يستعيد البيانات، اختبار انقضاء الصلاحية، اختبار رسائل مجزأة، وقياس redis-benchmark مقارنًا بـ Redis الحقيقي. Stretch: AOF rewrite/compaction، أو RDB snapshot، أو أمر SCAN، أو LRU eviction.",
      "recall": "لماذا Bulk String بطول مسبق؟ ما فرق lazy وactive expiry؟ ما كلفة fsync لكل أمر؟",
      "evidence": "مستودع C++ بـ CMake وCTest يمرر اختبارات RESP وTTL وإعادة التشغيل، مع نتيجة redis-benchmark وREADME بالمفاضلات.",
      "sessionScope": "تقدير محتوى الجلسة: 180 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "المواصفة الرسمية للصيغة التي ستحللها.",
        "كيف يوازن Redis بين AOF وRDB وfsync policy.",
        "تذكير بمفاضلات التخزين قبل بناء النسخة المحلية.",
        "تحدي بمراحل واختبارات؛ بعض المحتوى مدفوع.",
        "أفكار مشاريع backend للتوسع."
      ],
      "problems": []
    },
    "sys.xu.idurl": {
      "goal": "تصميم مولد معرفات موزع ومختصر روابط.",
      "learn": "Alex Xu الفصل 7 (Design A Unique ID Generator In Distributed Systems: multi-master، UUID، ticket server، Snowflake) والفصل 8 (Design A URL Shortener: hash+collision، base62، 301 vs 302؛ 7 خانات base62 تعطي 62^7 أي نحو 3.5 تريليون رابط). تركيب Snowflake: bit إشارة واحد و41 للزمن و5 للـ datacenter و5 للـ machine و12 للـ sequence.",
      "apply": "نفذ مولد Snowflake مبسط واختبر تفرد IDs تحت 4 خيوط؛ وصمم جدول short links مع unique constraint.",
      "recall": "لماذا Snowflake مرتب زمنيًا؟ ماذا يحدث مع clock skew؟",
      "evidence": "اختبار تفرد 100k معرّف وتصميم جداول URL shortener.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "الفصلان معًا."
      ],
      "problems": [
        "مراجعة BFS بالمستويات بمساحة ثابتة"
      ]
    },
    "sys.review.xu": {
      "goal": "تثبيت الفصول الثمانية الأولى بتصميم من الذاكرة.",
      "learn": "راجع ملاحظاتك عن الفصول 1–8.",
      "apply": "صمم من الذاكرة (30 دقيقة) خدمة rate-limited URL shortener ثم قارن بالفصول وسجل الفروق.",
      "recall": "اشرح بدون ملاحظات: كل مكون ولماذا اخترته.",
      "evidence": "تصميم مكتوب بأخطاء مراجعة مسجلة.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مراجعة المخططات."
      ],
      "problems": [
        "مراجعة DFS متوازٍ على شجرتين",
        "مراجعة DFS مع backtracking لمسارات"
      ]
    },
    "sys.xu.crawler": {
      "goal": "تصميم crawler قابل للتوسع: frontier وdeduplication وpoliteness.",
      "learn": "Alex Xu الفصل 9 (Design A Web Crawler: BFS، URL frontier، politeness، robots.txt، duplicate detection، spider traps).",
      "apply": "اكتب crawler صغيرًا لموقع محلي مع queue وSet للروابط المزورة، يلتزم بحد طلبات.",
      "recall": "كيف يمنع الـ frontier overload لموقع واحد؟",
      "evidence": "تشغيل على موقع اختبار بلا حلقات ولا تكرار.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "الفصل كاملًا."
      ],
      "problems": [
        "مراجعة فرز بمفتاح مخصص"
      ]
    },
    "sys.xu.notify": {
      "goal": "تصميم نظام إشعارات متعدد القنوات مع retry وidempotency.",
      "learn": "Alex Xu الفصل 10 (Design A Notification System: push/SMS/email، queues لكل قناة، retry، dedup، rate limiting).",
      "apply": "وسّع إشعار الحجز إلى قناتين بـ queue لكل منهما، وغلّف المسار بـ dedupe key.",
      "recall": "أين يحدث الإرسال المزدوج؟ كيف تمنعه؟",
      "evidence": "اختبار يعيد الرسالة ويؤكد عدم الإرسال مرتين.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "الفصل كاملًا.",
        "التنفيذ العملي."
      ],
      "problems": [
        "مراجعة معالجة نصوص مع hash set"
      ]
    },
    "sys.xu.feed": {
      "goal": "مقارنة fanout-on-write وfanout-on-read.",
      "learn": "Alex Xu الفصل 11 (Design A News Feed System: feed publishing/building، fanout models، hybrid للمشاهير، cache layers).",
      "apply": "اختر نموذج fanout لتطبيق صغير وقدّر كلفة الكتابة والقراءة لمستخدم ذي 1M متابع.",
      "recall": "متى يفشل fanout-on-write؟ ما الحل الهجين؟",
      "evidence": "مقارنة أرقام الكتابة/القراءة لنموذجين.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "الفصل كاملًا."
      ],
      "problems": [
        "مراجعة prefix sums مع binary search"
      ]
    },
    "sys.xu.chat": {
      "goal": "تصميم chat مع WebSocket وتخزين الرسائل والـ presence.",
      "learn": "Alex Xu الفصل 12 (Design A Chat System: WebSocket، message sync، message ID ordering، presence، service discovery، storage)؛ التسليم at-least-once مع ack من العميل، ويزيل العميل التكرار بمعرّف الرسالة.",
      "apply": "حدد كيف تضمن ترتيب الرسائل وعدم فقدها عند انقطاع اتصال، واكتب قصة فشل للعميل.",
      "recall": "لماذا WebSocket لا polling؟ كيف تضمن الترتيب؟",
      "evidence": "تصميم مع جدول معرّفات وترتيب ورسم فشل.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "الفصل كاملًا.",
        "نظرة على WebSocket في Laravel."
      ],
      "problems": [
        "مراجعة two pointers على نص"
      ]
    },
    "sys.xu.autocomplete": {
      "goal": "تصميم autocomplete بـ trie وتخزين مؤقت للأفضل.",
      "learn": "Alex Xu الفصل 13 (Design A Search Autocomplete System: trie، top-k caching، data gathering service، trie update، sharding). قارنه بالبحث النصي الكامل الذي يستخدم inverted index (Lucene/Elasticsearch) لترتيب المستندات.",
      "apply": "نفذ trie صغيرًا مع top-3 لكل بادئة واختبر حالات فارغة وحروف عربية.",
      "recall": "كيف تحدث الـ trie دون توقف؟ ماذا تخزن في كل عقدة؟",
      "evidence": "اختبار على 1000 كلمة يعيد top-3 صحيحًا.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "الفصل كاملًا."
      ],
      "problems": [
        "مراجعة Fisher-Yates للخلط في المكان"
      ]
    },
    "sys.xu.media": {
      "goal": "تصميم رفع وتخزين وبث ملفات كبيرة ومزامنة ملفات.",
      "learn": "Alex Xu الفصل 14 (Design YouTube: upload flow، transcoding DAG، CDN، streaming) والفصل 15 (Design Google Drive: block servers، delta sync، consistency، notification)؛ ارفع الملفات الكبيرة مباشرة إلى object storage بأسلوب S3 باستخدام pre-signed URLs.",
      "apply": "صمم رفع ملف كبير بـ chunks مع resume وتحقق checksum وحل تعارض مزامنة.",
      "recall": "لماذا chunking؟ كيف يحل delta sync مشكلة الرفع المتكرر؟",
      "evidence": "تصميم مع تسلسل رفع/استئناف وجدول تعارضات.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "الفصلان معًا."
      ],
      "problems": [
        "مراجعة DFS على BST مع تقليم"
      ]
    },
    "sys.gate": {
      "goal": "إثبات المخرجات الثلاثة للبوابة بمشروع حجز واحد.",
      "learn": "راجع الملخصات والمخططات السابقة؛ لا مادة جديدة.",
      "apply": "نفذ capstone: endpoint حجز مع EXPLAIN وindex مبرر، transaction مع قفل، اختبار تنافس، وjob idempotent مع retry، ومذكرة عن cache/replication lag.",
      "recall": "اشرح بدون ملاحظات: ما الذي ينكسر لو أُزيل كل عنصر؟",
      "evidence": "اجتياز بنود البوابة الثلاثة مع ملفات الأدلة والقياسات.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "حافظ على المراجع للبوابة.",
        "استخدمه لعرض النتيجة."
      ],
      "problems": [
        "مراجعة heap مع lazy deletion وhash map"
      ]
    },
    "lld.framework": {
      "goal": "إتقان إطار 45 دقيقة لتحويل سؤال LLD غامض إلى APIs وكلاسات نظيفة.",
      "learn": "طريقة OOD من 5 خطوات بتوقيت محدد (المتطلبات 5 دقائق، الكيانات 10، الواجهات والكلاسات 15، الـ patterns 10، التزامن والتوسعة 5): وضّح المتطلبات والنطاق، استخرج الكيانات والعلاقات، عرّف الواجهات العامة، اختر الـ patterns (State لـ Vending Machine وStrategy لتوجيه المصعد مثل SCAN/LOOK)، ثم راجع أمان الـ threads وقابلية التوسعة.",
      "apply": "صمّم هيكل كلاسات وواجهات لنظام Elevator وVending Machine على الورق ثم اكتب الـ headers/interfaces كاملة مع سيناريوهات الاستخدام.",
      "recall": "ما الفرق بين تقييم LLD وتقييم System Design؟ ما الأخطاء التي تضيع الوقت في أول 10 دقائق؟",
      "evidence": "مخطط كلاسات واضح وواجهات برمجية مكتوبة لمسألتين مع توثيق الافتراضات.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "ربط قرارات الواجهات بمبادئ SOLID.",
        "مقارنة حدود HLD مقابل LLD."
      ],
      "problems": []
    },
    "lld.ratelimiter": {
      "goal": "تصميم وتنفيذ Rate Limiter قابل للتبديل بين عدة خوارزميات مع دقة زمنية.",
      "learn": "Fixed Window (وعيب الاندفاع عند حدود النافذة) مقابل Token Bucket وSliding Window Log وSliding Window Counter؛ قفل لكل مفتاح لأمان الـ threads؛ فصل استراتيجية IRateLimiter عن تخزين الحالة، وحقن Clock abstraction لاختبارات حتمية.",
      "apply": "نفّذ RateLimiter يدعم قواعد لكل مستخدم/endpoint مع حقن Clock وهمي، واكتب اختبارات تثبت السماح والرفض وإعادة تعبئة الرصيد دون sleep حقيقي.",
      "recall": "لماذا يجب حقن الساعة في اختبارات Rate Limiter؟ متى يسبب Sliding Window Log ضغط ذاكرة؟",
      "evidence": "كود كامل بواجهتي TokenBucket وSlidingWindow مع اختبارات حتمية سريعة.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "فصل خوارزمية الحد عن المحرك.",
        "لماذا تفشل خوارزميات التحديد البسيطة تحت الحمل."
      ],
      "problems": [
        "عدّ الطلبات الأخيرة داخل نافذة زمنية منزلقة باستخدام queue."
      ]
    },
    "lld.cache": {
      "goal": "بناء Cache يدعم سياسات طرد متعددة وانتهاء صلاحية O(1).",
      "learn": "دمج hash map مع doubly linked list (في C++: std::unordered_map من المفتاح إلى iterator في std::list)، وLFU عبر frequency buckets، ومعالجة TTL (lazy expiration مقابل التنظيف الخلفي)، والوصول المحمي بـ mutex، ومقاييس hit/miss.",
      "apply": "ابنِ Cache بواجهة EvictionPolicy قابلة للتبديل (LRU وLFU) مع TTL لكل مفتاح واختبارات الطرد عند امتلاء السعة.",
      "recall": "لماذا تتطلب LFU جدول ترددات إضافيًا لتحقيق O(1)؟ ما عيب lazy expiration وحده على الذاكرة؟",
      "evidence": "Cache متكامل يجتاز اختبارات الطرد والانتهاء وتحديث القيم في O(1).",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مراجعة أنماط LRU/LFU قبل التعميم.",
        "عزل سياسة الطرد عن مخزن المفاتيح."
      ],
      "problems": [
        "بناء frequency buckets بقوائم مرتبطة ثنائية."
      ]
    },
    "lld.pubsub": {
      "goal": "تصميم نظام نشر واشتراك يدعم مواضيع متعددة وعزل أخطاء المشتركين.",
      "learn": "Observer مقابل Pub-Sub broker؛ subscribe/unsubscribe آمن أثناء الـ dispatch، تسليم متزامن مقابل غير متزامن عبر worker queue، وعزل فشل المشتركين؛ والـ logger بعدة sinks هو النمط نفسه (مستويات، وsinks كمشتركين).",
      "apply": "نفّذ MessageBroker يدعم topics متعددة، عدة subscribers، إلغاء الاشتراك، وعزل أخطاء المشتركين بحيث لا يعطّل فشل مشترك واحد باقي المشتركين.",
      "recall": "ماذا يحدث إذا استغرق أحد المشتركين وقتًا طويلًا أو ألغى اشتراكه أثناء الإشعار؟",
      "evidence": "اختبارات تغطي النشر المتعدد، فشل مشترك واحد، وعدم تسرب الذاكرة بعد unsubscribe.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "أساس الاشتراكات وفصل الناشر عن المستمع.",
        "آلية إيقاظ المستهلكين غير المتزامنين."
      ],
      "problems": []
    },
    "lld.parking": {
      "goal": "تطبيق تعدد المستويات وأنواع الموارد واستراتيجيات التخصيص.",
      "learn": "أقرب مكان متاح (min-heap أو std::set مرتب بالمسافة/الطابق)، تسعير مرن (Strategy)، تذاكر الدخول والخروج، ومنع التخصيص المزدوج.",
      "apply": "نفّذ ParkingLot متعدد الطوابق والأحجام (Compact/Large/EV) مع استراتيجية أقرب بوابة وحساب الرسوم واختبارات امتلاء الطابق.",
      "recall": "كيف تحسّن زمن إيجاد أقرب مكان متاح من O(N) إلى O(log N)؟ كيف تمنع تعارض البوابات؟",
      "evidence": "محرك تخصيص متكامل مع اختبارات حالات الامتلاء والتسعير وإلغاء الحجز.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "فصل إنشاء التذاكر وسياسات التسعير."
      ],
      "problems": [
        "إدارة تخصيص أصغر مقعد متاح بـ min-heap."
      ]
    },
    "lld.booking": {
      "goal": "تصميم محرك حجز بفترات زمنية وموافقات مؤقتة (hold + TTL + confirm).",
      "learn": "Interval overlap detection، حجز مؤقت (hold) بانتهاء صلاحية، حالة الآلة (Available -> Held -> Confirmed -> Cancelled)، ومنع double-booking على نفس المورد.",
      "apply": "نفّذ BookingEngine يدعم البحث عن الفترات المتاحة، وضع hold مؤقت، تأكيده قبل انتهاء المهلة، وتحريره تلقائيًا بعد انتهاء TTL.",
      "recall": "كيف تعالج حالة تأكيد حجز انتهت مهلته للتو؟ كيف تمنع تداخل فترتين جزئيًا؟",
      "evidence": "اختبارات تغطي تداخل الفترات، انتهاء مهلة الـ hold، وتأكيد حجز واحد من محاولتين متنافستين.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "تمثيل انتقالات حالة الحجز بوضوح."
      ],
      "problems": [
        "فحص تداخل الفترات بكفاءة.",
        "تتبع التداخل المزدوج وحدود الحجز."
      ]
    },
    "lld.splitwise": {
      "goal": "بناء دفتر حسابات مع تقسيم النفقات وتقليل عدد التحويلات.",
      "learn": "أنواع التقسيم (Equal, Exact, Percentage)، حفظ الرصيد الصافي لكل مستخدم، وخوارزمية greedy/backtracking لتقليل عدد المعاملات عند التسوية.",
      "apply": "نفّذ ExpenseManager مع إضافة مصاريف بأنواع التقسيم الثلاثة، حساب الأرصدة الصافية، ودالة simplifyDebts تقلل التحويلات.",
      "recall": "متى تفشل الخوارزمية الجشعة البسيطة مقارنة بالحل الأمثل لتقليل التحويلات؟ كيف تتعامل مع كسور العملة؟",
      "evidence": "اختبارات تضمن أن مجموع الأرصدة يساوي صفرًا دائمًا مع توثيق تسوية الكسور.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "تعميم طرق تقسيم الفاتورة."
      ],
      "problems": []
    },
    "lld.scheduler": {
      "goal": "تصميم مجدول مهام يطلق المهام في وقتها المحدد أو بشكل دوري.",
      "learn": "استخدام min-heap مرتب بـ nextRunTime، إيقاظ خيط التشغيل عبر wait_until عند تغير أقرب مهمة، دعم المهام المتكررة والإلغاء (lazy deletion). تمت تغطية condition variables في الدرس sys.os.cv؛ وهذا الدرس يطبّقها عبر wait_until.",
      "apply": "نفّذ TaskScheduler يدعم scheduleOnce وscheduleAtFixedRate وcancel، واختبر تنفيذ المهام بالترتيب الزمني الصحيح دون busy-waiting.",
      "recall": "لماذا busy-waiting مضيعة للمعالج؟ كيف تتعامل مع إضافة مهمة وقتها أقرب من المهمة التي ينتظرها الخيط الآن؟",
      "evidence": "مجدول مهام بدون polling مستمر يجتاز اختبارات الإلغاء وتحديث أقرب موعد.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "استخدام timed wait لإيقاظ الخيط عند أقرب مهمة.",
        "الانتظار الحتمي حتى توقيت محدد."
      ],
      "problems": [
        "جدولة مهام بأولوية زمن الوصول والمدة."
      ]
    },
    "lld.logger": {
      "goal": "تصميم إطار تسجيل مرن بمستويات ومخرجات متعددة ومعالجة غير متزامنة.",
      "learn": "Chain of Responsibility أو Observer للـ Appenders (Console, File, Remote)، تنسيق الرسائل (Formatter)، وring buffer غير متزامن لتفادي إبطاء مسار الطلب.",
      "apply": "نفّذ Logger يدعم مستويات (DEBUG/INFO/WARN/ERROR)، تصفية حسب المستوى، عدة Sinks، ووضع async مع flush عند الإغلاق.",
      "recall": "ما الذي يحدث للسجلات غير المكتوبة إذا انهار التطبيق فجأة؟ كيف تفصل تنسيق السجل عن مكان كتابته؟",
      "evidence": "Logger قابل للتوسيع يمرر اختبارات المستويات المتعددة وتعدد الـ sinks والـ flush النظيف.",
      "sessionScope": "تقدير محتوى الجلسة: 120 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "بناء مسار معالجة وتنسيق السجلات."
      ],
      "problems": []
    },
    "lld.review": {
      "goal": "محاكاة جولة Machine Coding حقيقية بوقت صارم ومراجعة ذاتية.",
      "learn": "تطبيق إطار 45 دقيقة على مسألة لم يسبق تنفيذها (مثل In-Memory File System أو Splitwise أو Ride Matching) مع كتابة اختبارات شاملة قبل انتهاء الوقت.",
      "apply": "اضبط مؤقت 45 دقيقة لمسألة In-Memory File System (mkdir, ls, addContent, readContent) بدون AI، ثم 30 دقيقة لمراجعة النظافة والـ edge cases.",
      "recall": "ما الجزء الذي استهلك وقتًا غير مبرر؟ هل فصلت الواجهة عن التخزين من البداية؟",
      "evidence": "حل مكتمل خلال 45 دقيقة مع اختبارات وأخطاء موثقة وخطة تحسين.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مراجعة معايير تقييم كود التصميم في المقابلات."
      ],
      "problems": []
    },
    "lld.conc.mutex": {
      "goal": "إتقان بدائيات التزامن وحماية المتغيرات المشتركة من سباقات البيانات.",
      "learn": "الأقسام الحرجة، القفل بأسلوب RAII (std::lock_guard / std::unique_lock)، الـ spurious wakeups ولماذا يلزم predicate داخل حلقة مع wait، والفرق بين mutex وترتيب ذاكرة الـ atomic (relaxed مقابل acquire/release مقابل seq_cst).",
      "apply": "حل Print in Order وBuilding H2O، ثم نفّذ عدّادًا مشتركًا بـ mutex وبـ std::atomic fetch_add، وتحقق من انعدام data races بـ `-fsanitize=thread`.",
      "recall": "لماذا تفشل `if` بدل `while` مع condition_variable؟ متى يكفي std::atomic بدل mutex؟",
      "evidence": "الحلان والعدّادان يجتازون ThreadSanitizer عبر 1,000 تكرار متوازٍ دون أخطاء.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "تفاصيل Thread API والأقفال ومتغيرات الشرط.",
        "الضمانات القياسية للذاكرة والتزامن."
      ],
      "problems": [
        "تنسيق ترتيب 3 خيوط متوازية.",
        "تجميع خيوط بشروط متبادلة (barrier)."
      ]
    },
    "lld.conc.queue": {
      "goal": "تنفيذ طابور محدود السعة آمن لعدة منتجين ومستهلكين.",
      "learn": "فصل شرط not_full وnot_empty، تجنب lost wakeup عند استخدام notify_one مقابل notify_all، وإغلاق الطابور بأمان (graceful shutdown).",
      "apply": "نفّذ BoundedBlockingQueue<T> يدعم enqueue وdequeue وclose مع عدة منتجين ومستهلكين، واختبره مع TSan وتحت حمل عالٍ.",
      "recall": "متى يوقظ notify_one النوع الخطأ من المنتظرين (مستهلك يوقظ مستهلكًا) فيتوقف الجميع إذا شارك المنتجون والمستهلكون condition variable واحدًا؟",
      "evidence": "طابور يجتاز اختبار 8 منتجين × 8 مستهلكين لـ 100k عنصر مع إغلاق نظيف.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مشكلة المخزن المحدود ومزالق الإشعارات.",
        "تفاصيل wait وnotify_one وnotify_all."
      ],
      "problems": []
    },
    "lld.conc.pool": {
      "goal": "بناء Thread Pool كامل يدعم Futures وإيقاف التشغيل الآمن.",
      "learn": "طابور مهام محمي أو work-stealing مبسط، إرجاع نتائج عبر future/promise، التعامل مع exceptions داخل المهام، وgraceful vs immediate shutdown.",
      "apply": "نفّذ ThreadPool ثابت الحجم يقبل مهامًا عشوائية ويعيد std::future، واختبر تنفيذ 10k مهمة وإغلاق المجمع أثناء وجود مهام منتظرة.",
      "recall": "ماذا يحدث إذا أرسلت مهمة داخل ThreadPool مهمة أخرى وانتظرتها عندما تكون كل الخيوط مشغولة؟",
      "evidence": "ThreadPool نظيف تحت TSan وASan مع اختبارات futures واستثناءات المهام.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "تركيب الطابور المحمي مع عمال دائمين.",
        "تغليف المهام وإرجاع القيم عبر الخيوط."
      ],
      "problems": [
        "تنسيق 4 خيوط عبر عداد مشترك وشرط إنهاء."
      ]
    },
    "lld.conc.rwlock": {
      "goal": "تحسين التوازي عندما تفوق القراءاتُ الكتاباتِ أو تتوزع المفاتيح.",
      "learn": "shared_mutex (قراء متزامنون مقابل كاتب حصري)، مشكلة writer starvation، وتقنية Lock Striping لتقليل التنافس على بنية واحدة.",
      "apply": "نفّذ ReadWriteLock بنفسك باستخدام mutex + condition_variable مع أولوية للكاتب لمنع starvation، وقِس الأداء مقابل mutex واحد عند 90% قراءة.",
      "recall": "متى يصبح shared_mutex أبطأ من mutex عادي؟ كيف يحقق lock striping توازيًا أعلى؟",
      "evidence": "جدول قياس throughput لثلاثة أنماط أحمال (90% read, 50/50, 90% write).",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "تصميم قفل القارئ-الكاتب وتجنب المجاعة.",
        "واجهة القفل المشترك في C++17."
      ],
      "problems": [
        "تناوب صارم بين خيطين متوازيين."
      ]
    },
    "lld.conc.deadlock": {
      "goal": "تشخيص شروط Coffman الأربعة ومنع الـ deadlock معماريًا.",
      "learn": "شروط الـ deadlock الأربعة (Mutual Exclusion, Hold and Wait, No Preemption, Circular Wait)، الترتيب الكلي للأقفال، `std::scoped_lock`، واكتشاف التجمّد.",
      "apply": "اكتب مثال تحويل حسابات بنكية يسبب deadlock عمدًا، ثم أصلحه بطريقتين: ترتيب أقفال حتمي و`std::scoped_lock`، وحل Dining Philosophers.",
      "recall": "كيف يمنع الترتيب الكلي للأقفال حدوث Circular Wait؟ متى نفضّل try_lock مع backoff؟",
      "evidence": "برنامج تحويل بنكي متوازٍ بـ 16 خيطًا يعمل 50k تحويلًا بلا deadlock تحت TSan.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "أنواع deadlocks وbugs غير المرتبطة بالجمود.",
        "قفل عدة mutexes بأسلوب deadlock-free."
      ],
      "problems": [
        "منع الجمود والتجويع عند التنافس على موارد متجاورة."
      ]
    },
    "lld.conc.async": {
      "goal": "فهم متى يتفوق نموذج event-driven أحادي/متعدد الخيوط على thread-per-request.",
      "learn": "كلفة تبديل السياق والذاكرة لكل خيط، I/O multiplexing (epoll/kqueue)، غير حاصر (non-blocking)، وحدود الطوابير والـ backpressure عند البطء.",
      "apply": "اكتب محاكاة تجمع بين خيوط معالجة وحلقات انتظار غير حاصرة أو طابور بآلية backpressure يرفض الطلبات (load shedding) عند تجاوز الحد.",
      "recall": "متى يقتل نموذج thread-per-request الأداء؟ ما الفرق بين التوازي (parallelism) والتزامن (concurrency)؟",
      "evidence": "نموذج يطبق backpressure ويحافظ على زمن استجابة مستقر بدل الانهيار تحت الحمل الزائد.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "بنية event loop ومشكلات الـ blocking calls."
      ],
      "problems": [
        "ثلاثة خيوط تتناوب الأدوار بتسليم إشارات صارم، وهو نفس الانضباط الذي تفرضه الـ event loop."
      ]
    },
    "lld.conc.sharded": {
      "goal": "دمج LLD مع التزامن لبناء Hash Map متوازٍ عالي الإنتاجية.",
      "learn": "تقسيم الجدول إلى N shards (قوى 2) لكل منها mutex/shared_mutex مستقل، استراتيجية قفل جميع الـ shards أثناء rehash أو قراءة الحجم، وقياس scalability.",
      "apply": "نفّذ ConcurrentHashMap بـ 64 shard يدعم get وput وerase وcomputeIfAbsent، وقِس سرعته مع 1 و2 و4 و8 خيوط مقارنة بـ map محمي بـ mutex واحد.",
      "recall": "كيف تنفّذ عملية atomic مثل computeIfAbsent بأمان؟ لماذا قد تصبح عملية size() مكلفة في الخريطة المجزأة؟",
      "evidence": "خريطة مجزأة تجتاز اختبارات TSan وتُظهر تسارعًا واضحًا مع زيادة الخيوط.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "خوارزميات القوائم والـ hash tables المتزامنة.",
        "استخدام أقفال متعددة القراءة داخل كل shard."
      ],
      "problems": []
    },
    "lld.gate": {
      "goal": "إثبات جاهزية جولات LLD والـ Concurrency بمشاريع مختبرة وتحت مؤقّت.",
      "learn": "مراجعة تصاميم LLD في هذه المرحلة وأخطاء التزامن في OSTEP 26–33، مع درجات granularity للأقفال (coarse مقابل striped مقابل reader-writer بـ std::shared_mutex)؛ لا مادة جديدة غير ذلك.",
      "apply": "ابنِ مشروعًا مصغرًا يجمع المهارات (مثل Concurrent In-Memory Cache مع TTL وstriped locks على N shards حيث shard = hash(key) % N، ومقاييس، وRate Limiter) باختبارات TSan، وقارن shard واحدًا بـ 16 تحت التنافس، مع mock موثّق لمدة 45 دقيقة.",
      "recall": "ما أصعب invariant في التصميم المتزامن؟ كيف تثبت عدم وجود data race في مقابلة؟",
      "evidence": "مستودع باختبارات خضراء تحت TSan/ASan، وتسجيل شرح إنجليزي لتصميم واحد ومعايير Gate مكتملة.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مراجعة شاملة لمبادئ التزامن.",
        "مقارنة جاهزية LLD قبل الدخول لمرحلة الخدمة الإنتاجية."
      ],
      "problems": [
        "تصميم بنية بعمليات O(1) لأقصى وأدنى مفتاح."
      ]
    },
    "prod.spec": {
      "goal": "كتابة مواصفة معمارية وأهداف موثوقية (SLOs) قبل سطر الكود الأول.",
      "learn": "تحديد كيانات خدمة الحجز الموزعة، SLOs (توافر 99.9%، p99 < 150ms)، التهديدات الأساسية (double booking، retry storms، ثغرات صلاحيات)، وهيكلة المستودع بلغة الخدمة المختارة.",
      "apply": "أنشئ مستودع الخدمة واكتب وثيقتي docs/architecture.md (SLOs + المخطط + حدود الثقة) وdocs/adr-001.md لاختيار اللغة وقاعدة البيانات.",
      "recall": "ما الفرق بين SLA وSLO وSLI؟ ما الكلفة التي تقبلها لتحقيق strong consistency على الحجز؟",
      "evidence": "وثيقة معمارية واضحة بأهداف رقمية قابلة للقياس ومستودع مهيأ ببنية نظيفة.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "تعريف SLOs وميزانية الأخطاء عمليًا."
      ],
      "problems": [
        "تتبع أزمنة الرحلات وحساب المتوسط بكفاءة."
      ]
    },
    "prod.schema": {
      "goal": "فرض الثوابت داخل قاعدة البيانات ومنع التنافس عبر أقفال صفية.",
      "learn": "تصميم جداول resources وslots وbookings بقيود UNIQUE وFOREIGN KEY، تخزين الوقت UTC، وSELECT ... FOR UPDATE (Pessimistic Locking) وترتيب الأقفال لتفادي deadlock.",
      "apply": "اكتب migrations أو SQL DDL مع قيود فريدة، ونفّذ endpoint الحجز داخل transaction تقفل الصف المستهدف مع مهلة lock_timeout واضحة.",
      "recall": "لماذا لا تكفي فحوصات التطبيق دون قيد UNIQUE في قاعدة البيانات؟ كيف تضبط lock_timeout؟",
      "evidence": "اختبار تكاملي يثبت رفض الحجز المكرر على مستوى قاعدة البيانات مع خطأ واضح 409.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "فهم أقفال الصفوف ومهلة الانتظار.",
        "مقارنة سلوك FOR UPDATE في InnoDB."
      ],
      "problems": [
        "بحث دقيق عن حدود نطاق زمني مرتب."
      ]
    },
    "prod.concurrency": {
      "goal": "مقارنة Optimistic Locking بالـ Pessimistic وإثبات الأمان باختبار ضغط متوازٍ.",
      "learn": "عمود `version` (CAS update: WHERE version = ?)، سلوك التصادم وإعادة المحاولة المحدودة، وبناء stress test يطلق 100 طلب متزامن على نفس الفترة.",
      "apply": "أضف مسار optimistic update لجدول الموارد واكتب أداة/اختبارًا يطلق 100 طلب متزامن للحجز على الفترة نفسها ويتحقق من نجاح واحد ورفض 99 بـ 409.",
      "recall": "متى يتفوق Optimistic Locking على Pessimistic؟ ومتى يصبح أسوأ تحت تنافس شديد على hot key؟",
      "evidence": "تقرير benchmark يقارن الطريقتين مع سجل 100 محاولة متوازية بنتيجة سليمة 100%.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مراجعة التحديثات المفقودة واستراتيجيات المنع."
      ],
      "problems": []
    },
    "prod.idempotency": {
      "goal": "ضمان أمان إعادة إرسال طلبات الدفع والحجز عند انقطاع الشبكة.",
      "learn": "تخزين مفاتيح `Idempotency-Key` مع hash الحمولة، معالجة الطلب قيد التنفيذ (409 أو انتظار)، حفظ الاستجابة السابقة، وانتهاء الصلاحية، ومنع تكرار الأثر.",
      "apply": "نفّذ middleware/طبقة idempotency تحفظ الحالة في Redis/DB وتعيد نفس الاستجابة عند تكرار الطلب وتعيد 422/409 إذا اختلف جسم الطلب لنفس المفتاح.",
      "recall": "ماذا يحدث لو وصل الطلب المكرر قبل انتهاء تنفيذ الطلب الأول؟ لماذا نتحقق من تطابق الـ payload؟",
      "evidence": "اختبارات تغطي: نفس الطلب مرتين، نفس المفتاح بجسم مختلف، وتنفيذين متزامنين بنفس المفتاح.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "أفضل ممارسات Idempotency في أنظمة الدفع والحجز."
      ],
      "problems": [
        "إدارة مفاتيح وحالتها في زمن ثابت."
      ]
    },
    "prod.outbox": {
      "goal": "منع مشكلة dual-write بين قاعدة البيانات وmessage broker.",
      "learn": "لماذا النشر المباشر إلى الـ queue بعد commit يفشل؛ إدراج `outbox_events` في نفس المعاملة؛ relay worker يقرأ بـ `SKIP LOCKED` ويعلّم الأحداث كمنشورة (التسليم at-least-once، فلا بد أن يزيل المستهلكون التكرار).",
      "apply": "نفّذ جدول outbox وادرج حدث `BookingConfirmed` داخل نفس transaction الحجز، ثم ابنِ publisher ينشر الحدث إلى Redis Streams/RabbitMQ/Kafka.",
      "recall": "ما الذي يضمنه Outbox مقارنة بالـ dual-write؟ كيف يقلل `FOR UPDATE SKIP LOCKED` التنافس بين عدة relays؟",
      "evidence": "اختبار يحقن فشلًا في الـ broker أثناء الحجز ثم يثبت نشر الحدث فور عودة الـ broker دون فقدانه.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "شرح النمط وبنية جدول الأحداث والناشر.",
        "ربط Outbox بضمانات الـ CDC."
      ],
      "problems": []
    },
    "prod.workers": {
      "goal": "تشغيل مهام خلفية موثوقة تتحمل الأعطال المؤقتة دون فقدان رسائل.",
      "learn": "At-least-once delivery وضرورة idempotent consumers، حساب Exponential Backoff with Full Jitter لتجنب thundering herd، وعزل المهام الفاشلة في DLQ.",
      "apply": "ابنِ worker يعالج أحداث الحجز (إشعار/فوترة) مع idempotency dedup table وexponential backoff + jitter وتوجيه الرسائل الفاشلة بعد 3 محاولات إلى DLQ.",
      "recall": "لماذا يضيف Full Jitter قيمة حقيقية فوق Exponential Backoff الثابت؟ كيف تعيد تشغيل رسائل DLQ بأمان؟",
      "evidence": "اختبار فشل مؤقت ينجح في المحاولة الثانية، واختبار فشل دائم ينتهي في DLQ.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "المرجع العملي لحساب Backoff وJitter."
      ],
      "problems": []
    },
    "prod.cache": {
      "goal": "تسريع القراءات عبر Redis مع حماية قاعدة البيانات من الانهيار عند انتهاء الصلاحية.",
      "learn": "Cache-Aside (Lazy Loading)، إبطال الكاش عند التحديث، مشكلة Cache Stampede / Thundering Herd، وحلها عبر singleflight / distributed lock أو early expiration.",
      "apply": "أضف كاش Redis لقائمة الموارد والفترات المتاحة مع invalidation عند الحجز وآلية singleflight/lock تمنع وصول 50 طلبًا متزامنًا لقاعدة البيانات عند فراغ الكاش.",
      "recall": "ما الفرق بين write-through وcache-aside؟ كيف تقضي تقنية singleflight على cache stampede؟",
      "evidence": "اختبار يثبت استعلامًا واحدًا فقط لقاعدة البيانات عند إرسال 50 قراءة متزامنة لمفتاح غير موجود.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "استراتيجيات الكاش والـ TTL في Redis."
      ],
      "problems": [
        "تخزين واسترجاع القيم المرتبطة بالطوابع الزمنية."
      ]
    },
    "prod.ratelimit": {
      "goal": "حماية الخدمة من الاستخدام المفرط وهجمات الضغط عبر rate limiter موزع.",
      "learn": "نقل الخوارزمية إلى Redis عبر Lua script ذري (Atomic) لمنع race condition بين القراءة والتحديث، إرجاع ترويسات `X-RateLimit-*` و`Retry-After`، وfail-open عند تعطل Redis.",
      "apply": "نفّذ Distributed Rate Limiter باستخدام Redis Lua script على مسارات الحجز، مع سياسة fail-open موثقة إذا تعذر الاتصال بـ Redis.",
      "recall": "لماذا تفشل أوامر INCR ثم EXPIRE المنفصلة مقارنة بـ Lua script؟ متى تختار fail-open مقابل fail-closed؟",
      "evidence": "اختبار تنافس متعدد العملاء يثبت دقة الحد وإرجاع 429 مع Retry-After، واستمرار الخدمة إذا سقط Redis.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "تنفيذ التحديد الذري عبر Lua في Redis."
      ],
      "problems": [
        "الحفاظ على إحصاءات نافذة ثابتة الحجم فوق data stream، مثل نافذة الـ rate limit."
      ]
    },
    "prod.resilience": {
      "goal": "عزل أعطال التبعيات الخارجية ومنع انهيار الخدمة المتسلسل (Cascading Failure).",
      "learn": "تحديد مهلة اتصال وقراءة صارمة (connect/read timeouts) لكل عميل HTTP/DB/Redis، آلة حالات Circuit Breaker (Closed -> Open -> Half-Open)، وعزل الموارد (Bulkhead).",
      "apply": "غلّف عميل خدمة خارجية وهمية (مثل بوابة دفع بطيئة) بـ timeout وCircuit Breaker وBulkhead، واختبر فتح الدائرة عند ارتفاع نسبة الفشل.",
      "recall": "لماذا يؤدي غياب timeout واحد إلى استنفاد كل خيوط الخادم؟ كيف يختبر Half-Open تعافي الخدمة دون إغراقها؟",
      "evidence": "اختبار يحاكي خدمة دفع بطيئة ويثبت فتح الدائرة خلال ثوانٍ وعودة الاستجابة السريعة (fail-fast).",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "دروس الإنتاج في العزل وتجنب الانهيار المتسلسل."
      ],
      "problems": [
        "حساب انتشار التأخير عبر عقد الشبكة."
      ]
    },
    "prod.api": {
      "goal": "تصميم عقد API مستقر وقابل للتطور مع ترقيم صفحات عالي الأداء.",
      "learn": "Cursor-based (Keyset) pagination مقابل Offset في الجداول الكبيرة، نموذج أخطاء موحد (RFC 9457 Problem Details)، وإصدار العقود (versioning) وتوثيق OpenAPI.",
      "apply": "نفّذ Cursor Pagination لجدول الحجوزات على فهرس مركب `(created_at, id)` مع توثيق OpenAPI كامل وتوحيد كل استجابات الخطأ (400/401/403/404/409/422/429/503).",
      "recall": "لماذا يتدهور `OFFSET 100000` بينما يبقى Keyset pagination ثابتًا؟ كيف تضمن عدم تكرار العناصر عند إدراج صفوف جديدة؟",
      "evidence": "اختبارات pagination تضمن ثبات النتائج مع الإدراج المتزامن، ومستند OpenAPI صالح.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "لماذا تفوز keyset pagination على offset.",
        "المعيار القياسي لأخطاء HTTP JSON."
      ],
      "problems": [
        "تصميم مؤشر مرور تدريجي على بنية متداخلة."
      ]
    },
    "prod.metrics": {
      "goal": "إضافة قياس لحظي لأداء الخدمة وجاهزيتها للنشر الآلي.",
      "learn": "سجلات JSON منظّمة مع `request_id`، والإشارات الذهبية الأربع (latency وtraffic وerrors وsaturation)، ومقاييس RED (Rate وErrors وDuration histogram) وUSE، والتنبيه على الأعراض ومعدل استهلاك SLO بدل الأسباب، وفصل `/health/live` (liveness) عن `/health/ready` (readiness).",
      "apply": "أضف JSON structured logging، ومقاييس Prometheus/OTel (requests total, error rate, latency histogram, DB pool saturation)، ونقاط liveness/readiness.",
      "recall": "لماذا لا يجب أن يفحص `/health/live` اتصال قاعدة البيانات؟ ما خطر high-cardinality labels في المقاييس؟",
      "evidence": "نقطة `/metrics` تعرض histograms جاهزة، وسجلات JSON مربوطة بـ request_id لكل طلب.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "منهجية RED/USE وتصميم المقاييس والتنبيهات."
      ],
      "problems": []
    },
    "prod.tracing": {
      "goal": "تتبع مسار الطلب عبر API وDB وRedis وQueue لكشف أين يضيع وقت الـ p99.",
      "learn": "Spans وTrace Context (W3C traceparent)، تمرير سياق التتبع عبر رسائل الـ queue، وتحليل tail latency (p95/p99) مقابل المتوسط.",
      "apply": "فعّل OpenTelemetry tracing في الخدمة واربطه بـ Jaeger/Tempo عبر Docker Compose، وتتبّع طلب حجز كامل من HTTP إلى DB ثم Outbox إلى Worker.",
      "recall": "لماذا يخفي المتوسط (average) مشاكل الأداء التي يشعر بها المستخدمون؟ كيف ينتقل trace_id عبر الـ async queue؟",
      "evidence": "لقطة وتوثيق لـ Trace متصل يعبر API -> DB -> Outbox -> Worker مع تفصيل زمن كل span.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "فهم Spans ونقل السياق عبر الخدمات والطوابير."
      ],
      "problems": []
    },
    "prod.loadtest": {
      "goal": "اختبار الخدمة تحت ضغط متصاعد وكشف عنق الزجاجة وإثبات التحسين بالأرقام.",
      "learn": "تصميم workload واقعي في k6 (80% قراءة، 15% حجز، 5% إلغاء)، وقراءة p95/p99 ونسب الأخطاء، واستخدام profiling وEXPLAIN وإحصاءات الـ pool لتحديد الاختناقات. ثم تجارب حقن أعطال تحت الحمل (قاعدة بيانات بطيئة، Redis متوقف، انهيار worker أثناء مهمة) وكتابة postmortem قصير بلا لوم لأسوأها.",
      "apply": "شغّل اختبار k6 يرتفع إلى 500–1000 طلب/ث، وشخّص أول اختناق (مثل حجم connection pool أو فهرس ناقص أو N+1)، وأصلحه وأعد القياس. ثم احقن ثلاثة أعطال (قاعدة بيانات بطيئة، Redis متوقف، انهيار worker أثناء مهمة)، وسجّل التعافي والتحقق بعد إعادة التشغيل، واكتب postmortem من صفحة واحدة بلا لوم (التسلسل الزمني، الأثر، السبب الجذري، بنود العمل).",
      "recall": "كيف تميّز هل الاختناق في CPU أم في DB connection pool أم في التنافس على قفل واحد؟",
      "evidence": "تقرير k6 يقارن قبل وبعد التحسين بأرقام RPS وp95 وp99 ونسبة الأخطاء، مع سجل حقن الأعطال وخطوات التعافي والـ postmortem.",
      "sessionScope": "تقدير محتوى الجلسة: 180 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "بناء سيناريوهات الضغط وتحديد معايير النجاح."
      ],
      "problems": []
    },
    "prod.chaos": {
      "goal": "التحقق عمليًا من صمود الخدمة عند تعطل مكونات البنية التحتية.",
      "learn": "اختبارات Chaos محلية: إضافة latency لقاعدة البيانات، إيقاف Redis، قتل الـ worker أثناء معالجة مهمة، ومراقبة التزامن والـ circuit breakers والـ outbox.",
      "apply": "نفّذ 3 تجارب عطل موثقة: (1) إيقاف Redis والتحقق من استمرار المسارات الحرجة، (2) حقن بطء DB ومراقبة timeout وbulkhead، (3) قتل worker وإثبات إكمال المهمة عند الإعادة.",
      "recall": "أين فشل افتراضك الأول أثناء حقن الأعطال؟ ما الفرق بين graceful degradation والانهيار الكامل؟",
      "evidence": "سجل تجارب الأعطال الثلاث مع السجلات والـ traces وخطوات التحقق.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "منهجية اختبار الأعطال والتحقق من خطط التعافي.",
        "تجنب الاعتماد على مكونات غير متوفرة وقت العطل."
      ],
      "problems": [
        "نمذجة انتشار حالة عبر شبكة بمرور الزمن (BFS)."
      ]
    },
    "prod.deploy": {
      "goal": "تغليف النظام كاملًا وتشغيله بأمر واحد مع ترقيات قاعدة بيانات بلا توقف.",
      "learn": "Dockerfile مضغوط متعدد المراحل، وDocker Compose للتشغيل المحلي (الخدمة + Postgres/MySQL + Redis + Jaeger)، وخط CI، وترحيلات Expand/Contract دون توقف. استراتيجيات الإصدار: rolling وblue-green وcanary مع خطة rollback.",
      "apply": "أعد كتابة Dockerfile بـ multi-stage build، اجعل `docker compose up` يشغّل المنظومة كاملة، ونفّذ تمرين Expand/Contract migration أثناء سريان حمل k6 خفيف.",
      "recall": "لماذا تفشل ترقية عمود بـ `RENAME` مباشر أثناء تشغيل نسختين من التطبيق؟ كيف يقلل multi-stage build سطح الهجوم؟",
      "evidence": "CI يبني ويختبر الصورة، وتجربة migration تمر أثناء اختبار k6 بلا أخطاء 5xx.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "تحسين حجم وأمان صور الإنتاج.",
        "التوافق الأمامي والخلفي أثناء الترقية."
      ],
      "problems": []
    },
    "prod.security": {
      "goal": "فرض تفويض حتمي، صلاحيات بالحد الأدنى، إخفاء PII، وسجل تدقيق محمي عبر الخدمة.",
      "learn": "الفرق بين AuthN وAuthZ، منع BOLA/IDOR على الحجوزات، مبدأ Least Privilege (حسابات DB ومفاتيح API محدودة)، إدارة الأسرار، حجب PII من الـ logs، سجل Audit غير قابل للتعديل، وأساسيات GDPR.",
      "apply": "أضف فحص ملكية/تفويض على كل endpoint حجز، شغّل الخدمة بمستخدم DB بصلاحيات محدودة (بلا DDL)، احجب PII من سجلات JSON، وسجّل كل تعديل حجز في جدول audit مع اختبارات BOLA آلية.",
      "recall": "لماذا لا يضمن AuthN تحقق AuthZ؟ ما هو BOLA/IDOR ولماذا يُمنع ظهور الأسرار وPII في السجلات؟",
      "evidence": "مجموعة اختبارات أمان تثبت رفض وصول مستخدم لحجز غيره بـ 403، ومخرجات سجل تثبت حجب PII مع جدول Audit.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "المعيار الرسمي الذي يغطي BOLA وكسر التفويض وتسريب البيانات.",
        "قواعد عملية لتطبيق التفويض على مستوى الكائن ومبدأ أقل صلاحية."
      ],
      "problems": [
        "إدارة نوافذ انتهاء صلاحية التوكن وعدّ الجلسات النشطة."
      ]
    },
    "prod.ai.arch": {
      "goal": "فهم آلية عمل الـ LLM وتكلفة/زمن الاستجابة، وفصل منطق العمل الحتمي عن النداءات الاحتمالية.",
      "learn": "آلية عمل الـ LLM تحت الغطاء (Tokens، Context Window، KV Cache، Sampling، الهلوسة)، اقتصاديات التكلفة والـ Latency، والقاعدة الأساسية: أبقِ منطق العمل الثابت كودًا عاديًا واعزل الـ LLM خلف Schema صارمة وTimeout وFallback حتمي.",
      "apply": "صمّم ونفّذ ميزة AI محددة في خدمة الحجز (مثل بحث باللغة الطبيعية يحول النص لفلتر JSON منظم)، مع بقاء فحص التوفر والكتابة حتميين تمامًا بالكود مع تحقق من الـ Schema وFallback عند الفشل.",
      "recall": "متى يجب ألا تستخدم LLM أصلًا؟ ولماذا تتراكم أخطاء النسب الصغيرة في حلقات الـ Agents؟",
      "evidence": "ميزة تعمل بتحقق Schema صارم وFallback حتمي عند انتهاء المهلة أو خطأ المخرجات، مع جدول يفصل الحتمي عن الاحتمالي.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "أفضل مرجع هندسي لبناء أنظمة AI موثوقة وموازنة الكلفة والزمن.",
        "أفضل فيديو لبناء نموذج ذهني تقني لكيفية عمل الـ LLMs وحدودها الحقيقية."
      ],
      "problems": []
    },
    "prod.ai.guardrails": {
      "goal": "حماية استدعاءات أدوات الـ LLM بحدود كود حتمية بدل الوثوق بتعليمات الـ Prompt.",
      "learn": "هجمات Prompt Injection وIndirect Injection، لماذا لا يشكّل الـ Prompt حاجز أمان أبدًا، مبدأ Least Privilege للـ Agents (قراءة فقط افتراضيًا، قائمة أدوات مسموحة، تحقق مدخلات، وموافقة بشرية للتعديلات)، وCircuit Breakers لعدد الخطوات والتكلفة.",
      "apply": "غلّف أدوات ميزة الـ AI بطبقة سياسات حتمية تفرض AuthZ المستخدم، وصلاحيات القراءة فقط، وتحقق صارم من المعاملات، وحدود قصوى للخطوات والتوكنز؛ واكتب اختبارات حقن أوامر تثبت صد المحاولات غير المصرح بها بالكود.",
      "recall": "لماذا لا يمكن الاعتماد على System Prompt لمنع الحذف غير المصرح به؟ وكيف توقف Circuit Breakers استنزاف التوكنز؟",
      "evidence": "مجموعة اختبارات هجومية (5 حالات Prompt Injection فأكثر) تثبت رفض كل أداة غير مصرح بها بالكود، مع سقف واضح للتكلفة والخطوات.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "الدليل الرسمي لأخطر ثغرات تطبيقات الـ LLM مثل Prompt Injection وExcessive Agency.",
        "الدليل الهندسي الأساسي للفرق بين Workflows وAgents وبناء الحواجز الآمنة."
      ],
      "problems": []
    },
    "prod.ai.evals": {
      "goal": "استبدال الفحص العشوائي بمنظومة اختبارات تقييم آلية (Evals) تقيس الجودة والزمن والتكلفة.",
      "learn": "لماذا لا تكفي اختبارات الوحدة للأنظمة الاحتمالية، بناء Golden Dataset بحالات حدية حقيقية، الجمع بين Assertions حتمية وLLM-as-a-Judge معاير، متابعة مثلث الجودة/الزمن/التكلفة، وتجنب التلاعب بالمقاييس (Goodhart's Law).",
      "apply": "ابنِ Golden Dataset من 30 حالة (عادية، غامضة، وهجومية) لميزة الـ AI، وشغّل فحوصات آلية في CI، وسجل جدول مقارنة بين نسختين (نسبة النجاح، p95 Latency، وتكلفة الطلب).",
      "recall": "ما الفرق بين التقييم الحتمي وLLM-as-a-Judge؟ وكيف يظهر قانون Goodhart في مقاييس أنظمة الـ AI؟",
      "evidence": "منظومة Evals من 30 حالة تعمل بأمر واحد وتخرج جدول مقارنة قابل للتكرار بين نسختين.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "دليل عملي لبناء منظومة Evals حقيقية تمنع تراجع الجودة.",
        "منهجية منظمة لبناء مجموعات البيانات والمقيّمات الآلية ومتابعة التراجع."
      ],
      "problems": []
    },
    "prod.gate": {
      "goal": "تقييم جاهزية الخدمة بالكامل كقصة هندسية متكاملة لمقابلات FAANG L4/L5.",
      "learn": "مراجعة شاملة لـ architecture وADR وSLOs وbenchmarks وchaos tests وتجهيز عرض 10 دقائق بالإنجليزية يشرح القرارات والمفاضلات.",
      "apply": "أكمل README نهائيًا بالأرقام الفعلية، سجل عرضًا تقنيًا 10 دقائق بالإنجليزية عن الخدمة وأصعب عطل حللته، وتحقق من بنود البوابة الثلاثة من تشغيل نظيف.",
      "recall": "ما أكبر قيد في تصميمك الحالي؟ وما التغيير الأول الذي ستقوم به لو زاد الحمل 100 ضعفًا؟",
      "evidence": "اجتياز بنود البوابة الثلاثة من `docker compose up` نظيف مع تقرير k6 وسجل Chaos وعرض إنجليزي جاهز للمقابلات.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "قائمة فحص جاهزية الخدمة للإنتاج.",
        "مراجعة المفاضلات الموزعة النهائية."
      ],
      "problems": [
        "حساب أقصى قيمة عبر نافذة زمنية منزلقة بكلفة O(n)."
      ]
    },
    "int.formats": {
      "goal": "معرفة مراحل التوظيف وقياس مستواك الحالي بصدق قبل بناء خطة المحاكاة.",
      "learn": "اقرأ مراحل المقابلات (screen، coding، system/design، behavioral) وما يُقاس في كل مرحلة، مع الفرق بين شركات المنتج والخدمات.",
      "apply": "ابنِ مصفوفة مهارات (DSA، LLD، Concurrency، SQL، System Design، Production Systems، التواصل) بدرجة 1–5 وبدليل لكل درجة، ثم اختر أضعف ثلاثة محاور للأسابيع القادمة.",
      "recall": "ما المرحلة التي تقيس التواصل أكثر من الكود؟ ما دليلي على كل درجة وليس انطباعي؟",
      "evidence": "مصفوفة مهارات بأدلة وخطة محاكاة من 3 أولويات وتاريخ أول mock.",
      "sessionScope": "تقدير محتوى الجلسة: 120 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "شكل المراحل وكيفية الاستعداد.",
        "نموذج لشكل جولات شركة واحدة؛ لا تعممه."
      ],
      "problems": []
    },
    "int.coding": {
      "goal": "التفكير بصوت مسموع من القيود إلى كود مختبر.",
      "learn": "منهج ثابت: clarify، examples، approach (brute force ثم تحسين)، complexity، code، test؛ مع عبارات إنجليزية جاهزة لكل خطوة.",
      "apply": "حل مسألة medium غير مرئية في 45 دقيقة وأنت تتكلم بالإنجليزية بصوت عالٍ وتسجل نفسك؛ ثم راجع التسجيل وعدّ الخطوات المنسية.",
      "recall": "هل شرحت brute force والتحسين؟ هل سألت عن قيود المدخل؟",
      "evidence": "تسجيل أو نص للحل مع قائمة بالخطوات المنسية وscore/45min وأخطاء correctness والتواصل.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "اختر مسائل unseen متوسطة.",
        "مراجعة منهج الحل والتواصل.",
        "راجع طريقة الاستعداد لا إجابات جاهزة."
      ],
      "problems": [
        "two pointers مع حذف واحد وشرح الحالات الحدية بالإنجليزية."
      ]
    },
    "int.coding.method2": {
      "goal": "اختبار الكود يدويًا وتصحيح الأخطاء أمام المقابِل دون ارتباك.",
      "learn": "dry run على أمثلة وحالات حدية (empty، single، duplicates، overflow)؛ كيف تعلن عن خطأ وتصلحه بهدوء بالإنجليزية.",
      "apply": "حل مسألة جديدة بالمنهج كاملًا ثم نفّذ dry run على مثالين وحالة حدية قبل التشغيل؛ دوّن كل عبارة إنجليزية ترددت فيها.",
      "recall": "ما الحالات الحدية التي أنسى غالبًا؟ كيف أصف خطأً وجدته دون توتر؟",
      "evidence": "قائمة حالات حدية شخصية وحل مختبر يدويًا وقائمة 10 عبارات إنجليزية مفضلة للمقابلة.",
      "sessionScope": "تقدير محتوى الجلسة: 120 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مسألة جديدة لتطبيق المنهج.",
        "قائمة الأخطاء الشائعة في المقابلات."
      ],
      "problems": [
        "BFS متعدد المصادر مع حالات حدية واضحة (لا ماء/لا أرض)."
      ]
    },
    "int.set.arrays": {
      "goal": "حل ثلاث مسائل medium في المحور نفسه بعد تحديد النمط بسرعة.",
      "learn": "مراجعة أنماط sliding window، hash map، stack للتعبيرات، binary search على بيانات مرتبة بالزمن (prefix sum تأتي لاحقًا في مرحلة الخوارزميات).",
      "apply": "ثلاث مسائل unseen، 40–45 دقيقة لكل واحدة مع مؤقّت صارم؛ بعد كل مسألة اكتب النمط وسبب تأخرك إن وُجد.",
      "recall": "كيف عرفت النمط؟ ما أول إشارة في نص المسألة؟",
      "evidence": "جدول 3 مسائل: الزمن، النمط، النتيجة، وسبب أي تأخير؛ حل مؤجل واحد لما فشل.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "اختيار المسائل ومقارنة الحلول بعد المحاولة.",
        "مرجع أنماط arrays/strings."
      ],
      "problems": [
        "stack وتحليل تعبيرات بدون أقواس.",
        "sliding window يسمح بحذف عنصر واحد بالضبط.",
        "تصميم بنية مع binary search على الزمن."
      ]
    },
    "int.set.trees": {
      "goal": "حل مسائل medium على الأشجار مع شرح recursion وحالاتها الحدية.",
      "learn": "مراجعة DFS/BFS على الأشجار، وrecursion تُرجع أكثر من قيمة، وتسلسل/فك تسلسل الأشجار (serialization/deserialization).",
      "apply": "مسألتان unseen بمؤقّت 45 دقيقة لكل واحدة؛ اشرح بالإنجليزية لماذا اخترت DFS أو BFS.",
      "recall": "متى تحتاج الدالة العودية إلى إرجاع أكثر من قيمة؟ ما حالة الشجرة الفارغة؟",
      "evidence": "جدول المسألتين مع النمط والزمن والتعقيد وأخطاء الحالات الحدية.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مسائل trees متوسطة بعد المحاولة.",
        "مرجع أسئلة trees الشائعة."
      ],
      "problems": [
        "DFS بترتيب post-order يُرجع زوج (العمق، العقدة).",
        "ترميز وفك ترميز الشجرة بـ Preorder/BFS."
      ],
      "optionalProblems": [
        "تسلسل الشجرة الفرعية مع hash map."
      ]
    },
    "int.set.graphs": {
      "goal": "حل مسائل graph/BFS بمؤقّت واختيار التمثيل الصحيح.",
      "learn": "مراجعة BFS لأقصر مسار، coloring لثنائية الأجزاء، grid DFS، تمثيل الحالة كعقدة.",
      "apply": "ثلاث مسائل unseen بمؤقّت؛ اكتب لكل مسألة ما تمثله العقدة والحافة قبل الكود.",
      "recall": "ما العقدة وما الحافة؟ لماذا BFS وليس DFS؟",
      "evidence": "جدول 3 مسائل مع تعريف graph والتعقيد والنتيجة، ومسألة مؤجلة لما تعثرت فيه.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مسائل graphs متوسطة.",
        "مرجع أسئلة graphs."
      ],
      "problems": [
        "تلوين graph وكشف التعارض.",
        "BFS على فضاء حالات.",
        "grid DFS مع حالات الحافة."
      ]
    },
    "int.set.dp": {
      "goal": "تحديد الحالة والانتقال لمسائل DP متوسطة تحت الوقت.",
      "learn": "اكتب state وtransition وbase case ثم memoization ثم tabulation عند الحاجة؛ تعرف على التحويل إلى مسألة معروفة.",
      "apply": "ثلاث مسائل unseen، 40–45 دقيقة لكل مسألة؛ اكتب الحالة بجملة إنجليزية واحدة قبل الكود.",
      "recall": "ما معنى dp[i] بالضبط؟ ما الحالة الأساسية؟",
      "evidence": "جدول مسائل مع تعريف الحالة والتعقيد، وحل مؤجل بعد 48 ساعة لأصعب مسألة.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مسائل DP متوسطة.",
        "مرجع DP والأنماط."
      ],
      "problems": [
        "DP على intervals أو LCS مع العكس.",
        "ترتيب ثم DP على الكلمات.",
        "اختزال إلى House Robber."
      ]
    },
    "int.set.mixed": {
      "goal": "التبديل بين أنماط غير معروفة سلفًا وحل مسائل تصميم بنية.",
      "learn": "تمييز النمط من نص المسألة؛ مسائل تصميم صغيرة (design a data structure) وتحليل كلفة كل عملية.",
      "apply": "أربع مسائل unseen ثم لخص الأنماط وأي منها تعثرت فيه؛ اشرح تصميم الصنف بالإنجليزية.",
      "recall": "ما العمليات المطلوبة وكلفة كل منها؟",
      "evidence": "جدول 4 مسائل مع النمط والزمن والنتيجة وخريطة نقاط الضعف.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مسائل من أنماط مختلطة.",
        "مراجعة الأنماط."
      ],
      "problems": [
        "DP على graph صغير.",
        "تخزين تغييرات مع binary search.",
        "prefix products وحالة الصفر.",
        "تخزين مسبق وbinary search."
      ]
    },
    "int.review.coding": {
      "goal": "تحويل الفشل المسجل إلى تحسن يمكن قياسه.",
      "learn": "صنّف أخطاء الجلسات السابقة: نمط غير معروف، حالة حدية، تعقيد، تواصل، وقت؛ واختر علاجًا لكل صنف.",
      "apply": "أعد حل مسألتين فشلتا سابقًا من الصفر دون النظر إلى الحل، بمؤقّت 45 دقيقة لكل منهما.",
      "recall": "ما الصنف الأكثر تكرارًا من أخطائي؟ هل تحسن الزمن؟",
      "evidence": "جدول أخطاء مصنّف ونتيجتا إعادة الحل وخطة علاج لأكثر صنف تكرارًا.",
      "sessionScope": "تقدير محتوى الجلسة: 120 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "إعادة محاولة مسائل فشلت.",
        "مراجعة الأنماط الضعيفة."
      ],
      "problems": [
        "DP على grid مع بُعد الخطوات."
      ]
    },
    "int.mock.coding1": {
      "goal": "محاكاة مقابلة برمجة حقيقية بالإنجليزية مع شخص آخر.",
      "learn": "ضبط الجلسة: 45 دقيقة، مشاركة كود، تبادل الأدوار؛ كيف تطلب تلميحًا وتتلقى ملاحظات.",
      "apply": "أجرِ mock مع Pramp أو صديق أو interviewing.io؛ اطلب ملاحظات مكتوبة عن التواصل والصحة والتعقيد، ثم اكتب تأملًا.",
      "recall": "ما أول لحظة فقدت فيها الخيط؟ ماذا طلب المقابِل ولم أقدمه؟",
      "evidence": "سجل mock 1: المسائل، النتيجة، ملاحظات المقابِل، وتأمل مكتوب بثلاث نقاط تحسين.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "محاكاة مع نظير بالإنجليزية.",
        "بديل أو إضافة لمحاكاة مع مقابِلين."
      ],
      "problems": [
        "مسألة قصيرة لعبارة شرح واضحة وعدّ.",
        "مؤشرات وحالات حدية."
      ]
    },
    "int.mock.coding2": {
      "goal": "تطبيق ملاحظات mock 1 وقياس التحسن.",
      "learn": "راجع تأمل mock 1؛ اختر هدفًا واحدًا (مثل أسئلة التوضيح أو dry run) لتطبقه في هذه الجلسة.",
      "apply": "أجرِ mock ثانٍ بالمنصة نفسها أو نظير مختلف؛ سجّل هل ظهر التحسن في هدفك.",
      "recall": "هل تحقق هدفي؟ ما الفرق عن mock 1؟",
      "evidence": "سجل mock 2: مقارنة بـ mock 1، ملاحظات المقابِل، وتأمل مكتوب.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "محاكاة ثانية مع شخص مختلف.",
        "خيار بديل للمحاكاة."
      ],
      "problems": [
        "heap ومحاكاة أحداث.",
        "استغلال بنية الشجرة لتقليل الزمن."
      ]
    },
    "int.mock.coding3": {
      "goal": "محاكاة ثالثة بمسائل جديدة وتقدير الجاهزية.",
      "learn": "اختر مقابِلًا أو منصة مختلفة لتجنب التعود؛ ركز على إدارة الوقت.",
      "apply": "أجرِ mock ثالثًا ثم قارن الثلاثة في جدول واحد (صحة، تواصل، وقت).",
      "recall": "أي محور ما زال أضعف؟",
      "evidence": "سجل mock 3 وجدول مقارنة ثلاثي وخطة علاج لأضعف محور.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "محاكاة ثالثة.",
        "بديل أو إضافة."
      ],
      "problems": [
        "prefix/suffix وتقسيم المسألة.",
        "DFS مع hash map."
      ]
    },
    "int.ai.coding": {
      "goal": "التدرب على جولة البرمجة بمساعدة AI: 60 دقيقة داخل CoderPad مع مساعد AI، مع التحقق من ناتجه واختباره وشرح المفاضلات.",
      "learn": "الجولة (كما نُشر عنها علنًا بخصوص Meta؛ تأكد من الصيغة الحالية مع المُوظِّف): 60 دقيقة، AI مدمج في CoderPad؛ يقيس التقييم قدرتك على صياغة prompt واضح، قراءة الناتج نقديًا، اكتشاف الأخطاء، كتابة الاختبارات، وتحمل مسؤولية الكود النهائي؛ ليس الهدف أن يحل AI بدلًا عنك.",
      "apply": "في بيئة بسيطة (محرر مع مساعد AI) حل مسألتين بمدة 60 دقيقة: ابدأ بـ prompt يحدد القيود والأمثلة، اقرأ ناتج AI سطرًا سطرًا، اكتب اختبارات حدية تكسره، صحّح، ثم اشرح بصوت عالٍ التعقيد والبدائل ولماذا قبلت أو رفضت اقتراحه. سجل شاشتك وصوتك.",
      "recall": "ما الذي طلبته من AI ولماذا؟ ما الخطأ الذي اكتشفته فيه؟ ما الحالات الحدية التي اختبرتها قبل الاعتماد على الحل؟",
      "evidence": "تسجيل أو سجل لجلسة 60 دقيقة: الـ prompts المستخدمة، أخطاء AI المكتشفة، اختبارات الحالات الحدية، وقائمة المفاضلات المشروحة لكل مسألة.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "منهج المقابلة التقليدي الذي ما زال أساس الجولة حتى مع AI.",
        "بيئة CoderPad المجانية لتدريب نفس واجهة الجولة.",
        "تحقق من تفاصيل الجولة الحالية في الموقع الرسمي لأنها قد تتغير."
      ],
      "problems": [
        "تصميم بنية مع bucketing بالوقت؛ مناسبة لتطوير الحل على مراحل مع AI واختباره.",
        "sweep line أو ordered map للحد الأقصى للتداخل؛ تحقق من اقتراحات AI عبر اختبارات حدية."
      ]
    },
    "int.design": {
      "goal": "تقديم تصميم أولي واضح ثم توسيعه وفق متطلبات إضافية.",
      "learn": "إطار ثابت: requirements (functional/non-functional)، تقدير الحمل، API، schema، high-level design، bottlenecks، failure modes، tradeoffs؛ DDIA اختياري.",
      "apply": "صمّم على الورق نظام URL shortener بالإطار نفسه وبالإنجليزية بصوت عالٍ؛ اسأل عن الحمل والاتساق قبل الرسم.",
      "recall": "ما أبسط تصميم؟ ما نقطة الاختناق؟ ما ضمان منع التكرار؟",
      "evidence": "رسم ومفاضلات وfailure/recovery لتصميم واحد مع قائمة أسئلة توضيح.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "إطار وخطوات إجابة تصميم النظام.",
        "مراجعة محور system design.",
        "مرجع اختياري لمفردات الموثوقية وقابلية التوسع وقابلية الصيانة."
      ],
      "problems": []
    },
    "int.design.mock1": {
      "goal": "تصميم نظام حجز الموارد أمام مقابِل مع منع الحجز المزدوج.",
      "learn": "متطلبات الحجز، مفاتيح فريدة وtransactions أو locks، idempotency، الاتساق مقابل التوفر.",
      "apply": "أجرِ mock لتصميم نظام حجز (45–60 دقيقة) مع شخص أو مسجّلًا نفسك، واختمه بـ 5 دقائق Red-Team تنتقد فيها تصميمك وتحاول كسره أولًا (أضعف نقطتي فشل + ثغرة تفويض/أمان)؛ اطلب ملاحظات على التواصل والمفاضلات.",
      "recall": "كيف تمنع الحجز المزدوج؟ وما أول ثغرة قد تستغلها أو تكسرها في تصميمك أنت؟",
      "evidence": "سجل mock 1: رسم، مفاضلات، failure/recovery، نقد ذاتي 5 دقائق، وملاحظات المقابِل.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مقابلات system design مع مقابِلين.",
        "قائمة أسئلة ومراجع."
      ],
      "problems": []
    },
    "int.design.mock2": {
      "goal": "تطبيق الإطار على تصميم مختلف ومقارنته بـ mock 1.",
      "learn": "خوارزميات rate limiting (token bucket، sliding window) أو طوابير الإشعارات وإعادة المحاولة وbackpressure.",
      "apply": "أجرِ mock ثانيًا بتصميم مختلف؛ قارن بين الإطارين وحدد ما حسّنته منذ mock 1.",
      "recall": "أين يخزَّن العدّاد؟ كيف تتعامل مع فشل الخدمة؟",
      "evidence": "سجل mock 2: رسم ومفاضلات ومقارنة مكتوبة بـ mock 1.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مراجع أو محاكاة إضافية.",
        "مرجع اختياري للتعمق في طوابير الرسائل وضمانات التسليم والمستهلكين."
      ],
      "problems": []
    },
    "int.design.deepdive": {
      "goal": "الوصول إلى عمق L4/E4/SDE II: تقدير سعة مبرر، مفاضلات صريحة، وتحليل أنماط الفشل لمكوّن واحد.",
      "learn": "اختر مكوّنًا من تصميم سابق (مثل التخزين أو الـ queue أو الـ cache) وعمّقه: تقدير QPS والتخزين والعرض الترددي (back-of-envelope) بأرقام، مقارنة خيارين بجدول مفاضلات، ثم failure modes: ماذا لو سقطت العقدة، تأخر النسخ، تكرار الرسائل، hot key، أو اختراق حدود الصلاحيات والأمان.",
      "apply": "اكتب وثيقة صفحتين لمكوّن واحد: تقدير السعة بالأرقام والفرضيات، جدول مفاضلات (consistency مقابل availability، latency مقابل cost)، وخمسة أنماط فشل + ثغرة أمان Red-Team بخطة اكتشاف وتعافٍ؛ ثم اشرحها وانتقدها بالإنجليزية في 15 دقيقة.",
      "recall": "كيف حسبت عدد الخوادم؟ ما أقوى حجة ضد تصميمك نفسه وكيف تعالج فشل حدود الصلاحيات؟",
      "evidence": "وثيقة صفحتين بتقدير سعة مرقّم وجدول مفاضلات وخمسة failure modes + نقد أمني ذاتي مع تسجيل شرح 15 دقيقة.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "ملخصات مجانية لتقدير السعة والمفاضلات ومكونات النظام.",
        "إطار الإجابة وما يُتوقع عند مستوى L4.",
        "قراءة اختيارية لتعميق تحليل أنماط الفشل: الأعطال الجزئية وأعطال الشبكة والـ timeouts واكتشاف العقد الفاشلة."
      ],
      "problems": []
    },
    "int.design.mock3": {
      "goal": "تصميم جديد بمعايير L4: تقدير سعة وتحليل مفاضلات وأنماط فشل أمام مقابِل.",
      "learn": "طبّق ما كتبته في الجلسة العميقة على تصميم غير مألوف (مثل chat أو news feed أو file storage)؛ ابدأ بالمتطلبات ثم الحمل ثم التصميم العام ثم تعمق في مكوّن يختاره المقابِل.",
      "apply": "أجرِ mock تصميم جديدًا بعمق L4 (45–60 دقيقة) مع شخص أو مسجّلًا نفسك، مع تخصيص آخر 5 دقائق لمحاولة كسر معماريتك بنفسك (أضعف SPOF، حدود التفويض، وقفزة التكلفة/الزمن) قبل أسئلة المقابِل؛ وقارنه بـ Mock 1 (وMock 2 لو نفذته).",
      "recall": "ما تقديري للحمل وكيف أثر على التصميم؟ ما الذي ينكسر أولًا لو حاولت تفنيد افتراضاتي بنفسي؟",
      "evidence": "سجل mock 3: رسم، أرقام السعة، مفاضلات، failure modes، نقد Red-Team ذاتي، ملاحظات المقابِل ومقارنة بالـ mocks السابقة.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "محاكاة تصميم مع مقابِل ذي خبرة.",
        "بديل بمقابِل نظير.",
        "قائمة مراجعة قبل الجلسة."
      ],
      "problems": []
    },
    "int.stories": {
      "goal": "تحديد القصص الصادقة وصياغة مسودات واضحة.",
      "learn": "استخدم Situation, Task, Action, Result؛ اذكر ما قمت به أنت وأثرًا يمكن الدفاع عنه؛ أنواع الأسئلة: ownership وconflict وfailure وambiguity وlearning وimpact.",
      "apply": "اكتب 6–8 مسودات قصص حقيقية من مشاريعك وتعلمك، كل واحدة في نصف صفحة، ثم صنفها بحسب نوع السؤال.",
      "recall": "هل النتيجة صادقة؟ ما الدليل؟ ما الذي كنت ستغيره؟",
      "evidence": "ست مسودات على الأقل بنتيجة وتعلم، مع خريطة بين القصص وأنواع الأسئلة.",
      "sessionScope": "تقدير محتوى الجلسة: 120 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "نماذج أسئلة سلوكية وطريقة الإجابة.",
        "مرجع لأسئلة سلوكية؛ خصص القصص لتجاربك الحقيقية."
      ],
      "problems": []
    },
    "int.stories.refine": {
      "goal": "تحويل المسودات إلى إجابات 1–2 دقيقة قابلة للتكرار.",
      "learn": "اختصر الخلفية، أبرز أثرك الشخصي بـ I لا we، واستعد لأسئلة المتابعة؛ لا تضف تفاصيل غير حقيقية.",
      "apply": "سجّل صوتك بكل قصة بالإنجليزية في 1–2 دقيقة؛ راجع التسجيل وحدّد الحشو وأعد التسجيل.",
      "recall": "ما سؤال المتابعة الأصعب لكل قصة؟",
      "evidence": "ست إجابات مسجلة بالإنجليزية مع نتيجة وتعلم وأسئلة متابعة جاهزة.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "نصائح الصياغة والمتابعة.",
        "مراجعة مبادئ القيادة كأمثلة، لا كنصوص للحفظ."
      ],
      "problems": []
    },
    "int.behavioral.mock": {
      "goal": "محاكاة مقابلة سلوكية كاملة مع شخص آخر.",
      "learn": "عشرة أسئلة سلوكية عشوائية؛ إدارة الصمت، طلب لحظة للتفكير، وإنهاء الإجابة بنتيجة.",
      "apply": "أجرِ mock سلوكيًا 30–45 دقيقة مع نظير أو Pramp أو interviewing.io؛ اطلب ملاحظات على الوضوح والصدق.",
      "recall": "هل أجبت عن السؤال المطروح؟ هل قصتي صادقة؟",
      "evidence": "سجل mock: الأسئلة، ملاحظات المقابِل، وتعديل واحد على كل قصة ضعيفة.",
      "sessionScope": "تقدير محتوى الجلسة: 120 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "محاكاة سلوكية مع نظير.",
        "بديل أو إضافة."
      ],
      "problems": []
    },
    "int.company.amazon": {
      "goal": "ربط قصصك الصادقة بمبادئ Amazon Leadership Principles وإثبات الجاهزية بـ mock سلوكي مُقيَّم.",
      "learn": "اقرأ الـ16 Leadership Principles من الصفحة الرسمية (Customer Obsession، Ownership، Dive Deep، Bias for Action، Deliver Results ...)؛ لكل مبدأ اكتب سؤالًا متوقعًا ومؤشرًا على إجابة قوية، مع التركيز على data وmetrics وownership عند مستوى SDE II.",
      "apply": "في بنك القصص (Story bank) بالتطبيق اربط كل قصة STAR بمبدأين على الأقل بحيث تغطي المبادئ الستة عشر دون تكرار القصة نفسها أكثر من مرتين؛ ثم أجرِ AI behavioral mock واحدًا في التطبيق بإطار Amazon واستعد لأسئلة المتابعة؛ وأخيرًا حل مجموعة coding قصيرة من مسألتين بمؤقّت 45 دقيقة لكل منهما.",
      "recall": "ما أقوى قصة لـ Ownership وDive Deep؟ ما الأثر الرقمي لكل قصة؟ ما مبدأ لا تغطيه أي قصة؟",
      "evidence": "جدول تغطية المبادئ الـ16 بالقصص في بنك القصص + نتيجة AI behavioral mock بدرجة 3 أو أكثر (مع الملاحظات) + جدول المسألتين (الزمن، النمط، النتيجة).",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "المصدر الرسمي للمبادئ الستة عشر؛ استخدمه لصياغة قصصك لا لحفظ إجابات.",
        "أمثلة SDE II من Amazon: coding وsystem design والسلوك.",
        "أسئلة سلوكية وكيف تُقيَّم إجاباتك."
      ],
      "problems": [
        "trie أو binary search على قائمة مرتبة لاقتراحات البحث، سؤال شائع بنكهة Amazon.",
        "queue كنافذة زمنية منزلقة؛ مسألة تصميم صغيرة لشرح التعقيد."
      ]
    },
    "int.company.google": {
      "goal": "تغطية Googleyness & Leadership وربط قصصك بها وإثبات الجاهزية بـ mock سلوكي مُقيَّم.",
      "learn": "اقرأ صفحة Google عن كيفية التوظيف: التفكير العام (general cognitive ability)، role-related knowledge، Leadership، وGoogleyness (التواضع، التعاون، راحة الغموض، التركيز على المستخدم)؛ لكل سمة اكتب مثالًا من تجربتك الصادقة.",
      "apply": "اربط في بنك القصص قصصًا بسمات Googleyness وLeadership (ambiguity، collaboration، feedback، emergent leadership)؛ أجرِ AI behavioral mock واحدًا بإطار Google؛ ثم حل مسألتين coding بمؤقّت مع شرح الحل بصوت عالٍ والتركيز على البدائل والتعقيد.",
      "recall": "متى قدت دون سلطة رسمية؟ كيف تعاملت مع غموض المتطلبات؟ ما تغذية راجعة غيّرت سلوكي؟",
      "evidence": "جدول تغطية Googleyness وLeadership بالقصص + نتيجة AI behavioral mock بدرجة 3 أو أكثر + جدول المسألتين.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "الصفحة الرسمية لمراحل المقابلة وما يُقاس في كل مرحلة.",
        "صياغة إجابات سلوكية قابلة للقياس.",
        "منهج الحل والتواصل في المقابلة البرمجية."
      ],
      "problems": [
        "binary search على القيمة أو heap؛ قارن بين حلين وبرر الاختيار كما يتوقع Google.",
        "DFS لتحديد الجزيرة ثم multi-source BFS لأقصر جسر؛ دمج نمطين في مسألة واحدة."
      ]
    },
    "int.company.meta": {
      "goal": "فهم إشارات Meta في المقابلة السلوكية (Move Fast، Focus on Impact، Be Direct، Build Social Value) وربط قصصك بها.",
      "learn": "اقرأ ما تنشره Meta عن المقابلات: الإشارات (signals) مثل التعامل مع الغموض، القيادة بالتأثير، التواصل المباشر، وتحمل الصراع؛ ركز على الأثر المقاس وسرعة التنفيذ بجودة.",
      "apply": "اربط قصصك في بنك القصص بإشارات Meta (conflict resolution، growing continuously، embracing ambiguity، driving results)؛ أجرِ AI behavioral mock واحدًا بإطار Meta؛ ثم حل مسألتين coding بسرعة وبشرح مباشر دون إطالة.",
      "recall": "ما قصتي عن صراع حُلّ بصراحة واحترام؟ ما الأثر المقاس؟ كيف أكون مباشرًا دون حدة؟",
      "evidence": "جدول إشارات Meta بالقصص + نتيجة AI behavioral mock بدرجة 3 أو أكثر + جدول المسألتين مع النمط والزمن.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "الموقع الرسمي: صفحات الاستعداد للمقابلات والقيم والأدوار.",
        "نماذج أسئلة وإجابات سلوكية.",
        "مسائل بإيقاع سريع للتدريب على سرعة Meta."
      ],
      "problems": [
        "counting أو sort بمفتاح مخصص؛ مسألة نصوص قصيرة تُحل بسرعة ويُشرح الاختيار بوضوح.",
        "BFS مع إحداثيات وفرز؛ يختبر دقة قواعد الترتيب والحالات الحدية."
      ]
    },
    "int.company.apple": {
      "goal": "ربط قصصك بقيم Apple في الحرفية (craftsmanship) والتعاون والاهتمام بالتفاصيل وتجربة المستخدم.",
      "learn": "اقرأ صفحة Apple Careers وما تقوله عن الفرق والتعاون والخصوصية والجودة؛ جهّز أمثلة على اهتمامك بالتفاصيل، وتعاونك عبر الفرق، وقرارات رفضت فيها حلًا سريعًا لصالح الجودة.",
      "apply": "اربط في بنك القصص قصصًا بالحرفية والتعاون وتحمل المسؤولية الفنية والخصوصية؛ أجرِ AI behavioral mock واحدًا بإطار Apple؛ ثم حل مسألتين coding بتركيز على نظافة الكود والحالات الحدية.",
      "recall": "متى حسّنت جودة شيء لا يراه المستخدم؟ كيف تتعاون مع من يخالفك الرأي؟ ما تفصيلة أنقذت المشروع؟",
      "evidence": "جدول تغطية الحرفية والتعاون بالقصص + نتيجة AI behavioral mock بدرجة 3 أو أكثر + جدول المسألتين مع اختبارات للحالات الحدية.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "الصفحة الرسمية عن الفرق والقيم وطبيعة العمل.",
        "هيكلة إجابات القصص بوضوح.",
        "مراجعة نظافة الكود واختبار الحالات الحدية."
      ],
      "problems": [
        "محاكاة مع حدود متحركة؛ حرفية في التعامل مع الحالات الحدية دون أخطاء off-by-one.",
        "تصميم بنية بعمليات O(1) بخرائط وقوائم مترابطة؛ يختبر الحرفية في التصميم والتنفيذ."
      ]
    },
    "int.company.netflix": {
      "goal": "قراءة Netflix Culture Memo بعمق وربط قصصك بقيمها: Freedom and Responsibility وCandor وContext not Control.",
      "learn": "اقرأ الـ culture memo الرسمية: judgment، selflessness، courage، communication، inclusion، integrity، passion، innovation، curiosity؛ افهم مفهوم keeper test والفرق بين الحرية والمسؤولية، وجهّز أمثلة على قرارات اتخذتها بسياق لا بتعليمات.",
      "apply": "اربط قصصك في بنك القصص بقيم المذكرة (candid feedback، ownership عالٍ، قرار مستقل بسياق ناقص)؛ أجرِ AI behavioral mock واحدًا بإطار Netflix؛ ثم حل مسألتي تصميم بنية بيانات بكلفة O(1) أو O(log n) مع شرح المفاضلات.",
      "recall": "متى أعطيت أو تلقيت feedback صريحًا؟ ما قرار اتخذته بمسؤولية دون موافقة مسبقة؟ كيف أشرح مفهوم keeper test بأمانة؟",
      "evidence": "ملخص كل قيمة في المذكرة بمثال من قصصك + نتيجة AI behavioral mock بدرجة 3 أو أكثر + جدول المسألتين.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "المصدر الرسمي لمذكرة الثقافة؛ اقرأها كاملة لا ملخصاتها.",
        "الأدوار الحالية وصفحات الفرق والقيم.",
        "صياغة الإجابات بصدق ووضوح."
      ],
      "problems": [
        "heap أو sorted set مع lazy deletion؛ تصميم نظام ترتيب بتحديثات متكررة.",
        "hash map من مجموعات الفهارس مع مصفوفة؛ O(1) مع تكرار القيم."
      ]
    },
    "int.company.microsoft": {
      "goal": "ربط قصصك بقيم Microsoft: growth mindset وrespect وintegrity وaccountability والتعاون بين الفرق.",
      "learn": "اقرأ صفحات Microsoft Careers عن الثقافة والقيم: growth mindset (learn-it-all مقابل know-it-all)، diversity and inclusion، One Microsoft؛ جهّز أمثلة على التعلم من الفشل وطلب المساعدة وتطوير الآخرين.",
      "apply": "اربط في بنك القصص قصصًا بعقلية النمو (تعلم من فشل، feedback، مهارة جديدة) والتعاون وتحمل المسؤولية؛ أجرِ AI behavioral mock واحدًا بإطار Microsoft؛ ثم حل مسألتين coding واشرح كيف تحسنت الإجابة بعد تلميح.",
      "recall": "ما أكبر فشل علّمني؟ كيف طلبت مساعدة؟ كيف علّمت زميلًا شيئًا جديدًا؟",
      "evidence": "جدول تغطية growth mindset والقيم بالقصص + نتيجة AI behavioral mock بدرجة 3 أو أكثر + جدول المسألتين.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "الصفحة الرسمية عن الثقافة والأدوار وعملية التوظيف.",
        "أسئلة التعلم من الفشل والتعاون.",
        "مراجعة منهج الحل والتواصل."
      ],
      "problems": [
        "stack أو DFS كمؤشر كسول؛ تصميم iterator نظيف.",
        "تحليل نصوص بحالات حدية كثيرة؛ يختبر الدقة وأسلوب التقسيم إلى حالات."
      ]
    },
    "int.project": {
      "goal": "عرض مشروع Aldiwan (المشروع الأساسي) من طلب المستخدم حتى حفظ البيانات والتعامل مع الأعطال، مع إبقاء GoldenTent كاحتياطي لأسئلة تعدد العملاء. ملاحظة: حدّث العرض ده في أغسطس بعد ما تخلّص مشروع الإنتاج الموزّع.",
      "learn": "الأساسي — Aldiwan (منصة شعر عربي، السعودية عن بُعد، يونيو 2026–الحاضر): الدور — Backend Developer & Development Manager مسؤول عن الباك إند بـ PHP 8 / Laravel / MySQL وتطوير المنتج بالكامل (+ تطبيق Flutter بمساعدة AI). النطاق — بحث بالقصائد والشعراء والاقتباسات بفلاتر البحر والقافية والشكل والعصر والموضوع والبلد، قراءة RTL بيت ببيت، شروحات وصوتيات، مجتمع (منشورات وصور وتعليقات ومتابعات)، ومساعد Bayan AI. الاحتياطي لأسئلة تعدد العملاء — GoldenTent (يناير–ديسمبر 2023): المطور الوحيد لمنصة SaaS متعددة العملاء من الصفر بـ Laravel بـ subdomain routing لكل عميل، قواعد بيانات معزولة، صلاحيات (Owner/Technician/Customer Support)، تكاملات WhatsApp Business API وSalla/Zid/Daftra webhooks، خريطة Leaflet، وقوالب متاجر قابلة للتخصيص.",
      "apply": "جهّز عرض 10 دقائق بالإنجليزية لـ Aldiwan واملأ الأرقام اللي لسه مش مقاسة بنفسك: مقاييس Aldiwan [USERS / DAU]، [DATASET SIZE / POEMS]، [SEARCH LATENCY p95]، [MAIN BOTTLENECK / FAILURE MODE]؛ ومقاييس GoldenTent الاحتياطية [TENANT COUNT]، [WEBHOOK VOLUME]. قدّم العرض + 10 أسئلة متابعة (منها سؤالان على الأقل عن تعدد العملاء بالإجابة من GoldenTent) وسجّل نقاط الغموض. تذكير: راجعه في أغسطس بعد مرحلة الإنتاج.",
      "recall": "هل وضّحت دورك الشخصي («أنا» مش «إحنا»)، وتنازلاً تقنياً حقيقياً، وإيه أول حاجة هتتكسر لو الحمل زاد 10 أضعاف؟",
      "evidence": "ملخص عرض مكتمل لـ Aldiwan (مع احتياطي GoldenTent لتعدد العملاء)، مقاييسك الشخصية مكتوبة، تسجيل 10 دقائق بالإنجليزية، وإجابات 10 أسئلة متابعة (يتحدث في أغسطس بمشروع الإنتاج).",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "قارن شكل الاستعداد، لا تتبنى صيغة واحدة لكل الشركات.",
        "ربط المشروع بأسئلة السلوك والقرارات."
      ],
      "problems": []
    },
    "int.cv": {
      "goal": "عرض صادق ومقروء لخبرتك الحالية ومشاريعك.",
      "learn": "بنية سيرة من صفحة واحدة، كلمات مفتاحية صادقة، README واضح لمشاريعك الحالية (تشغيل، قرارات، حدود)، وملف LinkedIn متسق.",
      "apply": "اكتب السيرة بخبرتك العملية الحالية مع مسودة نقاط لـ Aldiwan وGoldenTent (اضبط الأرقام بعد عرض المشروع يوم 2027-03-27)، وظبّط README لمشاريعك على GitHub وحدّث LinkedIn؛ اطلب مراجعة من شخص واحد على الأقل. (حدّثها بمشروع الإنتاج في أغسطس).",
      "recall": "هل كل سطر يمكنني الدفاع عنه بسؤال متابعة؟",
      "evidence": "سيرة PDF وREADME محدّث لمشاريعك وملف LinkedIn محدّث، وملاحظات مراجعة مطبقة.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "إرشادات صياغة السيرة الذاتية.",
        "ما يجب أن يتضمنه README."
      ],
      "problems": []
    },
    "int.jobsearch": {
      "goal": "بناء خط تقديم منظم وفهم أساسيات العرض والراتب دون وعود.",
      "learn": "قائمة شركات مستهدفة، تتبع التقديمات والمتابعة، رسائل تواصل قصيرة بالإنجليزية، أساسيات العرض والتفاوض؛ لا ضمان للنتيجة.",
      "apply": "أنشئ جدول تتبع بـ 15 شركة مستهدفة مع حالة وموعد متابعة، واكتب رسالتين بالإنجليزية (تقديم وتواصل مع مُوظِّف). هذه مرحلة تحضير فقط: ابدأ إرسال التقديمات وطلب الإحالات بعد إنهاء أساس الكودنج وأساسيات تصميم النظم (حوالي يونيو).",
      "recall": "ما معيار اختيار الشركة؟ كيف أتابع دون إزعاج؟",
      "evidence": "جدول تتبع ورسالتان جاهزتان وملاحظة بأساسيات العرض وما تريد التفاوض عليه.",
      "sessionScope": "تقدير محتوى الجلسة: 120 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "أساسيات التفاوض على العروض.",
        "مراحل التقديم والمتابعة."
      ],
      "problems": []
    },
    "int.review.final": {
      "goal": "جمع الأدلة وتحديد الثغرات الأخيرة قبل قرار الجاهزية.",
      "learn": "راجع سجلات المسائل والـ mocks والقصص وجدول الأخطاء المصنّف ومصفوفة المهارات من أول جلسة.",
      "apply": "أعد تقييم مصفوفة المهارات وقارنها بالأولى؛ حل مسألة جديدة بمؤقّت وطبّق المنهج كاملًا.",
      "recall": "ما الذي تغير منذ المصفوفة الأولى؟ ما أضعف محور الآن؟",
      "evidence": "مصفوفة محدّثة بأدلة وقائمة بما يلزم إعادته قبل البوابة.",
      "sessionScope": "تقدير محتوى الجلسة: 120 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مسألة أخيرة بمؤقّت.",
        "مراجعة سريعة لجولات الشركات."
      ],
      "problems": [
        "مراجعة DP على grid"
      ]
    },
    "int.mastery": {
      "goal": "قرار جاهزية مبني على دليل حديث لا على إكمال المحتوى.",
      "learn": "راجع مصفوفة المهارات، سجل المحاولات المؤجلة، أسئلة لم تحل وملاحظات mocks.",
      "apply": "هذه بوابة تراكمية لا جلسة واحدة: اجمع 10 مسائل unseen medium (45 دقيقة لكل مسألة) عبر جلسات متعددة، ثم 3 coding mocks و2 design mocks و6 قصص STAR، كل منها موثق في جلسة مستقلة.",
      "recall": "ما أضعف محور؟ هل ظهر التحسن في حل مؤجل مستقل؟",
      "evidence": "الحد: 7/10 mediums وشرح صحيح، 3+2 mocks، 6 قصص؛ الضعف يعيدك لوحدة محددة لا لبداية المسار.",
      "sessionScope": "تقدير محتوى الجلسة: 150 دقيقة؛ أوقات المؤقّت تتبع تقسيمك في الإعدادات.",
      "resources": [
        "مصدر لاختيار مسائل لم تتدرب عليها."
      ],
      "problems": [
        "DFS مع memoization كاختبار نهائي بالمنهج كاملًا."
      ]
    }
  }
};
