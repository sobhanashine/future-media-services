import { numberLocales, type Locale } from "./locales";
import type { PricingPlan, Service } from "./site";

export const yaldaOffer = {
  discountToman: 3_300_000,
  startsAt: Date.parse("2026-12-18T00:00:00+03:30"),
  endsAt: Date.parse("2026-12-23T00:00:00+03:30"),
  validThrough: "2026-12-22",
} as const;

export const yaldaOfferCopy = {
  fa: {
    title: "آفر شب یلدا",
    discountUnit: "تومان تخفیف",
    description: "روی هر سه پلن ادمینی اینستاگرام",
    deadline: "تا پایان ۱ دی ۱۴۰۵",
    cta: "دیدن پلن‌های یلدایی",
    monthlyPrice: "هزینه ماهانه ویژه یلدا",
    regularPrice: "قیمت عادی",
  },
  en: {
    title: "Yalda night offer",
    discountUnit: "toman off",
    description: "All three Instagram management plans",
    deadline: "Through 22 December, Iran time",
    cta: "See Yalda plan prices",
    monthlyPrice: "Yalda monthly fee",
    regularPrice: "Regular price",
  },
  it: {
    title: "Offerta per la notte di Yalda",
    discountUnit: "toman di sconto",
    description: "Su tutti e tre i piani di gestione Instagram",
    deadline: "Fino al 22 dicembre, ora iraniana",
    cta: "Scopri i piani in offerta",
    monthlyPrice: "Tariffa mensile Yalda",
    regularPrice: "Prezzo ordinario",
  },
} as const;

export function isYaldaOfferActive(now = Date.now()) {
  return now >= yaldaOffer.startsAt && now < yaldaOffer.endsAt;
}

export type DisplayPricingPlan = PricingPlan & { regularPrice?: string };

export function getServicePricingPlans(service: Service, locale: Locale, offerActive: boolean): DisplayPricingPlan[] | undefined {
  if (!offerActive || service.slug !== "instagram-management") return service.plans;

  return service.plans?.map(plan => {
    if (plan.monthlyToman === undefined) return plan;

    const monthlyToman = plan.monthlyToman - yaldaOffer.discountToman;
    const millions = (monthlyToman / 1_000_000).toLocaleString(numberLocales[locale]);
    const price = { fa: millions, en: `${millions}M`, it: `${millions} mln` }[locale];

    return { ...plan, monthlyToman, price, regularPrice: plan.price };
  });
}
