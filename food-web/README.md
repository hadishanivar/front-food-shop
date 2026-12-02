<div align="center">

# 🍽️ رستوران غذا | Food Restaurant

**یک وب‌سایت مدرن، کاملاً فارسی و راست‌چین برای سفارش آنلاین غذا**

ساخته شده توسط [هادی شنیور](https://github.com/hadishanivar) · شناسه‌ی گیت‌هاب: `hadishanivar` · داده‌ی نمونه: ۶ لینک منو، ۳ تخصص، ۶ غذای محبوب، ۴ مرحله، ۶ تصویر گالری، ۳ نظر و ۴ شبکه‌ی اجتماعی

[![Next.js](https://img.shields.io/badge/Next.js-13-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-18-149eca?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-4.9-3178c6?logo=typescript)](https://www.typescriptlang.org/)
[![Sass](https://img.shields.io/badge/Sass-CC6699?logo=sass&logoColor=white)](https://sass-lang.com/)
[![PWA](https://img.shields.io/badge/PWA-ready-5a0fc8)](https://web.dev/progressive-web-apps/)
[![RTL](https://img.shields.io/badge/Language-Persian%20%2F%20RTL-ff3838)](https://github.com/hadishanivar/front-food-shop)

</div>

---

## 📖 درباره‌ی برنامه

«رستوران غذا» یک فروشگاه/رستوران اینترنتی تک‌صفحه‌ای (SPA) است که با **Next.js 13** و **TypeScript** ساخته شده و تجربه‌ی کامل سفارش غذا را از معرفی غذاها تا ثبت سفارش در اختیار کاربر می‌گذارد. رابط کاربری کاملاً **فارسی و راست‌چین (RTL)** است و از فونت محلی **وزیرمتن** استفاده می‌کند؛ بنابراین بدون وابستگی به سرویس‌های خارجی هم اجرا می‌شود.

این پروژه هم به **Sanity CMS** متصل می‌شود و هم یک **حالت نمایشی (Demo Mode)** دارد؛ یعنی اگر متغیرهای محیط Sanity تنظیم نشده باشند، سایت به‌صورت خودکار با داده‌ها و تصاویر محلی فارسی اجرا می‌شود و برای توسعه، دمو یا تحویل پروژه نیازی به دیتابیس ندارد.

### ✨ امکانات اصلی

- رابط کاملاً فارسی و راست‌چین با فونت وزیرمتن
- نمایش بخش‌های مختلف: خانه، تخصص ما، محبوب‌ترین غذاها، گالری، نظرات مشتریان و فرم سفارش
- فرم سفارش با اعتبارسنجی و پیام موفقیت فارسی
- تصاویر بهینه‌شده با `next/image` و `sharp`
- پشتیبانی از PWA؛ نصب روی موبایل و کش آفلاین
- اتصال به Sanity CMS در صورت تنظیم `projectId` و `dataset`
- داده‌ی نمونه‌ی فارسی برای اجرا بدون بک‌اند
- واکنش‌گرا برای موبایل، تبلت و دسکتاپ

## 🖼️ تصاویر بخش‌های مختلف

### نمای کامل صفحه

<img src="../docs/screenshots/00-full-page.jpg" alt="نمای کامل صفحه" width="760" />

### صفحه‌ی اصلی (Hero)

<img src="../docs/screenshots/01-home.jpg" alt="صفحه اصلی" width="760" />

### تخصص ما

<img src="../docs/screenshots/02-speciality.jpg" alt="تخصص ما" width="760" />

### محبوب‌ترین غذاها

<img src="../docs/screenshots/03-popular.jpg" alt="محبوب‌ترین غذاها" width="760" />

### گالری غذاها

<img src="../docs/screenshots/04-gallery.jpg" alt="گالری غذاها" width="760" />

### نظرات مشتریان

<img src="../docs/screenshots/05-reviews.jpg" alt="نظرات مشتریان" width="760" />

### فرم سفارش

<img src="../docs/screenshots/06-order.jpg" alt="فرم سفارش" width="760" />

### فوتر و شناسه‌ی گیت‌هاب

<img src="../docs/screenshots/07-footer.jpg" alt="فوتر" width="760" />

### نمای موبایل

<img src="../docs/screenshots/08-mobile.jpg" alt="نمای موبایل" width="320" />

## 🧩 بخش‌های سایت

| بخش              | توضیح                                                              |
| ---------------- | ------------------------------------------------------------------ |
| خانه             | معرفی کوتاه رستوران، تصویر اصلی و دکمه‌ی سفارش                     |
| تخصص ما          | معرفی تخصص‌های رستوران مثل پیتزای هیزمی، سوشی تازه و سالادهای سالم |
| محبوب‌ترین غذاها | کارت غذاها همراه با قیمت به تومان و امتیاز ستاره‌ای                |
| روش سفارش        | مراحل انتخاب غذا، ثبت سفارش، ارسال سریع و صرف غذا                  |
| گالری            | گالری تصاویر غذاها با افکت hover                                   |
| نظرات مشتریان    | تجربه‌ی مشتریان همراه با تصویر و امتیاز                            |
| سفارش آنلاین     | فرم ثبت سفارش با فیلدهای نام، ایمیل، شماره تماس، نام غذا و نشانی   |
| فوتر             | لینک شبکه‌های اجتماعی و اعتبار سازنده با لینک گیت‌هاب              |

## 🛠️ تکنولوژی‌ها

- [Next.js 13](https://nextjs.org/) (Pages Router و SSG)
- [React 18](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Sass / CSS Modules](https://sass-lang.com/)
- [Sanity](https://www.sanity.io/) و `next-sanity-image` برای مدیریت محتوا
- [next-pwa](https://github.com/DuCanhGH2912/next-pwa) برای PWA
- [react-icons](https://react-icons.github.io/react-icons/) برای آیکون‌ها
- [Sharp](https://sharp.pixelplumbing.com/) برای بهینه‌سازی تصاویر
- فونت [Vazirmatn](https://github.com/rastikerdar/vazirmatn) با لایسنس OFL

## 📁 ساختار پروژه

```text
front-food-shop/
├── docs/
│   └── screenshots/          # اسکرین‌شات بخش‌های مختلف سایت
├── food-web/                 # اپلیکیشن Next.js
│   ├── public/
│   │   ├── fonts/vazirmatn/  # فونت وزیرمتن + لایسنس
│   │   ├── images/           # تصاویر حالت نمایشی
│   │   └── manifest.json     # مانیفست PWA فارسی
│   ├── src/
│   │   ├── components/       # کامپوننت‌های UI و بخش‌ها
│   │   ├── layout/           # هدر، فوتر و لودر
│   │   ├── lib/              # اتصال Sanity و داده‌ی نمایشی
│   │   ├── pages/            # صفحات Next.js
│   │   ├── styles/           # استایل‌های سراسری و متغیرها
│   │   └── types/            # تایپ‌های TypeScript
│   └── package.json
└── README.md
```

## 🚀 اجرا و نصب

### پیش‌نیازها

- Node.js نسخه‌ی 18 یا بالاتر
- npm یا Yarn

### اجرای محلی

```bash
# ورود به پوشه‌ی پروژه
cd food-web

# نصب وابستگی‌ها
npm install --legacy-peer-deps
# یا
yarn install

# اجرا در حالت توسعه
npm run dev
# یا
yarn dev
```

سپس آدرس [http://localhost:3000](http://localhost:3000) را باز کن.

### build و اجرای production

```bash
cd food-web
npm run build
npm run start
```

## 🔌 اتصال به Sanity (اختیاری)

اگر می‌خواهی محتوای سایت از Sanity خوانده شود، فایل نمونه‌ی env را کپی و مقادیر را پر کن:

```bash
cd food-web
cp .env.local.example .env.local
```

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
```

اگر این مقادیر خالی باشند، سایت در **حالت نمایشی** با محتوای فارسی محلی اجرا می‌شود.

### Type های محتوای Sanity

داده‌های موردنیاز در `src/lib/fetchData.ts` از این Type ها خوانده می‌شوند:

`header` · `home` · `speciality` · `popular` · `steps` · `gallery` · `review` · `order` · `footer` · `loader`

## 📜 اسکریپت‌ها

| دستور           | کاربرد                  |
| --------------- | ----------------------- |
| `npm run dev`   | اجرای سرور توسعه        |
| `npm run build` | ساخت نسخه‌ی production  |
| `npm run start` | اجرای نسخه‌ی production |
| `npm run lint`  | بررسی کد با ESLint      |

## 👤 سازنده

- نام: **هادی شنیور**
- گیت‌هاب: [@hadishanivar](https://github.com/hadishanivar)
- شناسه‌ی گیت‌هاب: `hadishanivar`

## 📄 لایسنس

این پروژه برای استفاده‌ی شخصی و آموزشی منتشر شده است. فونت وزیرمتن تحت لایسنس **SIL Open Font License 1.1** است؛ متن لایسنس در `food-web/public/fonts/vazirmatn/OFL.txt` قرار دارد.
