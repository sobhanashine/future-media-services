import type { Locale } from "./locales";

type Localized = Record<Locale, string>;

export type InstagramProfile = {
  handle: string;
  url?: string;
  avatar?: string;
};

export type InstagramPortfolioProject = InstagramProfile & {
  name: Localized;
  industry: Localized;
  duration: Localized;
  description: Localized;
  screenshot: { src: string; width: number; height: number };
};

// The collaboration history comes from Melisa Eslamdoost's resume. The linked
// profiles and their public screenshots were checked on 19 December 2026.
// Entries without a confirmed address retain the account name from the resume.
function verifiedProfile(handle: string, hasAvatar = false): InstagramProfile {
  return {
    handle,
    url: `https://www.instagram.com/${handle}/`,
    avatar: hasAvatar ? `/images/instagram-portfolio/${handle}.webp` : undefined,
  };
}

export const instagramPortfolioCopy = {
  fa: {
    title: "نمونه‌کارهای اینستاگرام",
    intro: "گزیده‌ای از تجربهٔ اجرایی ملیسا اسلام‌دوست، همکار تولید محتوای FMS، در تدوین ریلز، طراحی پست و استوری و برنامه‌ریزی محتوا برای برندهای مختلف.",
    previewIntro: "نمونه‌های طراحی پست، استوری و تدوین ریلز از همکاری‌های ملیسا اسلام‌دوست، همکار تولید محتوای ما.",
    websiteWork: "طراحی وب‌سایت",
    instagramWork: "مدیریت اینستاگرام",
    choosePortfolio: "نوع نمونه‌کار",
    viewPortfolio: "مشاهده نمونه‌کارها",
    allPortfolio: "همه نمونه‌کارهای اینستاگرام",
    visitProfile: "مشاهده پیج",
    previewProfile: "نمای پیج",
    snapshotNote: "نمای پیج‌ها در ۲۸ آذر ۱۴۰۵ ثبت شده است.",
    archiveTitle: "همکاری‌های بیشتر",
    archiveUnit: "پیج دیگر",
    archiveNote: "این فهرست از سوابق همکاری تهیه شده است. پیوندها برای آدرس‌های تأییدشده در دسترس‌اند.",
  },
  en: {
    title: "Instagram portfolio",
    intro: "Selected content projects from FMS content creator Melisa Eslamdoost, covering reel editing, post and story design and content planning for a range of brands.",
    previewIntro: "Post design, stories and reel editing from the collaborations of FMS content creator Melisa Eslamdoost.",
    websiteWork: "Website design",
    instagramWork: "Instagram management",
    choosePortfolio: "Portfolio service",
    viewPortfolio: "Explore the portfolio",
    allPortfolio: "View all Instagram projects",
    visitProfile: "View Instagram profile",
    previewProfile: "Instagram profile preview",
    snapshotNote: "Public profile screenshots captured on 19 December 2026.",
    archiveTitle: "More collaborations",
    archiveUnit: "more accounts",
    archiveNote: "These accounts are part of the creator’s collaboration history. Confirmed profile addresses are linked.",
  },
  it: {
    title: "Portfolio Instagram",
    intro: "Una selezione dei progetti di Melisa Eslamdoost, content creator di FMS, tra montaggio di reel, design di post e storie e pianificazione dei contenuti per diversi brand.",
    previewIntro: "Post, storie e montaggio di reel dalle collaborazioni di Melisa Eslamdoost, content creator di FMS.",
    websiteWork: "Design di siti web",
    instagramWork: "Gestione Instagram",
    choosePortfolio: "Tipo di progetto",
    viewPortfolio: "Esplora il portfolio",
    allPortfolio: "Tutti i progetti Instagram",
    visitProfile: "Visita il profilo Instagram",
    previewProfile: "Anteprima del profilo Instagram",
    snapshotNote: "Schermate dei profili pubblici del 19 dicembre 2026.",
    archiveTitle: "Altre collaborazioni",
    archiveUnit: "altri profili",
    archiveNote: "Questi profili fanno parte delle collaborazioni documentate. Gli indirizzi confermati sono collegati.",
  },
} satisfies Record<Locale, Record<string, string>>;

export const featuredInstagramProjects: InstagramPortfolioProject[] = [
  {
    ...verifiedProfile("noora.skinhouse"),
    screenshot: { src: "/images/instagram-portfolio/noora.skinhouse-profile.webp", width: 780, height: 2240 },
    name: { fa: "خانه پوست نورا", en: "Noora Skin House", it: "Noora Skin House" },
    industry: { fa: "زیبایی و مراقبت پوست", en: "Beauty & skincare", it: "Bellezza e skincare" },
    duration: { fa: "حدود ۳ سال", en: "About 3 years", it: "Circa 3 anni" },
    description: {
      fa: "تولید ریلز و استوری، طراحی قالب پست، کپشن‌نویسی و مدیریت هایلایت.",
      en: "Reels and stories, post templates, caption writing and highlight management.",
      it: "Produzione di reel e storie, template per i post, testi e gestione delle storie in evidenza.",
    },
  },
  {
    ...verifiedProfile("pooyanwood"),
    screenshot: { src: "/images/instagram-portfolio/pooyanwood-profile.webp", width: 780, height: 2240 },
    name: { fa: "پویان وود", en: "Pooyan Wood", it: "Pooyan Wood" },
    industry: { fa: "ترمووود و چوب", en: "Thermowood & timber", it: "Termolegno e legname" },
    duration: { fa: "حدود ۱٫۵ سال", en: "About 1.5 years", it: "Circa 1,5 anni" },
    description: {
      fa: "تدوین ویدیوهای معرفی محصول و پروژه، طراحی پست فنی و تنظیم تقویم محتوایی.",
      en: "Product and project videos, technical post design and editorial calendar planning.",
      it: "Video di prodotti e progetti, design di post tecnici e pianificazione del calendario editoriale.",
    },
  },
  {
    ...verifiedProfile("thermowood.sirjan"),
    screenshot: { src: "/images/instagram-portfolio/thermowood.sirjan-profile.webp", width: 780, height: 2240 },
    name: { fa: "ترمووود سیرجان", en: "Thermowood Sirjan", it: "Thermowood Sirjan" },
    industry: { fa: "ترمووود و ساختمان", en: "Thermowood & construction", it: "Termolegno ed edilizia" },
    duration: { fa: "حدود ۲۰ ماه", en: "About 20 months", it: "Circa 20 mesi" },
    description: {
      fa: "تدوین فیلم‌های پروژه، طراحی قالب پست و کپشن تخصصی صنعت ساختمان.",
      en: "Editing project footage, creating templates and writing construction-focused captions.",
      it: "Montaggio di riprese dei progetti, creazione di template e testi per il settore edile.",
    },
  },
  {
    ...verifiedProfile("ekrami_yadaki"),
    screenshot: { src: "/images/instagram-portfolio/ekrami_yadaki-profile.webp", width: 780, height: 2240 },
    name: { fa: "بازرگانی اکرامی", en: "Ekrami", it: "Ekrami" },
    industry: { fa: "خودرو و لوازم یدکی", en: "Automotive & parts", it: "Auto e ricambi" },
    duration: { fa: "حدود ۱۶ ماه", en: "About 16 months", it: "Circa 16 mesi" },
    description: {
      fa: "تدوین ریلز معرفی قطعات، طراحی پست محصول و کپشن فروش‌محور.",
      en: "Product reels for auto parts, product post design and sales-oriented captions.",
      it: "Reel dedicati ai ricambi, design di post prodotto e testi orientati alle vendite.",
    },
  },
  {
    ...verifiedProfile("wood_pelact"),
    screenshot: { src: "/images/instagram-portfolio/wood_pelact-profile.webp", width: 780, height: 2240 },
    name: { fa: "وود پلاکت", en: "Wood Pelact", it: "Wood Pelact" },
    industry: { fa: "صنایع چوب", en: "Wood industry", it: "Industria del legno" },
    duration: { fa: "حدود ۱۴ ماه", en: "About 14 months", it: "Circa 14 mesi" },
    description: {
      fa: "تولید و تدوین محتوای ویدیویی و طراحی قالب پست برای هویت بصری برند.",
      en: "Video content production and editing, and branded post templates.",
      it: "Produzione e montaggio di contenuti video e template per i post del brand.",
    },
  },
  {
    ...verifiedProfile("pettopofficial"),
    screenshot: { src: "/images/instagram-portfolio/pettopofficial-profile.webp", width: 780, height: 2144 },
    name: { fa: "پت‌تاپ", en: "PetTop", it: "PetTop" },
    industry: { fa: "محصولات حیوانات خانگی", en: "Pet products", it: "Prodotti per animali" },
    duration: { fa: "همکاری مستمر", en: "Continuing collaboration", it: "Collaborazione continuativa" },
    description: {
      fa: "تولید و تدوین محتوای پیج محصولات حیوانات خانگی.",
      en: "Content production and editing for the pet products brand.",
      it: "Produzione e montaggio di contenuti per il brand di prodotti per animali.",
    },
  },
];

export const instagramPreviewProjects = [
  "noora.skinhouse",
  "pettopofficial",
  "thermowood.sirjan",
].flatMap(handle => featuredInstagramProjects.filter(project => project.handle === handle));

export const otherInstagramCollaborations: { industry: Localized; profiles: InstagramProfile[] }[] = [
  {
    industry: { fa: "چوب و ساختمان", en: "Wood & construction", it: "Legno ed edilizia" },
    profiles: [
      { handle: "green_wood_org" },
      verifiedProfile("choob.heydari", true),
      verifiedProfile("termochoob", true),
      { handle: "thermo-talinwood" },
      verifiedProfile("kabinet.jafarpoor", true),
      { handle: "canadastucco" },
    ],
  },
  {
    industry: { fa: "زیبایی و هنر", en: "Beauty & art", it: "Bellezza e arte" },
    profiles: [
      { handle: "art.by.neginph" },
      { handle: "maryamsoltanzadeh_beauty.salon" },
      { handle: "shadishokoohi.art" },
      { handle: "delva.care" },
      { handle: "maryampourfaridnail" },
      { handle: "rangakart" },
    ],
  },
  {
    industry: { fa: "غذا و آشپزی", en: "Food & cooking", it: "Food e cucina" },
    profiles: [
      { handle: "khanerayaci_org" },
      { handle: "roseburg-products" },
    ],
  },
  {
    industry: { fa: "پوشاک", en: "Apparel", it: "Abbigliamento" },
    profiles: [{ handle: "happychef.irani" }],
  },
  {
    industry: { fa: "خودرو", en: "Automotive", it: "Automotive" },
    profiles: [{ handle: "aghsatkhodro_saipa" }],
  },
  {
    industry: { fa: "آموزش زبان", en: "Language education", it: "Formazione linguistica" },
    profiles: [
      { handle: "speakenglish_ms" },
      { handle: "hosseinilingo" },
      { handle: "four_9ine" },
    ],
  },
  {
    industry: { fa: "فروشگاهی، خانه و خدمات", en: "Retail, home & services", it: "Retail, casa e servizi" },
    profiles: [
      { handle: "upvc-soleymani05" },
      { handle: "respina-home" },
      { handle: "stand_rk" },
      { handle: "haddadi-store-org" },
      { handle: "mohsentousheh.law" },
      { handle: "hemaseafarinan-rasht" },
      { handle: "samparto-shop" },
      { handle: "mstgroup5060" },
      { handle: "tarahi.rad" },
      { handle: "arian-machine" },
      verifiedProfile("future.m.services"),
    ],
  },
];
