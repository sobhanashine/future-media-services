import Link from "next/link";
import { landingCopy } from "@/content/landing";
import { copy, formatNumber, localePath, type Locale } from "@/content/site";
import { supportOfferCopy } from "@/content/smart-support";
import { getServicePricingPlans, yaldaOffer, yaldaOfferCopy } from "@/content/yalda-offer";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { Icon } from "./StudioVisuals";
import s from "./PricingPreview.module.css";

const previewCopy = {
  fa: {
    web: "طراحی وب‌سایت", instagram: "ادمینی اینستاگرام", projectPrice: "قیمت شروع پروژه",
    description: "هزینهٔ طراحی سایت و تعرفه‌های ماهانهٔ اینستاگرام و پشتیبانی هوشمند را مقایسه کنید.",
    details: "مشاهدهٔ جزئیات پلن‌ها", monthly: "در ماه",
  },
  en: {
    web: "Website design", instagram: "Instagram management", projectPrice: "Starting project prices",
    description: "Compare website project prices and monthly Instagram and support fees in Iranian toman.",
    details: "View plan details", monthly: "per month",
  },
  it: {
    web: "Progettazione siti web", instagram: "Gestione Instagram", projectPrice: "Prezzi di partenza",
    description: "Confronta i costi per il sito e i canoni per Instagram e assistenza AI in toman iraniani.",
    details: "Scopri i piani", monthly: "al mese",
  },
};

export function PricingPreview({ locale, offerActive }: { locale: Locale; offerActive: boolean }) {
  const content = copy[locale];
  const t = landingCopy[locale];
  const labels = previewCopy[locale];
  const offer = yaldaOfferCopy[locale];

  return (
    <section id="pricing" className={`container-shell ${s.section}`} aria-labelledby="pricing-title">
      <header className={s.heading} data-reveal>
        <div>
          <p className="eyebrow">{t.pricing[0]}</p>
          <h2 id="pricing-title">{t.pricing[1]} {t.pricing[2]}</h2>
          <p className={s.description}>{labels.description}</p>
        </div>
        <Link className={`button button--outline ${s.compare}`} href={localePath(locale, "/pricing")}>
          {t.comparePlans}<ArrowIcon direction="right" />
        </Link>
      </header>

      <div className={s.cards}>
        {content.services.map(service => {
          const plans = getServicePricingPlans(service, locale, offerActive);
          if (!plans?.length) return null;
          if (service.slug === "smart-support") {
            return (
              <Link key={service.slug} data-service={service.slug} className={s.support} data-reveal="card"
                aria-labelledby="support-preview-title support-preview-action"
                href={localePath(locale, "/services/smart-support#service-pricing-title")}>
                <div className={s.cardHeading}>
                  <span className={s.serviceIcon}><Icon name="support" /></span>
                  <div>
                    <h3 id="support-preview-title">{t.finder.labels[2]}</h3>
                    <p>{service.pricing?.from}</p>
                  </div>
                </div>
                <ul>
                  {plans.map(plan => <li key={plan.name}>
                    <h4>{plan.name}</h4>
                    <p className={s.supportMonthly}>
                      <strong><bdi className={plan.priceOnRequest ? undefined : "price-number"}>{plan.price}</bdi></strong>
                      {plan.unit && <span>{plan.unit} {labels.monthly}</span>}
                    </p>
                    {plan.threeMonthToman !== undefined && (
                      <p className={s.supportTerm} data-three-month-offer>
                        <span>{supportOfferCopy[locale].threeMonth}</span>
                        <span className={s.supportTotal}><bdi className="price-number">{formatNumber(plan.threeMonthToman, locale, { useGrouping: true })}</bdi> {plan.unit}</span>
                      </p>
                    )}
                  </li>)}
                </ul>
                <span className={s.cardAction}>
                  <span id="support-preview-action">{labels.details}</span>
                  <ArrowIcon direction="right" />
                </span>
              </Link>
            );
          }
          const instagram = service.slug === "instagram-management";
          const discounted = plans.some(plan => plan.regularPrice);
          const billing = instagram ? (discounted ? offer.monthlyPrice : service.pricing?.from) : labels.projectPrice;
          const titleId = `preview-${service.slug}-title`;
          const actionId = `preview-${service.slug}-action`;

          return (
            <Link
              key={service.slug}
              className={s.card} data-reveal="card"
              data-service={service.slug}
              data-yalda-price={discounted || undefined}
              href={localePath(locale, `/services/${service.slug}#service-pricing-title`)}
              aria-labelledby={`${titleId} ${actionId}`}
            >
              <div className={s.cardHeading}>
                <span className={s.serviceIcon}><Icon name={instagram ? "layers" : "web"} /></span>
                <div>
                  <h3 id={titleId}>{instagram ? labels.instagram : labels.web}</h3>
                  <p>{billing}</p>
                  {discounted && <time className={s.deadline} dateTime={yaldaOffer.validThrough}>{offer.deadline}</time>}
                </div>
              </div>
              <ul className={s.plans}>
                {plans.map(plan => (
                  <li key={plan.name} className={s.plan}>
                    <div className={s.planInfo}>
                      <h4>{plan.name}</h4>
                      {instagram ? plan.features.slice(0, 2).map(feature => (
                        <p key={feature}>{feature}</p>
                      )) : (
                        <>
                          <p>{plan.features[0]}</p>
                          <p>{plan.timeline}</p>
                        </>
                      )}
                    </div>
                    <div className={s.amount}>
                      {plan.regularPrice && (
                        <del aria-label={`${offer.regularPrice} ${plan.regularPrice} ${plan.unit}`}><bdi className="price-number">{plan.regularPrice}</bdi></del>
                      )}
                      <strong><bdi className="price-number">{plan.price}</bdi></strong>
                      <span>{plan.unit}</span>
                    </div>
                  </li>
                ))}
              </ul>
              <span className={s.cardAction}>
                <span id={actionId}>{labels.details}</span>
                <ArrowIcon direction="right" />
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
