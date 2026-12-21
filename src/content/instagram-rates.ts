export const instagramRates = {
  packages: { bronze: 11_900_000, silver: 16_400_000, gold: 23_800_000 },
  reelFrom: 800_000,
  photoStory: [250_000, 1_000_000],
  motionStory: [450_000, 1_500_000],
  units: { story: 50_000, motion: 80_000, post: 100_000, banner: 60_000 },
  extras: [
    { fa: "کاور و پشت‌کاور ریلز", en: "Reel cover and back cover", it: "Copertina e grafica finale del reel", price: 200_000 },
    { fa: "ذخیرهٔ استوری و طراحی کاور", en: "Saved story and cover", it: "Storia in evidenza e copertina", price: 150_000 },
    { fa: "طراحی لوگوتایپ", en: "Logotype design", it: "Design del logotipo", price: 100_000 },
    { fa: "تنظیم بیو", en: "Profile bio setup", it: "Ottimizzazione della biografia", price: 50_000 },
    { fa: "بازیابی پیج", en: "Account recovery", it: "Recupero dell’account", price: 500_000 },
    { fa: "تقویم محتوایی", en: "Content calendar", it: "Calendario editoriale", price: 300_000 },
    { fa: "سناریونویسی", en: "Scriptwriting", it: "Sceneggiatura", price: 400_000 },
    { fa: "امنیت پیج", en: "Account security", it: "Sicurezza del profilo", price: 200_000 },
    { fa: "پشتیبانی", en: "Support", it: "Assistenza", price: 100_000 },
  ],
} as const;

export type EstimateSelection = {
  stories: number;
  motion: boolean;
  posts: number;
  banners: number;
  extras: number[];
};

export function monthlyInstagramEstimate(selection: EstimateSelection) {
  const { units, extras } = instagramRates;
  const { stories, motion, posts, banners } = selection;
  const extrasTotal = extras.reduce((total, extra, index) => total + (selection.extras.includes(index) ? extra.price : 0), 0);
  return stories * (motion ? units.motion : units.story) + posts * units.post + banners * units.banner + extrasTotal;
}

export const instagramRateCopy = {
  fa: {
    currency: "تومان", through: "تا", photo: "استوری عکس", motion: "استوری موشن",
    estimate: "برآورد هزینهٔ ماهانهٔ سفارشی", estimateIntro: "برای یک برنامهٔ ماهانه، تعداد محتوا و خدمات موردنیازتان را انتخاب کنید.",
    quantity: "تعداد در ماه", format: "نوع استوری", still: "معمولی", animated: "موشن", stories: "استوری", posts: "پست", banners: "بنر تخفیف یا مسابقه",
    perItem: "برای هر عدد", extras: "خدمات تکمیلی", total: "برآورد ماهانه", call: "تماس دربارهٔ سفارش", noScript: "برای برآورد مجموع با این تعرفه‌ها، با FMS تماس بگیرید.",
    invalid: "تعداد را با یک عدد صحیح و نامنفی وارد کنید.",
    more: "محاسبه‌گر هزینهٔ ماهانه",
  },
  en: {
    currency: "toman", through: "to", photo: "Photo story", motion: "Motion story",
    estimate: "Build a monthly estimate", estimateIntro: "Choose monthly content quantities and optional services.",
    quantity: "Number per month", format: "Story format", still: "Standard", animated: "Motion", stories: "Stories", posts: "Posts", banners: "Promotion or competition banners",
    perItem: "each", extras: "Optional services", total: "Monthly estimate", call: "Email us about your order", noScript: "Email FMS for a total using the rates shown here.",
    invalid: "Enter a valid non-negative whole quantity.",
    more: "Monthly cost calculator",
  },
  it: {
    currency: "toman",
    through: "–",
    photo: "Storia fotografica",
    motion: "Storia animata",
    estimate: "Calcola il costo mensile",
    estimateIntro: "Scegli quanti contenuti ti servono ogni mese e gli eventuali servizi aggiuntivi.",
    quantity: "Quantità al mese",
    format: "Formato della storia",
    still: "Statica",
    animated: "Animata",
    stories: "Storie",
    posts: "Post",
    banners: "Banner per promozioni o concorsi",
    perItem: "ciascuno",
    extras: "Servizi aggiuntivi",
    total: "Stima mensile",
    call: "Scrivici per concordare l’ordine",
    noScript: "Per calcolare il totale in base a queste tariffe, contatta FMS.",
    invalid: "Inserisci un numero intero pari o superiore a zero.",
    more: "Calcolatore del costo mensile",
  },
} as const;
