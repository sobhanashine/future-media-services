import Link from "next/link";
import { interfaceCopy } from "@/content/interface";
import { PlanFinder } from "@/components/landing/PlanFinder";
import { IllustratedBanner } from "@/components/landing/ServiceOverview";
import { landingCopy } from "@/content/landing";
import type { Locale } from "@/content/site";
import { isYaldaOfferActiveForRequest } from "@/lib/yalda-offer";
import s from "./ServicePortfolio.module.css";

export async function PlansPage({ locale }: { locale: Locale }) {
  const offerActive = await isYaldaOfferActiveForRequest();
  return <div className={s.directory}>
    <IllustratedBanner subject="pricing" locale={locale} category={interfaceCopy[locale].pricingLabel}
      title={interfaceCopy[locale].pricingTitle} />
    <section id="pricing" aria-label={landingCopy[locale].comparePlans} className={`container-shell ${s.offers}`}>
      <PlanFinder locale={locale} offerActive={offerActive}/>
    </section>
    {locale === "fa" && (
      <section className={`container-shell service-detail__content ${s.budget}`} aria-labelledby="website-budget">
        <h2 id="website-budget">برای طراحی وب‌سایت ارزان از کجا شروع کنیم؟</h2>
        <div>
          <p>اگر می‌خواهید مشتری با کارتان آشنا شود و تماس بگیرد، با معرفی خدمات، چند نمونه‌کار و راه ارتباطی شروع کنید. رزرو، فروش آنلاین یا زبان دوم را وقتی اضافه کنید که مشتری‌ها به آن نیاز دارند.</p>
          <p>برای مقایسهٔ دو پیشنهاد، هزینهٔ دامنه، هاست و تمدید پشتیبانی را هم در نظر بگیرید.</p>
          <div className={s.budgetLinks}>
            <Link href="/blog/affordable-web-design-first-year-cost">نمونهٔ محاسبهٔ هزینهٔ سال اول طراحی وب‌سایت</Link>
            <Link href="/services/web-development/personal-website">جزئیات پلن طراحی سایت شخصی</Link>
          </div>
        </div>
      </section>
    )}
  </div>;
}
