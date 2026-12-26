import { supportService } from "./smart-support";
import { instagramRates } from "./instagram-rates";

import { italianCopy } from "./site.it";
import { numberLocales, type Locale } from "./locales";
export { localePath, type Locale } from "./locales";

export function formatNumber(value: number, locale: Locale, options?: Intl.NumberFormatOptions) {
  return new Intl.NumberFormat(numberLocales[locale], {
    useGrouping: false,
    ...options,
  }).format(value);
}

export function formatIndex(value: number, locale: Locale) {
  return formatNumber(value, locale, { minimumIntegerDigits: 2 });
}

export type PricingPlan = {
  name: string;
  audience: string;
  price: string;
  monthlyToman?: number;
  threeMonthToman?: number;
  priceOnRequest?: boolean;
  unit: string;
  timeline: string;
  description: string;
  features: string[];
  paymentNote?: string;
  featured?: boolean;
};

export type PricingCopy = {
  eyebrow: string;
  title: string;
  body: string;
  from: string;
  includes: string;
  featured: string;
  disclaimer?: string;
  mobileCarousel?: { hint: string };
};

export type ConsultationCopy = { title: string; body: string };

export type Service = {
  slug: string;
  title: string;
  label: string;
  summary: string;
  heroImage?: {
    src: string;
    alt: string;
  };
  problem: string;
  deliverables: string[];
  overview: string;
  workflow: { title: string; body: string }[];
  idealFor: string[];
  consultation: ConsultationCopy;
  plans?: PricingPlan[];
  pricing?: PricingCopy;
  sharedPlanTitle?: string;
  sharedPlanFeatures?: string[];
};

export type SiteCopy = {
  localeName: string;
  nav: {
    services: string;
    work: string;
    blog: string;
    about: string;
    contact: string;
    faq: string;
    start: string;
    menu: string;
    close: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    accent: string;
    body: string;
    primary: string;
    secondary: string;
    canvasLabel: string;
  };
  sections: {
    servicesEyebrow: string;
    servicesTitle: string;
    servicesBody: string;
    workEyebrow: string;
    workTitle: string;
    workBody: string;
    processEyebrow: string;
    processTitle: string;
    processBody: string;
    servicesPageIntro: string;
    whyEyebrow: string;
    whyTitle: string;
    whyBody: string;
    socialEyebrow: string;
    socialTitle: string;
    finalTitle: string;
    finalBody: string;
  };
  services: Service[];
  pricing: PricingCopy;
  process: { title: string; body: string; output: string }[];
  reasons: { title: string; body: string; tag: string }[];
  work: {
    title: string;
    intro: string;
    consultation: ConsultationCopy;
  };
  social: { title: string; body: string; href: string; tag: string }[];
  about: {
    eyebrow: string;
    title: string;
    intro: string;
    statement: string;
    values: { title: string; body: string }[];
  };
  contact: {
    eyebrow: string;
    title: string;
    intro: string;
    briefLabel: string;
    estimateNote: string;
    directTitle: string;
    directBody: string;
  };
  privacy: {
    eyebrow: string;
    title: string;
    intro: string;
    items: { title: string; body: string }[];
  };
  faq: {
    eyebrow: string;
    title: string;
    intro: string;
    allLabel: string;
    moreLabel: string;
    contactPrompt: string;
    contactTitle: string;
    items: { question: string; answer: string }[];
  };
  serviceDetail: {
    problem: string;
    deliverables: string;
    approach: string;
    idealFor: string;
  };
  common: {
    explore: string;
    allServices: string;
    viewWork: string;
    pending: string;
    projectPrompt: string;
    back: string;
    notFound: string;
    notFoundBody: string;
    home: string;
    skipToContent: string;
    privacy: string;
    homeAria: string;
    mainNavAria: string;
    mobileNavAria: string;
    footerNavAria: string;
    switchToEnglishAria: string;
    switchToPersianAria: string;
    footerLine: string;
    rights: string;
  };
};

const sharedServiceSlugs = [
  "web-development",
  "instagram-management",
  "smart-support",
] as const;

const faInstagramSharedFeatures = [
  "تولید ویدیو با هوش مصنوعی",
  "پایش Insights و کار روی افزایش بازدید",
  "تنظیم بیو متناسب با پیج",
  "طراحی گرافیکی هایلایت‌ها",
  "طراحی استوری موشن",
  "گزارش ماهانه",
  "طراحی کاور و بک ریلز",
  "سناریونویسی اختصاصی و ترندمحور",
  "پشتیبانی از ساعت ۹ تا ۱۶",
  "طراحی بنر ماهانه برای تخفیف و مسابقه",
  "قرارداد رسمی",
  "بازیابی اکانت در صورت فراموشی",
  "ساخت حساب بیزینسی اگر هنوز پیج ندارید",
  "طراحی لوگو تایپ",
  "صداگذاری واقعی برای برخی ریلزها بدون AI",
  "در صورت نیاز، گردآوری عکس و ویدیو از وب و کانال‌های معتبر و تدوین برای برند",
];

const enInstagramSharedFeatures = [
  "AI video production",
  "Instagram Insights and audience reach reviews",
  "Profile-specific bio setup",
  "Highlight cover design",
  "Animated story design",
  "Monthly report",
  "Reel cover and back-cover design",
  "Original and trend-led scripting",
  "Support from 09:00 to 16:00 Tehran time",
  "Monthly promotion and competition banner design",
  "Formal contract",
  "Account recovery when credentials are forgotten",
  "Business account setup if you do not yet have a page",
  "Logotype design",
  "Human voice-over on selected reels without AI",
  "Sourcing photos and videos from reputable sites and channels and editing them for your brand when needed",
];

export const copy: Record<Locale, SiteCopy> = {
  fa: {
    localeName: "فارسی",
    nav: {
      services: "خدمات",
      work: "نمونه‌کارها",
      blog: "بلاگ",
      about: "درباره ما",
      contact: "تماس",
      faq: "سوالات متداول",
      start: "تماس تلفنی",
      menu: "بازکردن منو",
      close: "بستن منو",
    },
    hero: {
      eyebrow: "فیوچر مدیا سرویسز",
      title: "طراحی وب‌سایت و",
      accent: "مدیریت اینستاگرام",
      body: "برای کسب‌وکارتان سایت می‌سازیم، محتوای اینستاگرام تولید می‌کنیم و پشتیبانی هوشمند مشتریان را راه می‌اندازیم.",
      primary: "مشاوره تلفنی",
      secondary: "دیدن نمونه‌کارها",
      canvasLabel: "مجسمه‌ی سه‌بعدی بال‌ها؛ نمادی از حرکت، بلندپروازی و حرکت رو به آینده.",
    },
    sections: {
      servicesEyebrow: "آنچه می‌سازیم",
      servicesTitle: "خدمات فیوچر مدیا",
      servicesBody: "طراحی وب‌سایت، مدیریت و تولید محتوای اینستاگرام و پشتیبانی هوشمند در تمامی پلتفرم‌ها.",
      workEyebrow: "کارهای منتخب",
      workTitle: "کارهایی که فقط دیده نمی‌شوند؛ واقعاً کار می‌کنند.",
      workBody: "پیش‌نمایش تصویری وب‌سایت‌های واقعی؛ برای بازدید از نسخه زنده روی هر کارت بزنید.",
      processEyebrow: "روش همکاری",
      processTitle: "از اولین گفت‌وگو تا تحویل پروژه",
      processBody: "هر ایستگاه یک تصمیم مشخص و یک خروجی قابل بررسی دارد؛ بنابراین هیچ مرحله‌ای در ابهام جلو نمی‌رود.",
      servicesPageIntro: "خدمت موردنظرتان را انتخاب کنید تا نمونه‌کارها، مراحل اجرا و تعرفه‌ها را ببینید.",
      whyEyebrow: "چرا FMS؟",
      whyTitle: "چهار زاویه، یک تیم، یک نتیجه منسجم.",
      whyBody: "استراتژی، طراحی، ساخت و رشد جدا از هم تصمیم نمی‌گیرند. هر چهار لنز از ابتدا روی یک مسئله متمرکزند.",
      socialEyebrow: "از تیم FMS",
      socialTitle: "نگاهی کوتاه به فرایند و محتوای FMS.",
      finalTitle: "پروژه‌ی بعدی شما می‌تواند از امروز شروع شود.",
      finalBody: "برای انتخاب پلن یا برآورد هزینه با تیم FMS تماس بگیرید.",
    },
    services: [
      {
        slug: sharedServiceSlugs[0],
        label: "طراحی + توسعه",
        title: "طراحی وب‌سایت",
        summary: "برای معرفی خودتان، شرکت یا فروشگاهتان سایت اختصاصی می‌سازیم. از پنل سایت می‌توانید متن، عکس و محصولات را ویرایش کنید.",
        heroImage: {
          src: "/images/services/web-development-hero.webp",
          alt: "ساختاری ماژولار از لایه‌های شیشه‌ای و فلزی برای نمایش معماری یک وب‌سایت Headless",
        },
        problem: "قالب‌های آماده معمولاً برند را شبیه دیگران نشان می‌دهند و با رشد محتوا یا فروش، خیلی زود به محدودیت می‌رسند.",
        deliverables: ["طراحی UI/UX اختصاصی", "توسعه Next.js", "WordPress Headless", "SEO فنی و کنترل کیفیت"],
        overview: "مسیر مشتری را از اولین بازدید تا ثبت سفارش یا تماس طراحی می‌کنیم.",
        workflow: [
          { title: "تعریف مسیر", body: "هدف سایت، مخاطب، صفحات ضروری و اولویت‌های محتوا را پیش از طراحی مشخص می‌کنیم." },
          { title: "طراحی و ساخت", body: "رابط اختصاصی را به‌صورت واکنش‌گرا طراحی و با Next.js و WordPress Headless توسعه می‌دهیم." },
          { title: "کنترل و تحویل", body: "موبایل، سرعت، SEO فنی و محتوا بررسی می‌شود؛ سپس پنل و مسیر ادامه کار را تحویل می‌دهیم." },
        ],
        idealFor: ["برند شخصی یا کسب‌وکاری که به یک حضور حرفه‌ای نیاز دارد", "شرکتی که می‌خواهد خدمات و نمونه‌کارهایش را شفاف‌تر ارائه کند", "فروشگاهی که مسیر خرید سریع و قابل‌اعتماد می‌خواهد"],
        consultation: {
          title: "برای طراحی سایتتان راهنمایی می‌خواهید؟",
          body: "دربارهٔ نوع سایت، امکانات موردنیاز، زمان و بودجه‌تان صحبت کنیم تا پلن مناسب را انتخاب کنید.",
        },
        plans: [
          {
            name: "شخصی",
            audience: "برای متخصصان، فریلنسرها و برندهای شخصی",
            price: "۴۵",
            unit: "میلیون تومان",
            timeline: "۲ تا ۴ هفته",
            description: "یک حضور حرفه‌ای و مستقل برای معرفی شما، خدمات و نمونه‌کارها.",
            paymentNote: "امکان پرداخت قسطی وجود دارد. برای هماهنگی تماس بگیرید.",
            features: [
              "طراحی اختصاصی تا ۵ صفحه",
              "Next.js سریع و واکنش‌گرا",
              "WordPress Headless برای مدیریت محتوا",
              "بلاگ یا آرشیو نمونه‌کار",
              "SEO فنی پایه و اتصال ابزارهای گوگل",
              "آموزش پنل و ۳۰ روز پشتیبانی",
            ],
          },
          {
            name: "شرکتی",
            audience: "برای شرکت‌ها و کسب‌وکارهای خدماتی",
            price: "۸۵",
            unit: "میلیون تومان",
            timeline: "۴ تا ۷ هفته",
            description: "وب‌سایتی چندبخشی برای معرفی خدمات، اعتبار برند و تبدیل بازدیدکننده به تماس.",
            paymentNote: "امکان پرداخت قسطی وجود دارد. برای هماهنگی تماس بگیرید.",
            features: [
              "طراحی UI/UX اختصاصی تا ۱۰ صفحه",
              "Next.js + WordPress Headless",
              "ساختار دو زبانه فارسی و انگلیسی",
              "خدمات، نمونه‌کار، بلاگ و اعضای تیم",
              "موشن هدفمند، SEO فنی و آنالیتیکس",
              "آموزش پنل و ۶۰ روز پشتیبانی",
            ],
            featured: true,
          },
          {
            name: "فروشگاهی",
            audience: "برای برندهای محصول‌محور و فروش آنلاین",
            price: "۱۶۵",
            unit: "میلیون تومان",
            timeline: "۸ تا ۱۲ هفته",
            description: "فروشگاه Headless اختصاصی با تجربه خرید سریع و مدیریت کامل محصولات در وردپرس.",
            paymentNote: "امکان پرداخت قسطی وجود دارد. برای هماهنگی تماس بگیرید.",
            features: [
              "طراحی اختصاصی مسیر خرید و صفحات محصول",
              "Next.js + WooCommerce Headless",
              "سبد خرید، تسویه‌حساب و درگاه پرداخت",
              "دسته‌بندی، جست‌وجو و فیلتر محصولات",
              "حساب کاربری، سفارش‌ها و پیام‌های سیستمی",
              "آموزش پنل و ۹۰ روز پشتیبانی",
            ],
          },
        ],
      },
      {
        slug: sharedServiceSlugs[1],
        label: "محتوا + مدیریت",
        title: "مدیریت و تولید محتوای اینستاگرام",
        summary: "ادمینی پیج کسب‌وکار شما را از برنامه‌ریزی و انتشار پست، استوری و ریلز تا گزارش ماهانه بر عهده می‌گیریم. هر سه پلن شامل تولید ویدیو با هوش مصنوعی برای معرفی محصول یا خدماتتان هستند.",
        heroImage: {
          src: "/images/services/instagram-management-hero.webp",
          alt: "میز برنامه‌ریزی محتوا با دوربین، قاب‌های پست و استوری و مسیر انتشار منظم",
        },
        problem: "اگر برای تولید و انتشار منظم محتوا وقت ندارید، مدیریت پیج را به تیم ما بسپارید.",
        deliverables: ["تقویم محتوا، استراتژی هشتگ و زمان‌بندی انتشار", "طراحی پست و استوری، ساخت ریلز و ویدیو و کپشن‌نویسی", "تعامل با صفحات مرتبط و جذب مخاطب هدف", "طراحی و اجرای کمپین و پروموشن اینستاگرام", "قالب اختصاصی، هویت بصری و کاور هایلایت", "امنیت و بازیابی حساب، پشتیبانی فنی و گزارش ماهانه"],
        overview: "پیش از شروع هر ماه، موضوع پست‌ها و زمان انتشارشان را با شما مشخص می‌کنیم.",
        workflow: [
          { title: "شناخت صفحه", body: "در شروع همکاری، صفحه را رایگان بررسی می‌کنیم و دربارهٔ مخاطب، هدف و پلن مناسب صحبت می‌کنیم." },
          { title: "تولید و انتشار", body: "سناریو، طراحی و آماده‌سازی پست، استوری و ریلز مطابق پلن انتخابی پیش می‌رود." },
          { title: "گزارش و بهبود", body: "در پایان هر ماه، روند انتشار و داده‌های قابل‌دسترسی را مرور می‌کنیم و برای ماه بعد جهت می‌دهیم." },
        ],
        idealFor: ["کسب‌وکاری که انتشار منظم و هویت بصری یکپارچه می‌خواهد", "تیمی که می‌خواهد تولید محتوا را با یک تقویم مشخص پیش ببرد", "برندی که به گزارش ماهانه و ارتباط روشن نیاز دارد"],
        consultation: {
          title: "کدام پلن برای پیج شما مناسب است؟",
          body: "دربارهٔ تعداد پست، استوری و ریلز موردنیازتان با تیم ما صحبت کنید تا پلن مناسب پیجتان را پیدا کنیم.",
        },
        pricing: {
          eyebrow: "پلن‌های مدیریت اینستاگرام",
          title: "تعرفهٔ ماهانهٔ ادمینی اینستاگرام",
          body: "پلن برنزی، نقره‌ای یا طلایی را بر اساس تعداد پست و استوری ماهانه انتخاب کنید. تولید ویدیو با هوش مصنوعی یکی از ۱۶ خدمت مشترک هر سه پلن است. ثبت مکان و انتشار ویدیو در کانال‌های دیگر در پلن طلایی ارائه می‌شود.",
          from: "هزینه ماهانه",
          includes: "حجم محتوای ماهانه",
          featured: "پیشنهادی",
          disclaimer: "مبالغ ماهانه‌اند. نوع ریلز و جزئیات تولید پیش از عقد قرارداد هماهنگ می‌شوند. اگر پاسخ‌گویی به دایرکت یا کامنت لازم دارید، آن را در درخواستتان جداگانه مطرح کنید تا دامنهٔ همکاری روشن شود.",
        },
        sharedPlanTitle: "خدمات مشترک در هر سه پلن",
        sharedPlanFeatures: faInstagramSharedFeatures,
        plans: [
          {
            name: "برنزی",
            audience: "مناسب کسب‌وکارهای کوچک",
            monthlyToman: instagramRates.packages.bronze,
            price: formatNumber(instagramRates.packages.bronze / 1_000_000, "fa"),
            unit: "میلیون تومان",
            timeline: "ماهانه",
            description: "حجم پایه برای حفظ انتشار منظم و ساخت یک زبان بصری یکپارچه.",
            features: [
              "۸ پست در ماه؛ ریلز به انتخاب شما",
              "۳۰ تا ۵۲ استوری در ماه، متناسب با نیاز پیج",
            ],
          },
          {
            name: "نقره‌ای",
            audience: "مناسب کسب‌وکارهای متوسط",
            monthlyToman: instagramRates.packages.silver,
            price: formatNumber(instagramRates.packages.silver / 1_000_000, "fa"),
            unit: "میلیون تومان",
            timeline: "ماهانه",
            description: "انتشار پرتعدادتر برای کسب‌وکارهایی که به حضور محتوایی فعال‌تری نیاز دارند.",
            features: [
              "۱۲ پست در ماه؛ ریلز به انتخاب شما",
              "۶۰ تا ۸۰ استوری در ماه، متناسب با نیاز پیج",
            ],
          },
          {
            name: "طلایی",
            audience: "مناسب کسب‌وکارهای بزرگ",
            monthlyToman: instagramRates.packages.gold,
            price: formatNumber(instagramRates.packages.gold / 1_000_000, "fa"),
            unit: "میلیون تومان",
            timeline: "ماهانه",
            description: "بیشترین حجم انتشار، همراه با توزیع محتوا در کانال‌های تکمیلی برند.",
            features: [
              "۱۶ پست در ماه؛ ریلز به انتخاب شما",
              "۱۲۰ استوری در ماه، بر اساس نیاز پیج",
              "ثبت مکان کسب‌وکار در گوگل‌مپ، بلد و نشان",
              "انتشار محتوا در کانال آپارات یا یوتیوب",
            ],
            featured: true,
          },
        ],
      },
      supportService.fa,
    ],
    pricing: {
      eyebrow: "پلن‌های طراحی سایت",
      title: "هزینهٔ سایت شخصی، شرکتی و فروشگاهی",
      body: "هر سه پلن طراحی اختصاصی و پنل ویرایش محتوا دارند. تعداد صفحه‌ها، امکانات و زمان تحویل هر پلن را مقایسه کنید.",
      from: "شروع از",
      includes: "شامل",
      featured: "پیشنهاد FMS",
      disclaimer: "قیمت‌ها شروع پروژه را نشان می‌دهند. هزینه دامنه، هاست، سرویس‌های پولی و امکانات خارج از محدوده پس از تماس جداگانه برآورد می‌شود.",
      mobileCarousel: { hint: "برای مقایسه پلن‌ها افقی ورق بزنید" },
    },
    process: [
      { title: "شناخت نیاز شما", body: "دربارهٔ مشتری‌هایتان و کاری که می‌خواهید در سایت یا پیج انجام دهند صحبت می‌کنیم.", output: "خلاصه مسئله" },
      { title: "برنامه‌ریزی", body: "صفحه‌ها، محتوای موردنیاز و سبک طراحی را با هم انتخاب می‌کنیم.", output: "نقشه تجربه" },
      { title: "طراحی و اجرا", body: "طرح و محتوای اولیه را برایتان می‌فرستیم تا پیش از تکمیل کار آن‌ها را بررسی کنید.", output: "نسخه قابل بررسی" },
      { title: "بررسی پیش از انتشار", body: "متن و تصاویر را کنترل می‌کنیم. برای سایت، سرعت، سئو و نمایش در موبایل را هم می‌سنجیم.", output: "گزارش کیفیت" },
      { title: "انتشار و تحویل", body: "بعد از انتشار، نحوهٔ کار با سایت یا گزارش عملکرد پیج را با شما مرور می‌کنیم.", output: "انتشار و برنامه رشد" },
    ],
    reasons: [
      { title: "یک مسیر یکپارچه", body: "استراتژی، ظاهر و اجرا از یک مسئله مشترک شروع می‌شوند؛ نه از سه brief جدا.", tag: "استراتژی" },
      { title: "راهکار متناسب", body: "ساختار پروژه با نیاز واقعی تعریف می‌شود، نه با یک قالب آماده یا مد زودگذر.", tag: "طراحی" },
      { title: "کیفیت قابل سنجش", body: "ظاهر، سرعت، دسترسی و عملکرد فنی در یک چرخه کنترل کیفیت بررسی می‌شوند.", tag: "ساخت" },
      { title: "ارتباط روشن", body: "تصمیم‌ها، وضعیت و قدم بعدی در طول مسیر شفاف و قابل پیگیری باقی می‌مانند.", tag: "رشد" },
    ],
    work: {
      title: "نمونه‌کارهای فیوچر مدیا",
      intro: "از بین پروژه‌های طراحی سایت و مدیریت اینستاگرام انتخاب کنید. جزئیات هر پروژه و تصاویر کار را ببینید.",
      consultation: {
        title: "برای کسب‌وکارتان یک وب‌سایت می‌خواهید؟",
        body: "دربارهٔ سایت موردنیاز، امکانات و بودجه‌تان با تیم فیوچر مدیا صحبت کنید تا مسیر اجرای پروژه را مشخص کنیم.",
      },
    },
    social: [
      {
        tag: "معرفی",
        title: "چرا فیوچر مدیا سرویس؟",
        body: "یک ریل عمومی درباره شروع گفتگو و توضیح پروژه.",
        href: "https://www.instagram.com/reel/DGiL0aHzUuq/",
      },
      {
        tag: "پشت صحنه",
        title: "فیلم‌برداری و تدوین ریلز",
        body: "نمونه عمومی مرتبط با تولید و تدوین محتوای ویدیویی.",
        href: "https://www.instagram.com/reel/DCzrCJexQwi/",
      },
      {
        tag: "Instagram",
        title: "@future.m.services",
        body: "برای دیدن تازه‌ترین محتوای منتشرشده، صفحه رسمی را دنبال کنید.",
        href: "https://www.instagram.com/future.m.services/",
      },
    ],
    about: {
      eyebrow: "درباره FMS",
      title: "درباره فیوچر مدیا سرویسز",
      intro: "ما در فیوچر مدیا سرویسز طراحی سایت، برنامه‌نویسی و تولید محتوای اینستاگرام را در یک تیم پیش می‌بریم.",
      statement: "کار ما از یک سؤال شروع می‌شود. مشتری وقتی به سایت یا پیج شما می‌رسد، دنبال چه چیزی می‌گردد؟",
      values: [
        { title: "وضوح قبل از سرعت", body: "پیش از تولید، مسئله و اولویت‌ها را روشن می‌کنیم." },
        { title: "جزئیات با دلیل", body: "هر انتخاب بصری یا فنی باید نقشی واقعی داشته باشد." },
        { title: "صداقت در ارائه", body: "داده، نتیجه یا نمونه‌کاری که تأیید نشده باشد منتشر نمی‌شود." },
      ],
    },
    contact: {
      eyebrow: "تماس با FMS",
      title: "تماس با فیوچر مدیا",
      intro: "برای انتخاب خدمت و بررسی زمان و هزینهٔ اجرا با تیم فیوچر مدیا تماس بگیرید.",
      briefLabel: "پیش از تماس",
      estimateNote: "برای برآورد هزینه، امکانات سایت یا تعداد پست و استوری موردنظرتان را مشخص کنید. برای پشتیبانی هوشمند، تعداد تقریبی پیام‌های ماهانه و اعضای تیم را بگویید.",
      directTitle: "برای تماس چه چیزهایی آماده کنید؟",
      directBody: "نشانی سایت یا پیج فعلی، هدف پروژه و امکانات موردنیاز را در تماس مطرح کنید.",
    },
    privacy: {
      eyebrow: "حریم خصوصی",
      title: "سیاست حریم خصوصی FMS",
      intro: "راه ارتباطی نسخهٔ فارسی سایت تماس تلفنی است. تیم FMS از فرم نسخه‌های انگلیسی و ایتالیایی برای پاسخ به درخواست‌های پروژه استفاده می‌کند.",
      items: [
        { title: "اطلاعاتی که از فرم دریافت می‌کنیم", body: "در نسخه‌های انگلیسی و ایتالیایی، آدرس ایمیل، متن پیام، زبان فرم و زمان ارسال به صندوق ایمیل FMS می‌رسد. برای درخواست حذف پیام می‌توانید به پاسخ ما ایمیل بزنید یا از همان فرم استفاده کنید." },
        { title: "جلوگیری از ارسال تکراری", body: "برای تشخیص پیام‌های تکراری، رسیدی شامل شناسه‌های رمزنگاری‌شدهٔ درخواست و شبکه ثبت می‌شود. رسید پس از ۲۴ ساعت منقضی و در پاک‌سازی بعدی حذف می‌شود." },
        { title: "لینک‌های بیرونی", body: "لینک اینستاگرام یک سرویس مستقل است و استفاده از آن تابع سیاست حریم خصوصی همان سرویس است." },
        { title: "آمار اختیاری بازدید", body: "با موافقت شما، Google Analytics از کوکی‌ها برای سنجش منبع ورود، بازدید صفحات و پلن‌ها، کلیک روی تماس و ارسال موفق فرم استفاده می‌کند. شماره، ایمیل و متن پیام را به‌عنوان دادهٔ آماری ارسال نمی‌کنیم. انتخابتان در همین مرورگر ذخیره می‌شود. از «تنظیمات آمار بازدید» در پایین سایت می‌توانید انصراف دهید. استفاده از سایت بدون این کوکی‌ها هم ممکن است." },
      ],
    },
    faq: {
      eyebrow: "پاسخ‌های کوتاه و روشن",
      title: "پیش از شروع همکاری، این‌ها را بدانید.",
      intro: "اگر پاسخ موردنظر شما این‌جا نیست، در یک تماس کوتاه درباره جزئیات پروژه صحبت می‌کنیم.",
      allLabel: "سوالات متداول",
      moreLabel: "دیدن همه سوالات",
      contactPrompt: "پاسخ موردنظر را پیدا نکردید؟",
      contactTitle: "برای بررسی دقیق شرایط پروژه، تماس بگیرید.",
      items: [
        { question: "برای شروع پروژه چه کار کنیم؟", answer: "با تیم FMS تماس بگیرید تا دربارهٔ خدمت موردنیاز، محتوای آماده و زمان‌بندی پروژه صحبت کنیم." },
        { question: "طراحی سایت چقدر زمان می‌برد؟", answer: "بسته به گستره پروژه، زمان اجرای پلن‌های وب‌سایت از حدود ۲ تا ۱۲ هفته متغیر است. زمان‌بندی دقیق پس از مشخص‌شدن محتوا و امکانات پروژه تعیین می‌شود." },
        { question: "آیا برای تمام پلن‌های طراحی سایت امکان پرداخت قسطی وجود دارد؟", answer: "بله. برای هر سه پلن طراحی سایت امکان پرداخت قسطی وجود دارد. برای هماهنگی شرایط پرداخت تماس بگیرید." },
        { question: "بعد از تحویل سایت، خودمان می‌توانیم محتوا را تغییر دهیم؟", answer: "بله. برای سایت‌های Headless WordPress، پنل مدیریت محتوا و آموزش استفاده از آن در محدوده هر پلن ارائه می‌شود." },
        { question: "مدیریت اینستاگرام شامل چه چیزهایی است؟", answer: "هر سه پلن شامل تقویم محتوا، طراحی پست و استوری، ساخت ریلز، تولید ویدیو با هوش مصنوعی، طراحی هویت بصری پیج و گزارش ماهانه هستند. تعداد پست و استوری به پلن انتخابی شما بستگی دارد." },
        { question: "هزینه نهایی چه زمانی مشخص می‌شود؟", answer: "قیمت‌های سایت نقطه شروع هستند. پس از مشخص‌شدن محدوده، محتوا و امکانات لازم، برآورد نهایی را اعلام می‌کنیم." },
      ],
    },
    serviceDetail: {
      problem: "مسئله",
      deliverables: "خروجی‌های قابل تعریف",
      approach: "رویکرد اجرا",
      idealFor: "این خدمت برای چه کسانی مناسب است؟",
    },
    common: {
      explore: "مشاهده جزئیات",
      allServices: "همه خدمات",
      viewWork: "نمونه‌کارها",
      pending: "در انتظار محتوای تأییدشده",
      projectPrompt: "تماس بگیرید",
      back: "بازگشت",
      notFound: "این صفحه پیدا نشد.",
      notFoundBody: "ممکن است آدرس تغییر کرده باشد یا محتوا هنوز منتشر نشده باشد.",
      home: "بازگشت به خانه",
      skipToContent: "رفتن به محتوای اصلی",
      privacy: "حریم خصوصی",
      homeAria: "صفحهٔ اصلی فیوچر مدیا سرویسز (FMS)",
      mainNavAria: "پیمایش اصلی",
      mobileNavAria: "پیمایش موبایل",
      footerNavAria: "پیمایش پایین صفحه",
      switchToEnglishAria: "Switch to English",
      switchToPersianAria: "تغییر زبان به فارسی",
      footerLine: "طراحی سایت، مدیریت اینستاگرام و پشتیبانی هوشمند مشتریان",
      rights: "تمام حقوق محفوظ است.",
    },
  },
  en: {
    localeName: "English",
    nav: {
      services: "Services",
      work: "Work",
      blog: "Blog",
      about: "About",
      contact: "Contact",
      faq: "FAQs",
      start: "Email us",
      menu: "Open menu",
      close: "Close menu",
    },
    hero: {
      eyebrow: "Future Media Services",
      title: "Web design &",
      accent: "Instagram management",
      body: "We build websites, create and manage Instagram content and set up smart customer support across your channels.",
      primary: "Email our team",
      secondary: "View our work",
      canvasLabel: "A three-dimensional wing sculpture, representing motion, ambition, and forward momentum.",
    },
    sections: {
      servicesEyebrow: "What we build",
      servicesTitle: "Our services",
      servicesBody: "Compare website design, Instagram content management and smart customer support.",
      workEyebrow: "Selected work",
      workTitle: "Work that does more than look the part.",
      workBody: "Visual previews of real websites. Select any card to visit the live experience.",
      processEyebrow: "How we work",
      processTitle: "From our first conversation to launch",
      processBody: "Every stop produces a concrete decision and a reviewable output, so the project never disappears into a black box.",
      servicesPageIntro: "Choose a service to see the process, deliverables and plans.",
      whyEyebrow: "Why FMS?",
      whyTitle: "Four lenses. One team. One coherent result.",
      whyBody: "Strategy, design, delivery and growth do not make isolated decisions. All four lenses stay focused on the same problem from day one.",
      socialEyebrow: "From our team",
      socialTitle: "A short look at the thinking and content behind FMS.",
      finalTitle: "Your next project can start today.",
      finalBody: "Send us your project details and we’ll reply by email with the next steps.",
    },
    services: [
      {
        slug: sharedServiceSlugs[0],
        label: "Design + build",
        title: "Website design & development",
        summary: "We design and build websites for professionals, companies and online shops, with Next.js for the public site and WordPress for day-to-day editing.",
        heroImage: {
          src: "/images/services/web-development-hero.webp",
          alt: "A modular glass-and-metal structure representing a headless website architecture",
        },
        problem: "Ready-made templates often make brands look interchangeable and become restrictive as content or commerce needs grow.",
        deliverables: ["Custom UI/UX design", "Next.js development", "Headless WordPress", "Technical SEO & quality assurance"],
        overview: "We do not treat a website as a bundle of pages. We design the visitor journey, essential content and contact moments alongside the visual identity, so the finished site is ready to use and grow from day one.",
        workflow: [
          { title: "Define the route", body: "We clarify the site's purpose, audience, essential pages and content priorities before design begins." },
          { title: "Design and build", body: "The custom responsive interface is designed and developed with Next.js and headless WordPress." },
          { title: "Check and hand over", body: "We review mobile, performance, technical SEO and content, then hand over the CMS and next-step guidance." },
        ],
        idealFor: ["A personal brand or business that needs a credible digital home", "A company that wants to explain its services and work more clearly", "A shop that needs a fast, trustworthy buying journey"],
        consultation: {
          title: "Let’s plan your website",
          body: "Tell us what your website needs, your timeline and your budget. We’ll help you choose the right plan.",
        },
        plans: [
          {
            name: "Personal",
            audience: "For experts, freelancers and personal brands",
            price: "45M",
            unit: "toman",
            timeline: "2–4 weeks",
            description: "A polished, independent home for your profile, services and selected work.",
            paymentNote: "You can pay in instalments. Email us to agree a schedule.",
            features: [
              "Custom design for up to 5 pages",
              "Fast, responsive Next.js frontend",
              "Headless WordPress content management",
              "Blog or portfolio archive",
              "Core technical SEO and Google tools",
              "CMS training and 30 days of support",
            ],
          },
          {
            name: "Corporate",
            audience: "For companies and service businesses",
            price: "85M",
            unit: "toman",
            timeline: "4–7 weeks",
            description: "A multi-section website built to explain services, strengthen credibility and turn visits into enquiries.",
            paymentNote: "You can pay in instalments. Email us to agree a schedule.",
            features: [
              "Custom UI/UX for up to 10 pages",
              "Next.js + headless WordPress",
              "Persian and English structure",
              "Services, work, blog and team content",
              "Purposeful motion, technical SEO and analytics",
              "CMS training and 60 days of support",
            ],
            featured: true,
          },
          {
            name: "Commerce",
            audience: "For product brands and online retail",
            price: "165M",
            unit: "toman",
            timeline: "8–12 weeks",
            description: "A custom headless shop with a fast buying experience and complete product control in WordPress.",
            paymentNote: "You can pay in instalments. Email us to agree a schedule.",
            features: [
              "Custom purchase journey and product pages",
              "Next.js + headless WooCommerce",
              "Cart, checkout and payment gateway",
              "Product categories, search and filters",
              "Customer account, orders and system messages",
              "CMS training and 90 days of support",
            ],
          },
        ],
      },
      {
        slug: sharedServiceSlugs[1],
        label: "Content + management",
        title: "Instagram content management",
        summary: "We plan and publish your posts, stories and reels, then report on performance each month. All three plans include AI video production to showcase your products or services.",
        heroImage: {
          src: "/images/services/instagram-management-hero.webp",
          alt: "A content planning desk with a camera, post and story frames, and an organized publishing route",
        },
        problem: "Publishing without a calendar, visual language or regular reporting consumes time without necessarily creating durable growth.",
        deliverables: ["Content calendar, hashtag strategy and publishing schedule", "Post and story design, reels, video and caption writing", "Relevant account engagement and audience development", "Instagram campaign planning, execution and promotion", "Custom templates, visual identity and highlight covers", "Account security, recovery, technical support and monthly reporting"],
        overview: "Content management starts with a real calendar. We then move topic, format, design and publishing time through a steady rhythm, making the page recognizable to its audience and trackable for your team.",
        workflow: [
          { title: "Understand the page", body: "We review your account at no charge and email you about your audience, goals and a suitable plan." },
          { title: "Create and publish", body: "Scripts, design and production for posts, stories and reels move forward according to the chosen plan." },
          { title: "Report and improve", body: "At the end of each month, we review the publishing rhythm and available data, then set direction for the next one." },
        ],
        idealFor: ["A business that needs consistent publishing and a unified visual identity", "A team that wants to work from a defined content calendar", "A brand that needs monthly reporting and clear communication"],
        consultation: {
          title: "Which Instagram plan fits your page?",
          body: "Tell us how many posts, stories and reels you need each month. We’ll help you choose a plan.",
        },
        pricing: {
          eyebrow: "Instagram management plans",
          title: "Three levels for consistent content management.",
          body: "Choose Bronze, Silver or Gold by monthly publishing volume. AI video production is one of 16 services included in all three plans. Gold adds map listings and distribution to an additional video channel.",
          from: "Monthly fee",
          includes: "Monthly content volume",
          featured: "Recommended",
          disclaimer: "Monthly fees are in Iranian toman. We agree on reel formats, production details and the materials you’ll supply before you sign.",
        },
        sharedPlanTitle: "Included in all three plans",
        sharedPlanFeatures: enInstagramSharedFeatures,
        plans: [
          {
            name: "Bronze",
            audience: "For small businesses",
            monthlyToman: instagramRates.packages.bronze,
            price: `${instagramRates.packages.bronze / 1_000_000}M`,
            unit: "toman",
            timeline: "monthly",
            description: "A foundational volume for consistent publishing and a coherent visual language.",
            features: [
              "8 posts per month; reels can be selected",
              "30–52 stories per month, based on page needs",
            ],
          },
          {
            name: "Silver",
            audience: "For medium-sized businesses",
            monthlyToman: instagramRates.packages.silver,
            price: `${instagramRates.packages.silver / 1_000_000}M`,
            unit: "toman",
            timeline: "monthly",
            description: "A higher publishing cadence for businesses that need a more active content presence.",
            features: [
              "12 posts per month; reels can be selected",
              "60–80 stories per month, based on page needs",
            ],
          },
          {
            name: "Gold",
            audience: "For large businesses",
            monthlyToman: instagramRates.packages.gold,
            price: `${instagramRates.packages.gold / 1_000_000}M`,
            unit: "toman",
            timeline: "monthly",
            description: "The highest publishing volume with distribution across additional brand channels.",
            features: [
              "16 posts per month; reels can be selected",
              "120 stories per month, based on page needs",
              "Business location registration on Google Maps, Balad and Neshan",
              "Content publishing to an Aparat or YouTube channel",
            ],
            featured: true,
          },
        ],
      },
      supportService.en,
    ],
    pricing: {
      eyebrow: "Website plans",
      title: "Compare our three website plans",
      body: "Every plan includes a custom design and a dashboard to edit your content. Compare page counts, features and delivery times.",
      from: "Starting from",
      includes: "Included",
      featured: "FMS recommendation",
      disclaimer: "Starting prices are in Iranian toman. We quote separately for domain registration, hosting, paid services and additional features.",
      mobileCarousel: { hint: "Swipe horizontally to compare plans" },
    },
    process: [
      { title: "Discover", body: "We clarify the business, audience, problem and measure of success.", output: "Problem brief" },
      { title: "Plan the site", body: "We agree on the pages, content priorities and visual direction.", output: "Experience map" },
      { title: "Build", body: "Design, development and motion progress in short, visible cycles.", output: "Reviewable release" },
      { title: "Validate", body: "Mobile, accessibility, performance, content and SEO are tested.", output: "Quality report" },
      { title: "Launch & grow", body: "Release, handover and the next improvement path are documented.", output: "Launch & growth plan" },
    ],
    reasons: [
      { title: "One connected path", body: "Strategy, visual design and delivery begin with the same problem—not three separate briefs.", tag: "Strategy" },
      { title: "A considered solution", body: "The project is shaped around the real need, not a ready-made template or a passing trend.", tag: "Design" },
      { title: "Measurable quality", body: "Appearance, speed, accessibility and technical behaviour share one quality loop.", tag: "Build" },
      { title: "Clear communication", body: "Decisions, status and the next step stay visible and traceable throughout the work.", tag: "Grow" },
    ],
    work: {
      title: "Our work",
      intro: "Explore the designs, our role and the technology behind each project. The case studies include screenshots and links to the sites or demos.",
      consultation: {
        title: "Let’s talk about your new website",
        body: "Tell the Future Media Services team what your business needs, which features matter and what budget you have in mind.",
      },
    },
    social: [
      {
        tag: "Introduction",
        title: "Why Future Media Services?",
        body: "A public reel inviting people to start a conversation and describe their project.",
        href: "https://www.instagram.com/reel/DGiL0aHzUuq/",
      },
      {
        tag: "Behind the scenes",
        title: "Reel production & editing",
        body: "A public example related to filming and editing short-form video content.",
        href: "https://www.instagram.com/reel/DCzrCJexQwi/",
      },
      {
        tag: "Instagram",
        title: "@future.m.services",
        body: "Follow the official profile for the latest published work and updates from FMS.",
        href: "https://www.instagram.com/future.m.services/",
      },
    ],
    about: {
      eyebrow: "About FMS",
      title: "About Future Media Services",
      intro: "Future Media Services brings web designers, developers and content creators together to build websites and manage Instagram for businesses.",
      statement: "At handover, your customers should be able to find what they need and your team should know how to update the site.",
      values: [
        { title: "A clear brief", body: "We define the problem and priorities before production begins." },
        { title: "Design with a purpose", body: "Every visual and technical decision should earn its place." },
        { title: "Documented work", body: "Our case studies describe our role, the tools we used and what the screenshots show." },
      ],
    },
    contact: {
      eyebrow: "Contact FMS",
      title: "Contact Future Media Services",
      intro: "Tell us about your website or Instagram project. Our team will reply by email about the scope, timing and cost.",
      briefLabel: "Before you write",
      estimateNote: "An initial estimate is more precise if you know the site type, languages, available content and preferred timing.",
      directTitle: "What to include in your message",
      directBody: "Include your current website or profile, the content you already have and the features you need.",
    },
    privacy: {
      eyebrow: "Privacy",
      title: "How we use your email and message",
      intro: "When you submit the form, FMS receives your email address and message so our team can reply to your enquiry.",
      items: [
        { title: "What we receive", body: "Your email address, message, form language and submission time go to the FMS inbox. To ask us to delete your enquiry, reply to our email or use the contact form." },
        { title: "Preventing duplicate messages", body: "To prevent duplicate submissions, delivery receipts contain keyed identifiers for the enquiry and network. Receipts expire after 24 hours and are removed during the next cleanup." },
        { title: "External links", body: "Instagram is an independent service, and its own privacy policy applies when you visit it." },
        { title: "Optional analytics", body: "With your permission, Google Analytics uses cookies to measure referral sources, pages and plans viewed, contact clicks and successful form submissions. We exclude phone numbers, emails and message content from these events. Your choice is saved in this browser. You can withdraw it under Analytics settings in the footer and still use the site." },
      ],
    },
    faq: {
      eyebrow: "Clear, short answers",
      title: "What to know before we begin.",
      intro: "If you have another question about your project, send us a message and we’ll reply by email.",
      allLabel: "Frequently asked questions",
      moreLabel: "View all questions",
      contactPrompt: "Did not find the answer you need?",
      contactTitle: "Talk to us about your project.",
      items: [
        { question: "How do we start a project?", answer: "Use the contact form to tell us which service you need, what content you have and when you want to launch. We’ll send you the next steps by email." },
        { question: "How long does a website take?", answer: "Website plans typically take about 2 to 12 weeks, depending on scope. The final schedule is set once content and required capabilities are clear." },
        { question: "Can I pay for my website in instalments?", answer: "Yes. All three website plans offer instalments. We agree the payment schedule with you before work starts." },
        { question: "Can we update the website content after handover?", answer: "Yes. Headless WordPress websites include a content-management panel and training within the scope of each plan." },
        { question: "What does Instagram management include?", answer: "All three plans cover a content calendar, post and story design, reels, AI video production, visual identity and monthly reporting. The number of posts and stories depends on your plan." },
        { question: "When is the final cost confirmed?", answer: "Website prices are starting points. Once we agree on the scope, content and features, we email you a final estimate." },
      ],
    },
    serviceDetail: {
      problem: "The problem",
      deliverables: "Possible deliverables",
      approach: "How it comes together",
      idealFor: "Who this is for",
    },
    common: {
      explore: "Explore service",
      allServices: "All services",
      viewWork: "View work",
      pending: "Awaiting verified content",
      projectPrompt: "Email us",
      back: "Back",
      notFound: "This page could not be found.",
      notFoundBody: "The address may have changed, or the content may not be published yet.",
      home: "Back home",
      skipToContent: "Skip to main content",
      privacy: "Privacy",
      homeAria: "Future Media Services (FMS) home",
      mainNavAria: "Main navigation",
      mobileNavAria: "Mobile navigation",
      footerNavAria: "Footer navigation",
      switchToEnglishAria: "Switch to English",
      switchToPersianAria: "تغییر زبان به فارسی",
      footerLine: "Web design, Instagram content and smart customer support.",
      rights: "All rights reserved.",
    },
  },
  it: italianCopy,
};

export function findService(locale: Locale, slug: string) {
  return copy[locale].services.find((service) => service.slug === slug);
}

export const serviceSlugs = [...sharedServiceSlugs];
