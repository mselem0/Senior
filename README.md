# Senior — سنيور

[العربية](#العربية) | [English](#english)

<a name="العربية"></a>

## العربية

### إيه هو سنيور؟

سنيور خطة مذاكرة وتطبيق يشتغل على جهازك، للمهندس اللي بعد عن الأساسيات أو اشتغل على أدوات بس.
الهدف إنك ترجع قوي في الأساسيات وتجهز لمقابلات مستوى mid/senior في الشركات الكبيرة.
كل حاجة محلية على جهازك: التقدم والملاحظات بتتخزن عندك.

### إيه اللي جواه

- 9 مراحل: C++ وهياكل البيانات والخوارزميات وهندسة البرمجيات والتصميم والأنظمة الموزعة والـ production والمقابلات.
- خطة يومية بحوالي 199 يوم أساسي و20 جلسة للمسار المهني، على 6 أيام في الأسبوع.
- الكتب بتفتح على الصفحات المطلوبة بالظبط.
- مسائل LeetCode مجانية.
- مراجعة متباعدة بخوارزمية FSRS.
- محرر كود بيشغّل C++ وPython.
- معمل لتصميم الأنظمة (system design).
- مسار للمقابلات وبنك قصص.

### المتطلبات

- Node 20 أو أحدث
- Python 3.10 أو أحدث (المكتبة القياسية بس)
- git
- اختياري: g++ أو clang لتشغيل C++ داخل التطبيق
- اختياري: أداة ذكاء اصطناعي (CLI أو مفتاح Gemini) لميزات المساعد
- الأنظمة: macOS وLinux. على Windows ممكن عبر WSL، لكن لم يُختبر.

### التشغيل السريع

```sh
git clone https://github.com/mselem0/Senior.git
cd Senior/app
npm install
npm run build
cd ..
python3 tracker/server.py 8765
```

افتح العنوان ده في المتصفح:

```
http://localhost:8765/app/
```

على macOS: دوس مرتين على الملف ده بيبني ويشغّل كل حاجة:

```
Start-Senior.command
```

### مجلد المذاكرة الأول

الملف ده موجود في المستودع، ولو عايز تعيد بناءه:

```
Study-Volumes/Vol1-CPP.pdf
```

```sh
python3 tools/study-pdf/build.py vol1_cpp
```

ده محتاج مكتبة pypdf ومتصفح Chrome (المسار مكتوب للـ macOS).

### فين بياناتك

- التقدم بيتحفظ في `tracker-data/`
- ملاحظاتك في `My-Study-Notes/`

المجلدين محليين ومتجاهلين من git. اعمل منهم نسخة احتياطية.

### هيكل المشروع

```
app/        واجهة React + Vite، والمنهج في app/src/data
tracker/    خادم Python المحلي (الحالة، الكتب، المساعد، مشغّل الكود)
tools/      أدوات البناء (المنهج، مجلدات PDF، تطبيق macOS)
mac/        مصدر تطبيق macOS الأصلي
docs/       ملاحظات التصميم
1-C++/ 2-Data Structure/ 3-Algorithms/ 4-Design Pattern/ Extra/   الكتب
```

### التطوير

```sh
cd app
npm run dev
npm test
npm run build
```

اختبارات خادم Python، من جذر المستودع:

```sh
python3 -m unittest discover -s tracker -p "test_*.py"
```

### المساهمة

- افتح issue أو pull request.
- شغّل `npm test` قبل أي PR.
- تغييرات المحتوى لازم تبقي اختبار `content-audit.test.js` ناجح.

### المصادر والشكر

- فيديو الموارد من Mohamed Mosharaf.
- NeetCode.
- الكتب ملك مؤلفيها وناشريها، ومش مشمولة برخصة المشروع.

### الرخصة

الكود تحت رخصة MIT، التفاصيل في `LICENSE`. ملفات الكتب غير مشمولة.

---

<a name="english"></a>

## English

### What is Senior?

Senior is a study plan plus a local app for engineers who drifted from the fundamentals, or who worked mostly with tools, and want to prepare for mid/senior roles at large tech companies.
Everything runs locally: your progress and notes stay on your machine.

### What is inside

- 9 stages: C++, data structures, algorithms, software engineering, design, distributed systems, production services, and interviews.
- A daily plan of about 199 main days plus 20 career sessions, 6 days a week.
- Books open at the exact pages to read.
- Free LeetCode problems.
- Spaced review using FSRS.
- A code editor that runs C++ and Python.
- A system-design lab.
- An interview track with a story bank.

### Requirements

- Node 20+
- Python 3.10+ (standard library only)
- git
- Optional: g++ or clang for the in-app C++ runner
- Optional: an AI CLI or a Gemini API key for the mentor features
- Platforms: macOS and Linux. Windows via WSL is untested.

### Quick start

```sh
git clone https://github.com/mselem0/Senior.git
cd Senior/app
npm install
npm run build
cd ..
python3 tracker/server.py 8765
```

Then open:

```
http://localhost:8765/app/
```

On macOS you can double-click `Start-Senior.command` instead; it builds and starts everything.

### Study volume

`Study-Volumes/Vol1-CPP.pdf` is included. To rebuild it:

```sh
python3 tools/study-pdf/build.py vol1_cpp
```

This needs pypdf and Google Chrome (the Chrome path in the script is for macOS).

### Where your data lives

- Progress: `tracker-data/`
- Notes: `My-Study-Notes/`

Both are local and ignored by git. Back them up.

### Project structure

```
app/        React + Vite frontend; the curriculum is in app/src/data
tracker/    local Python server (state, books, mentor, code runner)
tools/      build tools (curriculum, PDF volumes, macOS app)
mac/        native macOS app source
docs/       design notes
1-C++/ 2-Data Structure/ 3-Algorithms/ 4-Design Pattern/ Extra/   the books
```

### Development

```sh
cd app
npm run dev
npm test
npm run build
```

Python server tests, from the repo root:

```sh
python3 -m unittest discover -s tracker -p "test_*.py"
```

### Contributing

- Open an issue or a pull request.
- Run `npm test` before opening a PR.
- Content changes must keep `content-audit.test.js` passing.

### Credits

- The resources video by Mohamed Mosharaf.
- NeetCode.
- The books belong to their authors and publishers and are not covered by this project's license.

### License

The code is MIT licensed, see `LICENSE`. The book PDFs are not covered.
