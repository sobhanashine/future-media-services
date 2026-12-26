import { describe, expect, it } from "vitest";
import { copy, findService, localePath, serviceSlugs } from "./site";
import { locales, switchLocalePath } from "./locales";
import { readFileSync } from "node:fs";
import { instagramRates } from "./instagram-rates";

describe("localised content model", () => {
  it("keeps service routes aligned across locales", () => {
    expect(copy.fa.services.map((service) => service.slug)).toEqual(serviceSlugs);
    expect(copy.en.services.map((service) => service.slug)).toEqual(serviceSlugs);
  });

  it("keeps Italian services, plans and prices aligned with the published offer", () => {
    expect(copy.it.services.map(service => service.slug)).toEqual(serviceSlugs);
    for (const slug of serviceSlugs) {
      const original = findService("en", slug)!;
      const italian = findService("it", slug)!;
      expect(italian.plans?.map(plan => [plan.monthlyToman, plan.featured, plan.features.length]))
        .toEqual(original.plans?.map(plan => [plan.monthlyToman, plan.featured, plan.features.length]));
      expect(italian.heroImage?.src).toBe(original.heroImage?.src);
      expect(italian.workflow).toHaveLength(original.workflow.length);
      expect(italian.sharedPlanFeatures?.length).toBe(original.sharedPlanFeatures?.length);
    }
  });
  it("resolves every service in both languages", () => {
    for (const slug of serviceSlugs) {
      expect(findService("fa", slug)?.title).toBeTruthy();
      expect(findService("en", slug)?.title).toBeTruthy();
    }
  });

  it("keeps service photos aligned with localized descriptions", () => {
    for (const slug of ["web-development", "instagram-management"]) {
      const faService = findService("fa", slug);
      const enService = findService("en", slug);

      expect(faService?.heroImage?.src).toBe(enService?.heroImage?.src);
      expect(faService?.heroImage?.src).toMatch(/^\/images\/services\/.+\.webp$/);
      expect(faService?.heroImage?.alt).toBeTruthy();
      expect(enService?.heroImage?.alt).toBeTruthy();
    }
  });

  it("keeps support quotas and monthly and three-month prices aligned across locales", () => {
    for (const locale of locales) {
      const service = findService(locale, "smart-support")!;
      expect(service.pricing?.disclaimer).toBeUndefined();
      const plans = service.plans!;
      expect(plans.map(plan => plan.monthlyToman)).toEqual([3_000_000, 5_500_000, 8_250_000]);
      expect(plans.map(plan => plan.threeMonthToman)).toEqual([7_800_000, 12_300_000, 18_450_000]);
      expect(plans.map(plan => plan.priceOnRequest)).toEqual([false, false, false]);
      expect(plans[2].unit).toBe(locale === "fa" ? "تومان" : "toman");
      expect(plans.map(plan => plan.featured)).toEqual([false, false, true]);
    }
    const fa = findService("fa", "smart-support")!.plans!;
    expect(fa.map(plan => plan.name)).toEqual(["پایه", "رشد", "حرفه‌ای"]);
    expect(fa.map(plan => plan.price)).toEqual(["۳٬۰۰۰٬۰۰۰", "۵٬۵۰۰٬۰۰۰", "۸٬۲۵۰٬۰۰۰"]);
    expect(fa.map(plan => plan.features[0].split(" ")[0])).toEqual(["۵۰۰", "۲٬۰۰۰", "۵٬۰۰۰"]);
    expect(fa[0].features[3]).toContain("۱ جایگاه");
    expect(fa[1].features[3]).toContain("۲ همکار");
    expect(fa[2].features[3]).toContain("۵ همکار");
  });

  it("keeps three website plans aligned across locales", () => {
    const faPlans = copy.fa.services.find((service) => service.slug === "web-development")?.plans;
    const enPlans = copy.en.services.find((service) => service.slug === "web-development")?.plans;

    expect(faPlans).toHaveLength(3);
    expect(enPlans).toHaveLength(3);
    expect(faPlans?.map((plan) => plan.featured)).toEqual(enPlans?.map((plan) => plan.featured));
  });

  it("keeps three Instagram plans local and aligned across locales", () => {
    const faService = copy.fa.services.find((service) => service.slug === "instagram-management");
    const enService = copy.en.services.find((service) => service.slug === "instagram-management");

    expect(faService?.plans).toHaveLength(3);
    expect(enService?.plans).toHaveLength(3);
    const videoFeature = {
      fa: "تولید ویدیو با هوش مصنوعی",
      en: "AI video production",
      it: "Produzione di video con l’intelligenza artificiale",
    };
    for (const locale of locales) {
      const features = findService(locale, "instagram-management")?.sharedPlanFeatures;
      expect(features).toHaveLength(16);
      expect(features).toContain(videoFeature[locale]);
    }
    expect(faService?.plans?.map((plan) => plan.featured)).toEqual(enService?.plans?.map((plan) => plan.featured));
    expect(faService?.plans?.map(plan => plan.name)).toEqual(["برنزی", "نقره‌ای", "طلایی"]);
    expect(enService?.plans?.map(plan => plan.name)).toEqual(["Bronze", "Silver", "Gold"]);
    for (const service of [faService, enService]) {
      expect(service?.plans?.map(plan => plan.monthlyToman)).toEqual([11_900_000, 16_400_000, 23_800_000]);
    }
    const serviceSummary = readFileSync("public/llms.txt", "utf8");
    expect(serviceSummary).not.toMatch(/instagram service calculator|#instagram-estimator/i);
    expect(serviceSummary).toContain("https://futuremservices.ir/services/instagram-management#service-pricing-title");
    for (const locale of ["en", "fa"] as const) {
      const sheet = readFileSync(locale === "fa" ? "public/pricing-fa.md" : "public/pricing.md", "utf8");
      expect(sheet).not.toContain("#instagram-estimator");
      expect(sheet).toContain(`- ${videoFeature[locale]}\n`);
      for (const amount of Object.values(instagramRates.packages)) {
        expect(sheet).toContain(amount.toLocaleString(locale === "fa" ? "fa-IR" : "en-US"));
      }
    }
  });

  it("keeps expired offers out of the public pricing documents", () => {
    for (const file of ["public/llms.txt", "public/pricing-fa.md", "public/pricing.md"]) {
      expect(readFileSync(file, "utf8")).not.toMatch(/یلدا|Yalda/i);
    }
  });

  it("generates stable locale paths", () => {
    for (const path of ["", "/services", "/services/web-development", "/work", "/work/ofoq", "/about", "/faq", "/contact", "/privacy"]) {
      expect(localePath("fa", path)).toBe(path || "/");
      expect(localePath("en", path)).toBe(path ? `/en${path}` : "/en");
    }
    expect(localePath("fa")).toBe("/");
    expect(localePath("en")).toBe("/en");
  });

  it("switches between equivalent pages in all three languages", () => {
    for (const source of locales) {
      for (const target of locales) {
        for (const path of ["", "/work/ermetes", "/services/web-development/corporate-website", "/pricing", "/blog", "/blog/nextjs-or-wordpress-headless"]) {
          expect(switchLocalePath(target, localePath(source, path))).toBe(localePath(target, path));
        }
      }
    }
    expect(switchLocalePath("it", "/blog/persian-only-guide")).toBe("/it/blog");
  });

  it("keeps all localized page sections structurally aligned", () => {
    expect(Object.keys(copy.fa)).toEqual(Object.keys(copy.en));
    expect(copy.fa.process).toHaveLength(copy.en.process.length);
    expect(copy.fa.reasons).toHaveLength(copy.en.reasons.length);
    expect(copy.fa.social.map((item) => item.href)).toEqual(copy.en.social.map((item) => item.href));
    expect(copy.fa.faq.items).toHaveLength(copy.en.faq.items.length);
    expect(copy.fa.about.values).toHaveLength(copy.en.about.values.length);
    expect(copy.fa.privacy.items).toHaveLength(copy.en.privacy.items.length);

    for (const slug of serviceSlugs) {
      const faService = findService("fa", slug)!;
      const enService = findService("en", slug)!;
      expect(faService.deliverables).toHaveLength(enService.deliverables.length);
      expect(faService.workflow).toHaveLength(enService.workflow.length);
      expect(faService.idealFor).toHaveLength(enService.idealFor.length);
      expect(faService.plans).toHaveLength(enService.plans?.length ?? 0);
      expect(faService.plans?.map((plan) => plan.features.length)).toEqual(enService.plans?.map((plan) => plan.features.length));
    }
  });
});
