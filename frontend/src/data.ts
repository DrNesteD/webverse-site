import type { Technology } from './types';

export const technologies: Technology[] = [
  { id:'html', name:'HTML', subtitle:'ساختار صفحات', description:'اسکلت صفحات وب را با عنوان‌ها، متن‌ها، تصویرها، لینک‌ها و فرم‌ها می‌سازد.', category:'Frontend', difficulty:1, icon:'</>', tags:['ساختار','مبتدی'], order:1 },
  { id:'css', name:'CSS', subtitle:'ظاهر و استایل', description:'رنگ، فونت، فاصله‌ها، اندازه‌ها و ظاهر عناصر سایت را کنترل می‌کند.', category:'Frontend', difficulty:2, icon:'✳', tags:['طراحی','استایل'], order:2 },
  { id:'flexbox', name:'Flexbox', subtitle:'چیدمان یک‌بعدی', description:'عناصر را در یک ردیف یا ستون مرتب و تراز می‌کند.', category:'Frontend', difficulty:2, icon:'▥', tags:['CSS','چیدمان'], order:3 },
  { id:'grid', name:'CSS Grid', subtitle:'چیدمان دوبعدی', description:'برای ساخت چیدمان‌های دقیق و چندستونه در ردیف و ستون استفاده می‌شود.', category:'Frontend', difficulty:3, icon:'▦', tags:['CSS','چیدمان'], order:4 },
  { id:'responsive', name:'Responsive Design', subtitle:'طراحی واکنش‌گرا', description:'باعث می‌شود سایت در موبایل، تبلت و نمایشگرهای بزرگ درست دیده شود.', category:'Frontend', difficulty:3, icon:'▣', tags:['موبایل','تبلت'], order:5 },
  { id:'javascript', name:'JavaScript', subtitle:'منطق و تعامل', description:'به صفحات وب رفتار می‌دهد؛ مثل منوهای پویا، اعتبارسنجی فرم و تعامل با کاربر.', category:'Frontend', difficulty:3, icon:'JS', tags:['برنامه‌نویسی','تعامل'], order:6 },
  { id:'typescript', name:'TypeScript', subtitle:'JavaScript نوع‌دار', description:'با افزودن سیستم نوع‌دهی، خطاهای زیادی را پیش از اجرای برنامه آشکار می‌کند.', category:'Frontend', difficulty:4, icon:'TS', tags:['نوع‌دهی','پیشرفته'], order:7 },
  { id:'bootstrap', name:'Bootstrap', subtitle:'طراحی سریع رابط', description:'مجموعه‌ای از کلاس‌ها و اجزای آماده برای ساخت رابط‌های واکنش‌گراست.', category:'Frontend', difficulty:2, icon:'B', tags:['CSS','کامپوننت'], order:8 },
  { id:'react', name:'React', subtitle:'رابط کاربری کامپوننتی', description:'برای ساخت رابط‌های تعاملی و قابل‌استفاده‌مجدد از قطعه‌های کوچک UI به کار می‌رود.', category:'Frontend', difficulty:4, icon:'⚛', tags:['کامپوننت','SPA'], order:9 },
  { id:'node', name:'Node.js', subtitle:'JavaScript سمت سرور', description:'امکان اجرای JavaScript خارج از مرورگر و ساخت سرویس‌های سمت سرور را فراهم می‌کند.', category:'Backend', difficulty:3, icon:'⬡', tags:['سرور','JavaScript'], order:10 },
  { id:'express', name:'Express.js', subtitle:'ساخت سرور و API', description:'ساخت مسیرها، میان‌افزارها و APIهای وب را در Node.js ساده‌تر می‌کند.', category:'Backend', difficulty:3, icon:'Ex', tags:['Node.js','API'], order:11 },
  { id:'python', name:'Python', subtitle:'زبان چندمنظوره', description:'برای بک‌اند، اتوماسیون، تحلیل داده و هوش مصنوعی کاربرد دارد.', category:'Backend', difficulty:2, icon:'Py', tags:['بک‌اند','هوش مصنوعی'], order:12 },
  { id:'java', name:'Java', subtitle:'برنامه‌نویسی سازمانی', description:'زبانی پرکاربرد برای سامانه‌های بزرگ، سرویس‌های سازمانی و بک‌اند است.', category:'Backend', difficulty:4, icon:'Jv', tags:['بک‌اند','سازمانی'], order:13 },
  { id:'api', name:'API و REST', subtitle:'ارتباط سرویس‌ها', description:'قواعدی برای درخواست و تبادل اطلاعات بین رابط کاربری و سرور تعریف می‌کند.', category:'Backend', difficulty:3, icon:'⇄', tags:['HTTP','JSON'], order:14 },
  { id:'sql', name:'SQL', subtitle:'پایگاه داده رابطه‌ای', description:'برای تعریف، جست‌وجو و تغییر داده‌های ساختاریافته در جدول‌ها استفاده می‌شود.', category:'Database', difficulty:3, icon:'▤', tags:['جدول','رابطه‌ای'], order:15 },
  { id:'mongodb', name:'MongoDB', subtitle:'پایگاه داده سندمحور', description:'اطلاعات را در قالب سندهای شبیه JSON ذخیره می‌کند و ساختار منعطفی دارد.', category:'Database', difficulty:3, icon:'🍃', tags:['NoSQL','سند'], order:16 },
  { id:'git', name:'Git', subtitle:'مدیریت نسخه کد', description:'تغییرات کد را ثبت می‌کند تا بتوانی تاریخچه پروژه را بررسی یا بازیابی کنی.', category:'Tools', difficulty:2, icon:'⑂', tags:['نسخه‌بندی','تیمی'], order:17 },
  { id:'github', name:'GitHub', subtitle:'میزبانی مخزن کد', description:'مخزن‌های Git را آنلاین نگه می‌دارد و همکاری تیمی و بازبینی کد را ممکن می‌کند.', category:'Tools', difficulty:2, icon:'◉', tags:['مخزن','همکاری'], order:18 },
  { id:'docker', name:'Docker', subtitle:'بسته‌بندی و اجرا', description:'برنامه را همراه وابستگی‌هایش در کانتینرهای قابل‌انتقال اجرا می‌کند.', category:'Tools', difficulty:4, icon:'▰', tags:['کانتینر','DevOps'], order:19 },
  { id:'jest', name:'Jest', subtitle:'آزمایش خودکار', description:'برای نوشتن و اجرای تست‌های خودکار در پروژه‌های JavaScript و TypeScript به کار می‌رود.', category:'Tools', difficulty:3, icon:'✓', tags:['تست','کیفیت'], order:20 },
  { id:'deployment', name:'Deployment', subtitle:'انتشار روی اینترنت', description:'پروژه را روی هاست یا سرور منتشر می‌کند تا دیگران بتوانند به آن دسترسی داشته باشند.', category:'Tools', difficulty:3, icon:'↗', tags:['سرور','انتشار'], order:21 }
];
