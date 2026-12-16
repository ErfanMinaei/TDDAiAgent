# TDD AI Testing Agent

**Version:** 0.1.0 — MVP

یک عامل هوشمند مبتنی بر هوش مصنوعی برای تحلیل سورس‌کد، تولید، اجرا، ارزیابی و نگهداشت تست‌های نرم‌افزاری با تمرکز بر TypeScript و NestJS.

این پروژه با هدف کاهش زمان تست‌نویسی، بهبود کیفیت تست‌ها و تسهیل فرایند Test-Driven Development (TDD) توسعه داده شده است.

## معرفی پروژه

نوشتن و نگهداشت تست‌های نرم‌افزاری یکی از بخش‌های مهم و زمان‌بر توسعه نرم‌افزار است.

TDD AI Testing Agent تلاش می‌کند با ترکیب تحلیل ساختار کد، مدل‌های زبانی بزرگ (LLM) و ابزارهای تست نرم‌افزار، بخش‌هایی از این فرایند را خودکار کند.

این پروژه صرفاً یک واسط برای ارسال درخواست به هوش مصنوعی نیست؛ بلکه مجموعه‌ای از ابزارهای تحلیل، تولید، اجرا و ارزیابی تست را در قالب یک CLI ارائه می‌دهد.

## قابلیت‌ها (Features)

- تحلیل ساختار سورس‌کد با AST
- شناسایی کلاس‌ها، متدها و وابستگی‌ها
- شناسایی اولیه ساختار پروژه‌های NestJS
- طراحی سناریوهای تست و Edge Caseها
- تولید Unit Test با هوش مصنوعی
- پشتیبانی اولیه از تولید Integration Test
- نمایش تفاوت تست‌های موجود و پیشنهادی (Diff)
- ذخیره تست‌ها پس از تأیید توسعه‌دهنده
- اجرای تست‌ها با Jest
- محاسبه Test Coverage
- تحلیل تست‌های ناموفق
- پیشنهاد اصلاح تست‌های ناموفق
- بررسی اولیه کیفیت تست‌ها
- پشتیبانی اولیه از گردش‌کار TDD
- پشتیبانی از APIهای سازگار با OpenAI
- پشتیبانی از مدل‌های محلی Ollama

## تکنولوژی‌ها (Tech Stack)

| Technology | Purpose |
|---|---|
| TypeScript | زبان اصلی توسعه |
| Node.js | محیط اجرای برنامه |
| TypeScript Compiler API | تحلیل AST و ساختار کد |
| Node.js parseArgs | مدیریت دستورات CLI |
| OpenAI-Compatible API | ارتباط با مدل‌های هوش مصنوعی |
| Sandbase | سرویس ارائه مدل هوش مصنوعی |
| DeepSeek | مدل هوش مصنوعی قابل استفاده |
| Ollama | اجرای مدل‌های محلی |
| Jest | اجرای تست‌های پروژه هدف |
| Node.js Test Runner | تست داخلی Agent |
| npm | مدیریت وابستگی‌ها |
| Git | مدیریت نسخه‌های پروژه |

## پیش‌نیازها (Prerequisites)

برای نصب و استفاده از پروژه:

- Node.js نسخه 22 یا بالاتر
- npm
- Git
- آشنایی مقدماتی با ترمینال
- API Key معتبر یا مدل محلی Ollama

برای مشارکت در توسعه پروژه، آشنایی با موارد زیر پیشنهاد می‌شود:

- JavaScript
- TypeScript
- Node.js
- Git و GitHub
- مفاهیم HTTP و API
- Unit Testing
- Jest
- Test-Driven Development
- مفاهیم مقدماتی LLM و Prompt Engineering
- مفاهیم مقدماتی AST

برای مشارکت در این پروژه نیازی به دانش تخصصی Machine Learning یا Deep Learning نیست.

## ساختار پروژه (Project Structure)

```text
tdd-ai-agent/
├── src/
│   ├── ai.ts
│   ├── analyzer.ts
│   ├── cli.ts
│   ├── quality.ts
│   ├── runner.ts
│   └── workspace.ts
├── tests/
│   └── core.test.mjs
├── examples/
│   └── demo/
├── .env.example
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

### مسئولیت فایل‌ها

| File | Responsibility |
|---|---|
| `ai.ts` | ارتباط با مدل‌های هوش مصنوعی |
| `analyzer.ts` | تحلیل سورس‌کد و AST |
| `cli.ts` | مدیریت دستورات و گردش‌کار برنامه |
| `quality.ts` | بررسی اولیه کیفیت تست‌ها |
| `runner.ts` | اجرای Jest و Coverage |
| `workspace.ts` | مدیریت فایل‌ها و مسیرهای پروژه |
| `core.test.mjs` | تست قابلیت‌های داخلی Agent |
| `examples/demo` | پروژه نمونه برای آزمایش Agent |

## نصب و راه‌اندازی (Installation)

ابتدا Repository را دریافت کنید:

```bash
git clone https://github.com/ErfanMinaei/TDD-AI-Agent.git
cd TDD-AI-Agent
```

وابستگی‌های پروژه را نصب کنید:

```bash
npm install
```

فایل تنظیمات محیطی را ایجاد کنید:

```bash
cp .env.example .env
```

پروژه را Build کنید:

```bash
npm run build
```

برای دسترسی به CLI از مسیرهای مختلف:

```bash
npm link
```

برای اطمینان از نصب صحیح:

```bash
tdd-agent --help
```

## تنظیم هوش مصنوعی (AI Configuration)

فایل `.env` باید در مسیر اصلی Agent و کنار فایل `package.json` قرار بگیرد.

این پروژه از مدل‌های هوش مصنوعی خارجی و محلی پشتیبانی می‌کند.

### Option 1 — Sandbase / DeepSeek

برای استفاده از Sandbase، فایل `.env` را به شکل زیر تنظیم کنید:

```dotenv
AI_PROVIDER=openai

OPENAI_API_KEY=YOUR_API_KEY
OPENAI_BASE_URL=https://api.sandbase.ai/v1

AI_MODEL=deepseek/deepseek-v4-flash

OLLAMA_URL=http://127.0.0.1:11434
```

به جای `YOUR_API_KEY` کلید دریافتی از سرویس‌دهنده را قرار دهید.

شناسه مدل باید با مدل‌های فعال در حساب API شما مطابقت داشته باشد.

### Option 2 — OpenAI

```dotenv
AI_PROVIDER=openai

OPENAI_API_KEY=YOUR_API_KEY
OPENAI_BASE_URL=https://api.openai.com/v1

AI_MODEL=gpt-4.1-mini
```

استفاده از OpenAI API مستقل از اشتراک ChatGPT است و ممکن است هزینه داشته باشد.

### Option 3 — Ollama

برای استفاده از مدل‌های محلی:

```dotenv
AI_PROVIDER=ollama

AI_MODEL=YOUR_LOCAL_MODEL
OLLAMA_URL=http://127.0.0.1:11434
```

مدل انتخاب‌شده باید از قبل در Ollama نصب شده باشد.

در این روش نیازی به API Key نیست.

**نکته امنیتی:** هرگز فایل `.env` یا API Key خود را در GitHub منتشر نکنید.

## نحوه عملکرد (How It Works)

گردش‌کار کلی برنامه:

```text
Source Code
     |
     v
AST Analyzer
     |
     v
Context & Prompt Builder
     |
     v
AI Provider
     |
     v
Test Plan / Generated Tests
     |
     v
Quality Analysis & Diff
     |
     v
Developer Confirmation
     |
     v
Jest Test Runner
     |
     v
Test Results & Coverage
```

در صورت شکست تست، توسعه‌دهنده می‌تواند از قابلیت Repair برای دریافت پیشنهاد اصلاح استفاده کند.

هوش مصنوعی مسئول تحلیل رفتاری، طراحی سناریوها، تولید تست و پیشنهاد اصلاح است. مدیریت فایل‌ها، اجرای تست‌ها، تحلیل ساختاری و کنترل گردش‌کار توسط خود Agent انجام می‌شود.

## اجرای پروژه نمونه (Demo)

یک پروژه نمونه برای آزمایش قابلیت‌های Agent در پوشه `examples/demo` قرار دارد.

ابتدا از مسیر اصلی Agent وارد پوشه نمونه شوید:

```bash
cd examples/demo
npm install
```

### تحلیل پروژه

```bash
tdd-agent analyze
```

### تولید سناریوهای تست

```bash
tdd-agent plan src/discount.ts
```

### پیش‌نمایش تست‌های پیشنهادی

```bash
tdd-agent generate src/discount.ts
```

این دستور فایل‌های پروژه را تغییر نمی‌دهد.

### تولید و ذخیره تست

```bash
tdd-agent generate src/discount.ts --apply
```

پس از نمایش تغییرات، برنامه برای ذخیره فایل از توسعه‌دهنده تأیید می‌گیرد.

### اجرای تست‌ها

```bash
tdd-agent run --allow-run
```

### بررسی پوشش تست

```bash
tdd-agent coverage --allow-run
```

### بررسی کیفیت تست

```bash
tdd-agent quality src/discount.spec.ts
```

### پیشنهاد اصلاح تست ناموفق

```bash
tdd-agent repair src/discount.spec.ts --allow-run
```

برای اعمال پیشنهاد اصلاح پس از بازبینی:

```bash
tdd-agent repair src/discount.spec.ts --allow-run --apply
```

## استفاده در پروژه‌های دیگر

پس از نصب CLI، وارد مسیر اصلی پروژه TypeScript یا NestJS خود شوید:

```bash
cd /path/to/your/project
```

مثال:

```bash
tdd-agent analyze

tdd-agent plan src/users/users.service.ts

tdd-agent generate src/users/users.service.ts

tdd-agent run --allow-run
```

Jest و تنظیمات TypeScript باید از قبل در پروژه هدف نصب و پیکربندی شده باشند.

همچنین می‌توان مسیر پروژه هدف را با گزینه `--root` مشخص کرد.

```bash
tdd-agent analyze --root /path/to/project
```

در صورت عدم استفاده از `npm link`، برنامه را می‌توان مستقیماً اجرا کرد:

```bash
node /absolute/path/to/tdd-ai-agent/dist/cli.js
```

## دستورات CLI

| Command | Description |
|---|---|
| `analyze` | تحلیل ساختار پروژه و AST |
| `plan FILE` | طراحی سناریوهای تست |
| `generate FILE` | تولید و پیش‌نمایش تست |
| `generate FILE --apply` | تولید و ذخیره تست پس از تأیید |
| `generate FILE --kind integration` | تولید Integration Test |
| `run --allow-run` | اجرای تست‌ها |
| `run TEST_FILE --allow-run` | اجرای تست مشخص |
| `coverage --allow-run` | محاسبه Test Coverage |
| `repair TEST_FILE --allow-run` | پیشنهاد اصلاح تست |
| `quality TEST_FILE` | بررسی اولیه کیفیت تست |
| `red FILE` | تولید تست بر اساس نیازمندی |
| `--help` | نمایش راهنمای دستورات |

### گزینه‌های CLI

| Option | Description |
|---|---|
| `--apply` | اجازه ذخیره تغییرات پس از تأیید |
| `--allow-run` | اجازه اجرای محلی تست‌ها |
| `--root` | تعیین مسیر پروژه هدف |
| `--kind` | تعیین نوع تست |
| `--requirement` | مشخص کردن رفتار مورد انتظار |
| `--yes` | عبور خودکار از تأییدهای تعاملی |

استفاده از `--yes` در شرایط عادی توصیه نمی‌شود.

## Test-Driven Development (TDD)

TDD یک روش توسعه نرم‌افزار است که در آن ابتدا تست رفتار مورد انتظار نوشته می‌شود و سپس پیاده‌سازی انجام می‌گیرد.

چرخه TDD شامل سه مرحله است:

1. **Red:** نوشتن تستی که به دلیل پیاده‌سازی نشدن رفتار مورد انتظار شکست می‌خورد.
2. **Green:** پیاده‌سازی کد لازم برای موفق شدن تست.
3. **Refactor:** بهبود ساختار کد بدون تغییر رفتار مورد انتظار.

برای تولید تست بر اساس یک نیازمندی:

```bash
tdd-agent red src/discount.ts \
  --requirement "Discounts greater than 100 must be rejected" \
  --apply --allow-run
```

توسعه‌دهنده باید بررسی کند که تست به دلیل صحیح شکست خورده باشد.

در نسخه فعلی، پیاده‌سازی و اصلاح منطق اصلی برنامه بر عهده توسعه‌دهنده است.

## نتایج آزمایش (Experimental Results)

نسخه MVP روی پروژه نمونه محاسبه تخفیف آزمایش شده است.

در این آزمایش، Agent با استفاده از API سرویس Sandbase و مدل DeepSeek سناریوهای تست و سورس‌کد تست را تولید کرده است.

تست‌های تولیدشده پس از تأیید توسعه‌دهنده ذخیره و با Jest اجرا شدند.

### Test Results

| Metric | Result |
|---|---|
| Test Suites | 1 passed |
| Total Tests | 4 |
| Passed Tests | 4 |
| Failed Tests | 0 |
| Statements Coverage | 100% |
| Branch Coverage | 100% |
| Functions Coverage | 100% |
| Lines Coverage | 100% |

نمونه خروجی:

```text
PASS src/discount.spec.ts

Test Suites: 1 passed, 1 total
Tests:       4 passed, 4 total
```

این نتایج مربوط به پروژه نمونه هستند و تضمینی برای دستیابی به Coverage صددرصد در سایر پروژه‌ها محسوب نمی‌شوند.

همچنین Coverage صددرصد به معنی نبود باگ یا کامل بودن تست‌ها نیست.

## تست داخلی Agent

برای اجرای تست‌های داخلی خود Agent، از مسیر اصلی آن اجرا کنید:

```bash
npm test
```

این تست‌ها با Node.js Test Runner اجرا می‌شوند و با تست‌هایی که Agent برای پروژه هدف تولید می‌کند متفاوت هستند.

## وضعیت فعلی پروژه (Project Status)

- [x] پیاده‌سازی CLI
- [x] تحلیل AST
- [x] اتصال به API هوش مصنوعی
- [x] پشتیبانی از APIهای سازگار با OpenAI
- [x] آزمایش اتصال واقعی به Sandbase
- [x] تولید Test Plan
- [x] تولید Unit Test
- [x] نمایش Diff
- [x] ذخیره تست با تأیید کاربر
- [x] اجرای واقعی Jest
- [x] محاسبه Test Coverage
- [x] پیاده‌سازی اولیه Test Quality Analysis
- [x] پیاده‌سازی اولیه Test Repair
- [x] پیاده‌سازی اولیه گردش‌کار TDD
- [ ] اعتبارسنجی کامل Test Repair
- [ ] اعتبارسنجی کامل چرخه TDD
- [ ] آزمایش روی پروژه‌های پیچیده NestJS
- [ ] اجرای تست‌ها در محیط ایزوله

## نقشه راه (Roadmap)

قابلیت‌های پیشنهادی برای نسخه‌های آینده:

- بهبود رابط کاربری CLI
- نمایش وضعیت پردازش و زمان انتظار پاسخ AI
- پشتیبانی از Streaming
- مدیریت بهتر خطاهای API
- بهبود تحلیل وابستگی‌های پروژه
- Dependency Graph
- پشتیبانی بهتر از Dependency Injection
- تولید پیشرفته Mock
- بهبود Integration Testing
- اصلاح هوشمندتر تست‌های ناموفق
- Mutation Testing با StrykerJS
- اجرای ایزوله تست‌ها با Docker
- پشتیبانی از مدل‌های هوش مصنوعی بیشتر
- به‌روزرسانی و بررسی امنیت وابستگی‌ها
- GitHub Integration
- CI/CD Integration
- افزونه VS Code
- داشبورد تحت وب
- پشتیبانی از زبان‌های برنامه‌نویسی دیگر

## محدودیت‌ها (Limitations)

این پروژه در مرحله MVP قرار دارد و هنوز یک محصول آماده Production نیست.

- تحلیل Context عمدتاً محدود به فایل انتخاب‌شده و AST آن است.
- Dependency Graph کامل پیاده‌سازی نشده است.
- کیفیت تست‌ها به مدل هوش مصنوعی و Context ارائه‌شده بستگی دارد.
- هوش مصنوعی ممکن است تست اشتباه یا ناقص تولید کند.
- تشخیص تفاوت میان باگ برنامه و خطای تست قطعی نیست.
- تحلیل کیفیت تست‌ها مبتنی بر قواعد اولیه و Heuristic است.
- Integration Test به ساختار و تنظیمات پروژه هدف وابسته است.
- اجرای تست‌ها در محیط محلی انجام می‌شود.
- Docker Sandbox هنوز پیاده‌سازی نشده است.
- چرخه کامل TDD نیازمند نظارت توسعه‌دهنده است.
- Mutation Testing هنوز پیاده‌سازی نشده است.

## امنیت و حریم خصوصی (Security & Privacy)

هنگام استفاده از مدل‌های هوش مصنوعی خارجی، سورس‌کد انتخاب‌شده و در برخی دستورات خروجی Jest به سرویس‌دهنده ارسال می‌شود.

بنابراین:

- اطلاعات حساس را پیش از ارسال حذف کنید.
- API Key را داخل سورس‌کد قرار ندهید.
- فایل `.env` را در GitHub منتشر نکنید.
- تست‌های تولیدشده را قبل از اجرا بررسی کنید.
- تغییرات پیشنهادی هوش مصنوعی را بدون بازبینی تأیید نکنید.
- فقط روی پروژه‌های مورد اعتماد از `--allow-run` استفاده کنید.

مدل هوش مصنوعی دسترسی مستقیم به ترمینال یا فایل‌های سیستم ندارد، اما تست‌های تولیدشده پس از تأیید توسعه‌دهنده می‌توانند توسط Jest اجرا شوند.

کلید OpenAI از محیط فرایند فرزند حذف می‌شود، اما این اقدام جایگزین محیط ایزوله نیست.

## مشارکت در توسعه (Contributing)

این پروژه با هدف یادگیری، تحقیق و توسعه گروهی در حوزه تست نرم‌افزار و هوش مصنوعی ایجاد شده است.

برای توسعه قابلیت‌های جدید، پیشنهاد می‌شود از Branchهای مستقل استفاده کنید:

```text
feature/cli-progress
feature/test-repair
feature/context-builder
feature/docker-sandbox
feature/mutation-testing
fix/api-error-handling
docs/update-readme
```

نمونه ایجاد Branch:

```bash
git checkout -b feature/cli-progress
```

پس از انجام تغییرات:

```bash
git add .
git commit -m "feat: add CLI progress indicator"
git push -u origin feature/cli-progress
```

سپس یک Pull Request ایجاد کنید تا تغییرات توسط سایر اعضای تیم بررسی شوند.

## Development Approach — Vibe Coding

This project was developed using a Vibe Coding approach, leveraging AI-assisted software development throughout architecture design, implementation, debugging, testing, and documentation.

The initial implementation was generated with substantial assistance from ChatGPT, while project direction, technical decisions, configuration, and practical validation were guided by human developers.

The project also serves as an experiment in exploring how artificial intelligence can contribute to the software development lifecycle, particularly in Test-Driven Development and automated software testing.

AI-generated code and tests require human review and validation.

### رویکرد توسعه پروژه

این پروژه با رویکرد Vibe Coding و با کمک گسترده هوش مصنوعی توسعه داده شده است.

از هوش مصنوعی در طراحی معماری، تولید سورس‌کد، رفع خطاها، مستندسازی و پیشنهاد مسیر توسعه استفاده شده است.

در مقابل، تعیین هدف پروژه، تصمیم‌گیری، راه‌اندازی، آزمایش عملی و اعتبارسنجی خروجی‌ها تحت نظارت توسعه‌دهندگان انسانی انجام می‌شود.

هدف این پروژه علاوه بر ساخت یک ابزار تست نرم‌افزار، بررسی ظرفیت‌ها و محدودیت‌های هوش مصنوعی در فرایند توسعه نرم‌افزار است.

---

**TDD AI Testing Agent — MVP v0.1.0**

An experimental AI-powered software testing agent.

Developed with AI assistance, guided and validated by humans.