import { Props } from "@/types";

const image = (src: string, alt: string) => ({
  alt,
  asset: {
    _ref: src,
  },
});

export const demoProps: Props = {
  header: [
    { _id: "header-home", link: "#home", span: "خانه" },
    { _id: "header-speciality", link: "#speciality", span: "تخصص ما" },
    { _id: "header-popular", link: "#popular", span: "محبوب‌ترین‌ها" },
    { _id: "header-gallery", link: "#gallery", span: "گالری" },
    { _id: "header-review", link: "#review", span: "نظرات مشتریان" },
    { _id: "header-order", link: "#order", span: "سفارش" },
  ],
  home: [
    {
      title: "غذای خوب، حالِ خوب",
      description:
        "مواد اولیه تازه، طعم‌های بی‌نظیر و دستورهایی که با عشق آماده شده‌اند. غذای مورد علاقه‌ات را سفارش بده و هر جا که هستی از آن لذت ببر.",
      image: image("/images/burger.jpg", "برگر خوشمزه گوساله"),
    },
  ],
  speciality: [
    {
      _id: "speciality-pizza",
      title: "پیتزای هیزمی",
      description:
        "خمیر دست‌پخت، گوجه فرنگی سان‌مارزانو و موزارلای کرمی که در فر هیزمی با حرارتی زیاد پخته می‌شود.",
      image: image("/images/pizza.jpg", "پیتزای هیزمی"),
      icon: image("/images/pizza.jpg", "آیکون پیتزا"),
    },
    {
      _id: "speciality-sushi",
      title: "سوشی تازه",
      description:
        "ماهی منتخب، برنج مزه‌دار و سبزیجات تازه که توسط سرآشپزهای سوشی ما به سفارش شما پیچیده می‌شود.",
      image: image("/images/sushi.jpg", "ظرف سوشی تازه"),
      icon: image("/images/sushi.jpg", "آیکون سوشی"),
    },
    {
      _id: "speciality-salad",
      title: "سالادهای سالم",
      description:
        "ترکیبی رنگارنگ از سبزیجات فصل، غلات و سس‌های مخصوص برای وعده‌ای سبک و دلپذیر.",
      image: image("/images/salad.jpg", "کاسه سالاد سالم"),
      icon: image("/images/salad.jpg", "آیکون سالاد"),
    },
  ],
  popular: [
    {
      _id: "popular-burger",
      title: "چیزبرگر",
      span: "۸۹٬۰۰۰ تومان",
      image: image("/images/burger.jpg", "چیزبرگر"),
    },
    {
      _id: "popular-pizza",
      title: "پیتزای سبزیجات",
      span: "۱۲۹٬۰۰۰ تومان",
      image: image("/images/pizza.jpg", "پیتزای سبزیجات"),
    },
    {
      _id: "popular-pasta",
      title: "پاستای کرمی",
      span: "۱۰۹٬۰۰۰ تومان",
      image: image("/images/pasta.jpg", "پاستای کرمی"),
    },
    {
      _id: "popular-sushi",
      title: "ست سوشی",
      span: "۱۵۹٬۰۰۰ تومان",
      image: image("/images/sushi.jpg", "ست سوشی"),
    },
    {
      _id: "popular-chicken",
      title: "مرغ سوخاری",
      span: "۹۹٬۰۰۰ تومان",
      image: image("/images/fried-chicken.jpg", "مرغ سوخاری ترد"),
    },
    {
      _id: "popular-cake",
      title: "کیک شکلاتی",
      span: "۶۹٬۰۰۰ تومان",
      image: image("/images/chocolate-cake.jpg", "کیک شکلاتی"),
    },
  ],
  steps: [
    {
      _id: "steps-choose",
      title: "غذایت را انتخاب کن",
      image: image("/images/pizza.jpg", "انتخاب غذا"),
    },
    {
      _id: "steps-order",
      title: "سفارشت را ثبت کن",
      image: image("/images/burger.jpg", "ثبت سفارش"),
    },
    {
      _id: "steps-delivery",
      title: "ارسال سریع",
      image: image("/images/sushi.jpg", "ارسال سریع"),
    },
    {
      _id: "steps-enjoy",
      title: "نوش جان کن",
      image: image("/images/salad.jpg", "لذت از غذا"),
    },
  ],
  gallery: [
    {
      _id: "gallery-pizza",
      title: "پیتزای ایتالیایی",
      description: "یک انتخاب کلاسیک با لبه‌های ترد و سس گوجه‌فرنگی غلیظ.",
      image: image("/images/pizza.jpg", "پیتزای ایتالیایی"),
    },
    {
      _id: "gallery-burger",
      title: "برگر گوساله",
      description: "گوشت گریل‌شده آبدار، پنیر ذوب‌شده و سبزیجات تازه.",
      image: image("/images/burger.jpg", "برگر گوساله"),
    },
    {
      _id: "gallery-pasta",
      title: "پاستای ویژه",
      description: "پاستای لطیف با سس مخصوص ما و پنیر پارمزان.",
      image: image("/images/pasta.jpg", "پاستای ویژه"),
    },
    {
      _id: "gallery-sushi",
      title: "ظرف سوشی",
      description: "مجموعه‌ای از رول، ساشیمی و طعم‌های تازه.",
      image: image("/images/sushi.jpg", "ظرف سوشی"),
    },
    {
      _id: "gallery-chicken",
      title: "مرغ سوخاری",
      description: "طلایی، ترد و مزه‌دارشده با ادویه‌های مخفی ما.",
      image: image("/images/fried-chicken.jpg", "مرغ سوخاری"),
    },
    {
      _id: "gallery-cake",
      title: "کیک شکلاتی",
      description: "دسری غلیظ و مرطوب برای همه‌ی علاقه‌مندان به شکلات.",
      image: image("/images/chocolate-cake.jpg", "کیک شکلاتی"),
    },
  ],
  review: [
    {
      _id: "review-1",
      title: "سارا محمدی",
      description:
        "غذا داغ رسید و طعم فوق‌العاده‌ای داشت. برگرشان واقعاً یکی از بهترین‌هایی بود که خورده‌ام!",
      image: image("/images/customer-1.jpg", "سارا محمدی"),
    },
    {
      _id: "review-2",
      title: "علی رضایی",
      description:
        "تنوع زیاد و پرس‌های پرپیمان. ظرف سوشی تازه و بسیار زیبا تزیین شده بود.",
      image: image("/images/customer-2.jpg", "علی رضایی"),
    },
    {
      _id: "review-3",
      title: "مریم کریمی",
      description:
        "ارسال سریع و برخورد محترمانه. پاستا خوشمزه بود و کیک پایان فوق‌العاده‌ای داشت.",
      image: image("/images/customer-3.jpg", "مریم کریمی"),
    },
  ],
  order: [
    {
      image: image("/images/pizza.jpg", "غذای مورد علاقه‌ات را سفارش بده"),
    },
  ],
  footer: [
    { _id: "footer-facebook", span: "فیس‌بوک" },
    { _id: "footer-twitter", span: "توییتر" },
    { _id: "footer-instagram", span: "اینستاگرام" },
    { _id: "footer-pinterest", span: "پینترست" },
  ],
  loader: [
    {
      _id: "loader-default",
      image: image("/images/burger.jpg", "در حال بارگذاری غذای خوشمزه"),
    },
  ],
};
