import type { PricingPlan, Service } from "./site";
import { numberLocales, type Locale } from "./locales";

const tiers: { replies: number; monthlyToman?: number; threeMonthToman?: number }[] = [
  { monthlyToman: 0, replies: 100 },
  { monthlyToman: 3_000_000, threeMonthToman: 7_800_000, replies: 500 },
  { monthlyToman: 5_500_000, threeMonthToman: 12_300_000, replies: 2_000 },
  { replies: 5_000 },
];

export const supportOfferCopy = {
  fa: { threeMonth: "آفر سه‌ماهه · مجموع قیمت", quotePrice: "نیازمند تماس", quoteAction: "تماس برای استعلام قیمت" },
  en: { threeMonth: "3-month offer · total", quotePrice: "Contact for price", quoteAction: "Request a quote" },
  it: { threeMonth: "Offerta 3 mesi · totale", quotePrice: "Prezzo su richiesta", quoteAction: "Richiedi un preventivo" },
} as const;

const planText = {
  fa: {
    names: ["آزمایشی", "پایه", "رشد", "حرفه‌ای"],
    free: "رایگان", unit: "تومان", monthly: "ماهانه",
    audience: [
      "برای شروع پاسخ‌گویی به مشتریان از روز اول",
      "برای کسب‌وکارهایی که دایرکت و کامنت هوشمند نامحدود می‌خواهند",
      "برای کسب‌وکارهایی که پیام‌های زیادی می‌گیرند",
      "برای برندهایی که تیم پشتیبانی دارند",
    ],
    descriptions: [
      "کسب‌وکارتان را رایگان راه‌اندازی کنید و دایرکت هوشمند اینستاگرام را سه روز امتحان کنید.",
      "مدیر اصلی به‌تنهایی پاسخ‌ها را مدیریت می‌کند.",
      "هر همکار با شمارهٔ خودش وارد می‌شود و بدون دسترسی به پیج اینستاگرام یا تنظیمات، پیام‌ها را پاسخ می‌دهد و پیگیری می‌کند.",
      "اعضای تیم با شماره‌های جداگانه و سطح دسترسی مشخص، هم‌زمان پیام‌ها را پاسخ می‌دهند و پیگیری می‌کنند.",
    ],
    trialReplies: "۱۰۰ پاسخ در ماه برای مجموع سرویس‌های هوش مصنوعی",
    replies: (count: string) => `${count} پاسخ تخصصی هوش مصنوعی در ماه بر اساس پایگاه دانش`,
    customers: "مشتری نامحدود در ماه",
    human: "پاسخ‌گویی انسانی نامحدود در تمام کانال‌ها",
    seats: ["فقط مدیر اصلی با ۱ جایگاه", "۳ جایگاه برای ۱ مدیر و ۲ همکار", "۶ جایگاه برای ۱ مدیر و ۵ همکار"],
    trialDm: "۳ روز دایرکت هوشمند نامحدود اینستاگرام",
    dm: "دایرکت هوشمند نامحدود اینستاگرام",
  },
  en: {
    names: ["Trial", "Basic", "Growth", "Professional"],
    free: "Free", unit: "toman", monthly: "Monthly",
    audience: [
      "For businesses getting started with customer support",
      "For unlimited smart replies to Instagram messages and comments",
      "For businesses with a high volume of messages",
      "For brands with a dedicated support team",
    ],
    descriptions: [
      "Set up for free and try unlimited smart Instagram DMs for three days.",
      "The account owner manages replies independently.",
      "Teammates sign in with their own numbers to reply and follow up without access to the Instagram account or settings.",
      "Team members can reply and follow up at the same time with separate numbers and individual access permissions.",
    ],
    trialReplies: "100 replies per month across all AI services",
    replies: (count: string) => `${count} AI replies per month based on your knowledge base`,
    customers: "Unlimited customers per month",
    human: "Unlimited human replies on all channels",
    seats: ["1 seat for the account owner", "3 seats for 1 manager and 2 teammates", "6 seats for 1 manager and 5 teammates"],
    trialDm: "3 days of unlimited smart Instagram DMs",
    dm: "Unlimited smart Instagram DMs",
  },
  it: {
    names: ["Prova", "Base", "Crescita", "Professionale"],
    free: "Gratis", unit: "toman", monthly: "Al mese",
    audience: [
      "Per iniziare a rispondere ai clienti fin dal primo giorno",
      "Per risposte intelligenti illimitate ai messaggi e ai commenti su Instagram",
      "Per le attività che ricevono molti messaggi",
      "Per i marchi con un team di assistenza",
    ],
    descriptions: [
      "Attiva il servizio gratis e prova per tre giorni i messaggi diretti intelligenti illimitati su Instagram.",
      "Il titolare gestisce in autonomia le risposte.",
      "Ogni collaboratore entra con il proprio numero e segue i messaggi senza accedere al profilo Instagram o alle impostazioni.",
      "I membri del team possono rispondere e seguire le conversazioni simultaneamente con numeri distinti e permessi individuali.",
    ],
    trialReplies: "100 risposte al mese in totale per tutti i servizi di IA",
    replies: (count: string) => `${count} risposte AI al mese basate sulle informazioni aziendali`,
    customers: "Clienti illimitati ogni mese",
    human: "Risposte umane illimitate su tutti i canali",
    seats: ["1 accesso per il titolare", "3 accessi per 1 responsabile e 2 collaboratori", "6 accessi per 1 responsabile e 5 collaboratori"],
    trialDm: "3 giorni di messaggi diretti intelligenti illimitati su Instagram",
    dm: "Messaggi diretti intelligenti illimitati su Instagram",
  },
};

function supportPlans(locale: Locale): PricingPlan[] {
  const t = planText[locale];
  const format = new Intl.NumberFormat(numberLocales[locale], { useGrouping: true });
  return tiers.map(({ monthlyToman, threeMonthToman, replies }, index) => ({
    name: t.names[index],
    audience: t.audience[index],
    description: t.descriptions[index],
    monthlyToman,
    threeMonthToman,
    priceOnRequest: monthlyToman === undefined,
    price: monthlyToman === undefined ? supportOfferCopy[locale].quotePrice : monthlyToman === 0 ? t.free : format.format(monthlyToman),
    unit: monthlyToman ? t.unit : "",
    timeline: t.monthly,
    features: monthlyToman === 0
      ? [t.trialReplies, t.human, t.trialDm]
      : [t.replies(format.format(replies)), t.customers, t.human, t.seats[index - 1], t.dm],
    featured: index === tiers.length - 1,
  }));
}

export const supportService: Record<Locale, Service> = {
  fa: {
    slug: "smart-support",
    label: "پشتیبانی مشتریان",
    title: "پشتیبانی هوشمند در تمامی پلتفرم‌ها",
    summary: "هوش مصنوعی به سؤال‌های مشتریان با اطلاعات کسب‌وکار شما پاسخ می‌دهد. تیم شما هم می‌تواند در همهٔ کانال‌ها گفتگو را ادامه دهد.",
    problem: "مشتری در دایرکت قیمت می‌پرسد و در کامنت دربارهٔ ارسال سؤال دارد. تیم شما چطور هر دو را پیگیری می‌کند؟",
    deliverables: [
      "پاسخ هوش مصنوعی بر اساس اطلاعات محصولات، خدمات و سؤال‌های متداول شما",
      "پاسخ‌گویی انسانی نامحدود در تمام کانال‌ها",
      "مدیریت دایرکت و کامنت اینستاگرام",
      "دسترسی جداگانه برای همکاران در پلن‌های رشد و حرفه‌ای",
    ],
    overview: "راه‌اندازی پشتیبانی هوشمند",
    workflow: [
      { title: "اطلاعات کسب‌وکار", body: "محصولات، خدمات و سؤال‌های پرتکرار مشتری‌ها را مشخص می‌کنیم." },
      { title: "آزمایش پاسخ‌ها", body: "با پرسش‌های واقعی، پاسخ‌های دستیار را بر اساس پایگاه دانش بررسی می‌کنید." },
      { title: "تقسیم کار تیم", body: "تعداد پاسخ‌های ماهانه و نفراتی را که به گفتگوها دسترسی دارند انتخاب می‌کنید." },
    ],
    idealFor: ["فروشگاه‌های آنلاین", "پیج‌های پرپیام", "تیم‌های پشتیبانی مشتریان"],
    pricing: {
      eyebrow: "پشتیبانی هوشمند", title: "تعرفه‌های پشتیبانی هوشمند",
      body: "تعرفه‌های ماهانه و آفرهای سه‌ماهه را بر اساس تعداد پاسخ‌های هوش مصنوعی و دسترسی اعضای تیم مقایسه کنید. پاسخ‌گویی انسانی در همهٔ پلن‌ها نامحدود است.",
      from: "ماهانه", includes: "امکانات پلن", featured: "پیشنهاد ما",
      disclaimer: "در پلن‌های پولی، دستیار با اطلاعات کسب‌وکار، محصولات، خدمات و سؤال‌های متداول شما آموزش می‌بیند. هر پلن پولی را می‌توانید ۳ روز رایگان امتحان کنید.",
    },
    plans: supportPlans("fa"),
  },
  en: {
    slug: "smart-support",
    label: "Customer support",
    title: "Smart support across all platforms",
    summary: "The AI assistant answers questions using your business information. Your team can follow up on any channel.",
    problem: "One customer asks about pricing in a DM. Another asks about delivery in a comment. How does your team handle both?",
    deliverables: [
      "AI replies based on your products, services and frequently asked questions",
      "Unlimited human replies on all channels",
      "Instagram message and comment management",
      "Separate team access on Growth and Professional",
    ],
    overview: "Setting up smart support",
    workflow: [
      { title: "Gather business information", body: "We identify the products, services and questions customers ask about most." },
      { title: "Test the answers", body: "Use real customer questions to check the assistant’s replies against your knowledge base." },
      { title: "Set up your team", body: "Choose your monthly reply allowance and who can follow up on conversations." },
    ],
    idealFor: ["Online shops", "Busy Instagram profiles", "Customer support teams"],
    pricing: {
      eyebrow: "Smart support", title: "Smart support plans",
      body: "Compare monthly plans and three-month offers by AI reply allowances and team seats. All plans include unlimited human replies.",
      from: "Monthly", includes: "Included", featured: "Recommended",
      disclaimer: "On paid plans, the assistant learns from your business information, products, services and FAQs. Try any paid plan free for 3 days.",
    },
    plans: supportPlans("en"),
  },
  it: {
    slug: "smart-support",
    label: "Servizio clienti",
    title: "Assistenza intelligente su tutte le piattaforme",
    summary: "L’assistente IA risponde con le informazioni della tua attività. Il tuo team può proseguire le conversazioni su ogni canale.",
    problem: "Un cliente chiede i prezzi in un messaggio e un altro chiede i tempi di consegna in un commento. Come li seguite entrambi?",
    deliverables: [
      "Risposte IA basate sui tuoi prodotti, servizi e domande frequenti",
      "Risposte umane illimitate su tutti i canali",
      "Gestione dei messaggi e dei commenti su Instagram",
      "Accessi separati per il team nei piani Crescita e Professionale",
    ],
    overview: "Come si attiva l’assistenza intelligente",
    workflow: [
      { title: "Informazioni aziendali", body: "Raccogliamo le informazioni sui prodotti, sui servizi e sulle domande più frequenti." },
      { title: "Verifica delle risposte", body: "Prova domande reali e verifica le risposte dell’assistente in base alle informazioni fornite." },
      { title: "Accessi al team", body: "Scegli il numero di risposte mensili e chi può seguire le conversazioni." },
    ],
    idealFor: ["Negozi online", "Profili Instagram con molti messaggi", "Team di assistenza clienti"],
    pricing: {
      eyebrow: "Assistenza intelligente", title: "Piani di assistenza intelligente",
      body: "Confronta i piani mensili e le offerte trimestrali in base alle risposte IA e agli accessi per il team. Tutti i piani includono risposte umane illimitate.",
      from: "Al mese", includes: "Servizi inclusi", featured: "Consigliato",
      disclaimer: "Nei piani a pagamento l’assistente impara dai dati aziendali, dai prodotti, dai servizi e dalle domande frequenti. Puoi provare ogni piano a pagamento gratis per 3 giorni.",
    },
    plans: supportPlans("it"),
  },
};
