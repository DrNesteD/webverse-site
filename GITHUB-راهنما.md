# راهنمای انتشار WEBVERSE در GitHub (بدون Docker)

این نسخه طوری تنظیم شده که ظاهر و قابلیت‌های سمت مرورگر سایت با **GitHub Pages** رایگان منتشر شود. GitHub Actions بعد از هر Push به شاخه `main`، سایت را Build و Deploy می‌کند.

## قبل از شروع

- یک حساب GitHub داشته باش.
- فایل ZIP پروژه را Extract کن.
- برای روش گرافیکی، GitHub Desktop را از https://desktop.github.com/ نصب کن.

## ۱) ساخت مخزن در GitHub

1. وارد https://github.com/new شو.
2. نام مخزن را `webverse-site` بگذار.
3. گزینه **Public** را انتخاب کن.
4. گزینه‌های Add a README، .gitignore و License را فعلاً فعال نکن تا مخزن خالی ساخته شود.
5. روی **Create repository** بزن.

## ۲) اتصال پروژه با GitHub Desktop (روش ساده‌تر)

1. GitHub Desktop را باز کن و با حساب GitHub وارد شو.
2. از منوی **File → Clone repository**، مخزن `webverse-site` را انتخاب و Clone کن.
3. پوشه‌ای که Clone شده را باز کن.
4. تمام محتویات پوشه استخراج‌شده `WebVerse_FullStack` را داخل پوشه مخزن Cloneشده کپی کن؛ خود پوشه `WebVerse_FullStack` را به‌عنوان یک زیرپوشه کپی نکن. پوشه‌های مخفی مثل `.github` هم باید کپی شوند.
5. به GitHub Desktop برگرد. در قسمت Summary بنویس `Add WebVerse website` و روی **Commit to main** بزن.
6. روی **Push origin** کلیک کن تا فایل‌ها به GitHub فرستاده شوند.

## ۳) فعال‌کردن GitHub Pages

1. صفحه مخزن خودت را در GitHub باز کن.
2. وارد **Settings → Pages** شو.
3. در قسمت **Build and deployment**، گزینه **Source** را روی **GitHub Actions** قرار بده.
4. به زبانه **Actions** برو و اجرای `Deploy WebVerse to GitHub Pages` را بررسی کن.
5. پس از سبزشدن هر دو مرحله Build و Deploy، آدرس سایت در **Settings → Pages** دیده می‌شود. معمولاً شکل آن این است:

   `https://USERNAME.github.io/webverse-site/`

به‌جای `USERNAME` نام کاربری GitHub خودت قرار می‌گیرد.

## ۴) انتشار تغییرات بعدی

هر بار فایل‌های پروژه را ویرایش کردی، در GitHub Desktop پیام Commit بنویس، **Commit to main** و سپس **Push origin** را بزن. انتشار سایت به‌صورت خودکار دوباره اجرا می‌شود.

## چه چیزهایی روی GitHub Pages کار می‌کند؟

- ظاهر کامل React، TypeScript، CSS و Bootstrap
- جست‌وجو و فیلتر فناوری‌ها
- ذخیره نشانک‌ها در مرورگر با localStorage
- ساخت مسیر یادگیری جایگزین در خود مرورگر
- طراحی واکنش‌گرا برای موبایل و دسکتاپ

## محدودیت مهم GitHub Pages

GitHub Pages میزبان فایل‌های استاتیک است؛ به همین دلیل Node.js/Express، Python/FastAPI، Java/Spring Boot و پایگاه‌های داده PostgreSQL و MongoDB در خود GitHub Pages اجرا نمی‌شوند. برای اجرای این سرویس‌ها باید آن‌ها را جداگانه روی یک هاست یا سرور دارای پشتیبانی از این فناوری‌ها مستقر کرد و نشانی API را به فرانت‌اند معرفی کرد. فایل‌های بک‌اند و Docker در مخزن باقی می‌مانند و GitHub Actions می‌تواند تست‌های آن‌ها را اجرا کند، اما Pages میزبان اجرای دائمی آن سرویس‌ها نیست.

## نکته امنیتی

هیچ رمز عبور، کلید API یا اطلاعات محرمانه را در کد فرانت‌اند قرار نده. هر چیزی که در خروجی سایت استاتیک قرار می‌گیرد برای بازدیدکنندگان قابل مشاهده است.
