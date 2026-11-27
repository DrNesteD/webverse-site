# WebVerse — پروژه جامع آموزش و نمایش فناوری‌های وب

WebVerse یک پروژه فارسی، راست‌چین و واکنش‌گرا برای معرفی فناوری‌های ساخت وب‌سایت است. این مخزن نمونه‌ای آموزشی از کنار هم قرار گرفتن فرانت‌اند، بک‌اند، دیتابیس، تست، نسخه‌بندی و انتشار را ارائه می‌کند.

## امکانات رابط کاربری

- فهرست ۲۱ فناوری در چهار گروه Frontend، Backend، Database و Tools
- جست‌وجو و فیلتر دسته‌بندی‌ها
- نمایش درجه سختی ۱ تا ۵
- ساخت مسیر شخصی با نشانک؛ انتخاب‌ها در `localStorage` همین مرورگر ذخیره می‌شوند
- دریافت مسیر یادگیری پیشنهادی از سرویس Python؛ در صورت خاموش‌بودن سرویس، مسیر جایگزین داخل مرورگر ساخته می‌شود
- وضعیت اتصال API، Python، Java و PostgreSQL
- طراحی RTL و واکنش‌گرا با CSS Grid، Flexbox و Bootstrap RTL

## فناوری‌های استفاده‌شده

| فناوری | نقش در پروژه |
|---|---|
| HTML | ساختار سند اصلی در `frontend/index.html` |
| CSS | طراحی ظاهری در `frontend/src/styles.css` |
| JavaScript | منطق اجرایی برنامه؛ TypeScript در زمان Build به JavaScript تبدیل می‌شود |
| TypeScript | نوع‌دهی مدل‌ها و کد React |
| React | رابط کاربری و کامپوننت‌ها |
| Bootstrap | پایه‌های طراحی و Bootstrap RTL |
| Flexbox / CSS Grid | چیدمان واکنش‌گرا |
| Node.js + Express | API اصلی و فهرست فناوری‌ها |
| Python + FastAPI | سرویس ساخت مسیر یادگیری |
| Java + Spring Boot | سرویس مستقل وضعیت و اطلاعات |
| MongoDB + Mongoose | مدل سندمحور فهرست فناوری‌ها |
| PostgreSQL + SQL | اسکیمای رابطه‌ای مسیرها، کاربران و پیشرفت |
| Jest + Supertest | تست API اصلی |
| Git + GitHub Actions | نسخه‌بندی و گردش کار CI |
| Docker + Docker Compose | اجرای سرویس‌ها به شکل کانتینری |
| Deployment | انتشار نسخه کانتینری از طریق سرور دارای Docker |

> SQL و MongoDB دو رویکرد ذخیره‌سازی متفاوت‌اند و لازم نیست در هر پروژه هر دو را استفاده کرد. در این نمونه هر دو برای نمایش دو مدل داده کنار هم قرار گرفته‌اند. همچنین Java و Python سرویس‌های مستقل نمونه‌اند؛ برای یک محصول واقعی ممکن است فقط یکی از زبان‌های بک‌اند کافی باشد.


## انتشار رایگان رابط سایت روی GitHub Pages (بدون Docker)

برای انتشار نسخه نمایشی سایت، فایل `GITHUB-راهنما.md` را بخوان. پوشه پروژه را در یک مخزن GitHub قرار بده، در `Settings → Pages` گزینه **GitHub Actions** را به‌عنوان Source انتخاب کن و کد را به شاخه `main` Push کن. Workflow موجود در `.github/workflows/deploy-pages.yml` به‌صورت خودکار فرانت‌اند را Build و منتشر می‌کند.

در این حالت جست‌وجو، دسته‌بندی، نشانک‌ها و پیشنهاد مسیر محلی در مرورگر کار می‌کنند. GitHub Pages فقط فایل‌های استاتیک را میزبانی می‌کند؛ بنابراین APIهای Node.js، Python و Java و دیتابیس‌ها در آن اجرا نمی‌شوند. برای نسخه کامل فول‌استک، سرویس‌های بک‌اند و دیتابیس را باید جداگانه روی یک سرور/هاست پشتیبانی‌شده مستقر کرد. برای انتشار فرانت‌اند در GitHub Pages نیازی به Docker Desktop نیست.

## اجرای آسان با Docker (پیشنهادی)

پیش‌نیاز: نصب Docker Desktop و فعال‌بودن Docker Engine.

در PowerShell یا ترمینال، وارد پوشه اصلی پروژه شو و اجرا کن:

```bash
docker compose up --build
```

پس از آماده‌شدن سرویس‌ها، سایت را باز کن:

```text
http://localhost:8088
```

برای متوقف‌کردن:

```bash
docker compose down
```

برای متوقف‌کردن و پاک‌کردن داده‌های دیتابیس هم (با احتیاط؛ اطلاعات ذخیره‌شده پاک می‌شوند):

```bash
docker compose down -v
```

## اجرای سرویس‌ها جداگانه در حالت توسعه

### ۱) فرانت‌اند

```bash
cd frontend
npm install
npm run dev
```

آدرس توسعه: `http://localhost:5173`

### ۲) بک‌اند Node.js و Express

```bash
cd backend
npm install
npm run dev
```

API روی `http://localhost:4000` اجرا می‌شود. اگر MongoDB در دسترس نباشد، API فهرست داخلی نمونه را برمی‌گرداند. برای فعال‌کردن ذخیره‌سازی MongoDB، متغیر `MONGO_URI` را تنظیم و MongoDB را اجرا کن.

### ۳) سرویس Python

```bash
cd services/python
python -m venv .venv
# Windows PowerShell:
.venv\Scripts\Activate.ps1
# سپس:
pip install -r requirements.txt
uvicorn main:app --reload --port 8001
```

سلامت سرویس: `http://localhost:8001/health`

### ۴) سرویس Java

پیش‌نیاز: JDK 21 و Maven.

```bash
cd services/java
mvn spring-boot:run
```

سلامت سرویس: `http://localhost:8080/health`

### ۵) PostgreSQL

اسکریپت ساخت جداول و داده‌های نمونه در `database/schema.sql` است. برای اتصال API، متغیر `DATABASE_URL` را تنظیم کن.

## APIها

| روش | مسیر | کاربرد |
|---|---|---|
| GET | `/api/health` | وضعیت API و MongoDB |
| GET | `/api/technologies` | دریافت همه فناوری‌ها |
| GET | `/api/technologies?category=Frontend` | فیلتر بر اساس گروه |
| GET | `/api/technologies?q=react` | جست‌وجو |
| GET | `/api/technologies/:id` | دریافت یک فناوری |
| GET | `/api/sql/health` | بررسی اتصال PostgreSQL |
| GET | `/api/architecture` | نمایش نمای معماری |
| GET | `/health` در سرویس Python | سلامت سرویس Python |
| POST | `/recommend` در سرویس Python | ساخت مسیر یادگیری |
| GET | `/health` در سرویس Java | سلامت سرویس Java |
| GET | `/about` در سرویس Java | اطلاعات سرویس Java |

نمونه درخواست پیشنهاد مسیر Python:

```bash
curl -X POST http://localhost:8001/recommend \
  -H "Content-Type: application/json" \
  -d '{"level":"beginner","interest":"fullstack"}'
```

## تست و Build

```bash
cd backend
npm install
npm test

cd ../frontend
npm install
npm run build
```

## ساختار پروژه

```text
WebVerse_FullStack/
├── frontend/                  # React + TypeScript + Bootstrap + CSS
├── backend/                   # Node.js + Express + MongoDB + Jest
├── services/
│   ├── python/                # FastAPI recommender
│   └── java/                  # Spring Boot API
├── database/schema.sql        # PostgreSQL schema and seed data
├── .github/workflows/ci.yml   # GitHub Actions CI
├── docker-compose.yml
├── .env.example
└── README_FA.md
```

## نکته‌های امنیتی پیش از انتشار واقعی

- رمز دیتابیس نمونه در `docker-compose.yml` فقط برای توسعه محلی است؛ پیش از استقرار عمومی آن را با Secret/Environment Variable امن جایگزین کن.
- برای محصول عمومی، احراز هویت، محدودسازی درخواست‌ها، اعتبارسنجی ورودی، HTTPS، مدیریت خطا و پشتیبان‌گیری دیتابیس را اضافه کن.
- `localStorage` برای مسیر شخصی فعلی فقط در همان مرورگر است؛ برای حساب‌های کاربری واقعی باید مسیرها در دیتابیس ذخیره شوند.
- سرویس Java و Python در این نسخه ماژول‌های نمونه مستقل‌اند تا نقش چند زبان بک‌اند روشن باشد؛ معماری تولیدی را ساده نگه دار و فقط سرویس‌های واقعاً لازم را نگه‌دار.
