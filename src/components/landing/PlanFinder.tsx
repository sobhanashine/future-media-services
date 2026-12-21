import Link from "next/link";
import { instagramRateCopy } from "@/content/instagram-rates";
import { landingCopy } from "@/content/landing";
import { supportOfferCopy } from "@/content/smart-support";
import { copy, formatNumber, localePath, type Locale, type PricingCopy } from "@/content/site";
import { getServicePricingPlans, yaldaOffer, yaldaOfferCopy, type DisplayPricingPlan } from "@/content/yalda-offer";
import { contactLabel, directContactHref } from "@/lib/contact";
import { Icon, serviceIcons } from "./StudioVisuals";
import s from "./PlanFinder.module.css";

const words = {
  fa: { free: "درخواست شروع رایگان", trial: "درخواست آزمایش ۳ روزه", detail: "جزئیات پلن", delivery: "زمان تحویل", monthly: "در ماه" },
  en: { free: "Request free access", trial: "Request a 3-day trial", detail: "Plan details", delivery: "Delivery", monthly: "per month" },
  it: { free: "Richiedi accesso gratuito", trial: "Prova gratis per 3 giorni", detail: "Dettagli del piano", delivery: "Consegna", monthly: "al mese" },
};

type PlanCardsProps = {
  locale: Locale;
  slug: string;
  plans: DisplayPricingPlan[];
  rates: PricingCopy;
  heading?: "h2" | "h3";
};

export function PlanCards({ locale, slug, plans, rates, heading: Heading = "h2" }: PlanCardsProps) {
  const support = slug === "smart-support";
  const t = words[locale];
  const phone = locale === "fa";
  const actionHref = directContactHref(locale);
  const offer = yaldaOfferCopy[locale];
  const supportOffer = supportOfferCopy[locale];

  return (
    <div className={s.planGrid} data-kind={slug}>
      {plans.map((plan, index) => {
        const free = plan.monthlyToman === 0;
        const project = plan.monthlyToman === undefined && !plan.priceOnRequest;
        const titleId = `plan-${slug}-${index}`;
        const action = plan.priceOnRequest ? supportOffer.quoteAction : support ? (free ? t.free : t.trial) : contactLabel[locale];
        return (
          <article key={plan.name} className={s.plan} data-featured={plan.featured || undefined} aria-labelledby={titleId} data-reveal="plan">
            <div className={s.name}>
              <Heading id={titleId}>{plan.name}</Heading>
              {plan.featured && <span>{rates.featured}</span>}
            </div>
            <div className={s.price}>
              {plan.regularPrice && <del aria-label={`${offer.regularPrice} ${plan.regularPrice} ${plan.unit}`}><bdi>{plan.regularPrice}</bdi> {plan.unit}</del>}
              {project && <span>{rates.from}</span>}
              <strong data-price-on-request={plan.priceOnRequest || undefined}><bdi>{plan.price}</bdi></strong>
              {!free && !plan.priceOnRequest && <span>{plan.unit}{!project && ` ${t.monthly}`}</span>}
              {plan.threeMonthToman !== undefined && (
                <div className={s.termOffer} data-three-month-offer>
                  <span>{supportOffer.threeMonth}</span>
                  <p><bdi>{formatNumber(plan.threeMonthToman, locale, { useGrouping: true })}</bdi> {plan.unit}</p>
                </div>
              )}
            </div>
            <div className={s.audience}>
              <p>{plan.audience}</p>
              {project && <p className={s.delivery}>{t.delivery} <bdi>{plan.timeline}</bdi></p>}
            </div>
            <ul className={s.features}>
              {plan.features.map(feature => <li key={feature}><Icon name="check" /><span>{feature}</span></li>)}
            </ul>
            <details className={s.details}>
              <summary>{t.detail}</summary>
              <p>{plan.description}</p>
              {plan.paymentNote && <p>{plan.paymentNote}</p>}
            </details>
            <a className={s.action} href={actionHref}>
              <Icon name={phone ? "handset" : "mail"} />{action}
              <span className="sr-only"> {plan.name}</span>
            </a>
          </article>
        );
      })}
    </div>
  );
}

export function PlanFinder({ locale, offerActive }: { locale: Locale; offerActive: boolean }) {
  const { services, pricing } = copy[locale];
  const t = landingCopy[locale].finder;
  const offer = yaldaOfferCopy[locale];

  return (
    <div className={s.finder}>
      <fieldset className={s.serviceSwitch}>
        <legend className="sr-only">{t.service}</legend>
        {services.map((service, index) => (
          <label key={service.slug}>
            <input type="radio" name="finder-service" value={service.slug} defaultChecked={index === 0} aria-controls={`finder-${service.slug}`} />
            <Icon name={serviceIcons[index]} />
            {t.labels[index]}
          </label>
        ))}
      </fieldset>
      {services.map(service => {
        const rates = service.pricing ?? pricing;
        const plans = getServicePricingPlans(service, locale, offerActive);
        if (!plans?.length) return null;
        const instagram = service.slug === "instagram-management";
        return (
          <section aria-label={service.title} key={service.slug} id={`finder-${service.slug}`} className={s.servicePanel} data-service={service.slug}>
            {plans.some(plan => plan.regularPrice) && (
              <p className={s.yaldaNotice}>
                <strong>{offer.title} · {formatNumber(yaldaOffer.discountToman, locale, { useGrouping: true })} {offer.discountUnit}</strong>
                <time dateTime={yaldaOffer.validThrough}>{offer.deadline}</time>
              </p>
            )}
            <PlanCards locale={locale} slug={service.slug} rates={rates} plans={plans} />
            {service.sharedPlanFeatures?.length && <details className={s.shared}>
              <summary>{service.sharedPlanTitle}</summary>
              <ul className={s.features}>{service.sharedPlanFeatures.map(feature => <li key={feature}><Icon name="check" />{feature}</li>)}</ul>
            </details>}
            <p className={s.disclaimer}>{rates.disclaimer}</p>
            <div className={s.links}>
              <Link href={localePath(locale, `/services/${service.slug}#service-pricing-title`)}>
                {instagram && locale === "fa" ? "تعرفه و پلن‌های ماهانهٔ ادمینی اینستاگرام" : service.title}
                <Icon name="share" />
              </Link>
              {instagram && <Link href={localePath(locale, "/services/instagram-management#instagram-estimator")}>
                {instagramRateCopy[locale].more}<Icon name="share" />
              </Link>}
            </div>
          </section>
        );
      })}
    </div>
  );
}
