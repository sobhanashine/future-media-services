import Link from "next/link";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { copy, type Locale, type PricingCopy } from "@/content/site";
import { yaldaOfferCopy, type DisplayPricingPlan } from "@/content/yalda-offer";
import { contactHref, contactLabel } from "@/lib/contact";

export function PricingPlans({
  locale,
  plans,
  labelledBy,
  labels,
}: {
  locale: Locale;
  plans: DisplayPricingPlan[];
  labelledBy?: string;
  labels?: PricingCopy;
}) {
  const text = labels ?? copy[locale].pricing;
  const carousel = text.mobileCarousel;
  const hintId = carousel && `${labelledBy ?? "pricing-plans"}-swipe-hint`;

  return (
    <>
      {carousel && (
        <p className="pricing-plans__hint" id={hintId}>
          <span aria-hidden="true">↔</span>
          {carousel.hint}
        </p>
      )}
      <div
        className={carousel ? "pricing-plans pricing-plans--carousel" : "pricing-plans"}
        aria-labelledby={labelledBy}
        aria-describedby={hintId}
      >
        {plans.map((plan) => (
          <article className="pricing-plan" data-featured={plan.featured || undefined} data-reveal key={plan.name}>
            <header>
              {plan.featured && <small className="plan-recommendation">{text.featured}</small>}
              <h3>{plan.name}</h3>
              <p>{plan.audience}</p>
            </header>
            <div className="pricing-plan__price" data-yalda-price={plan.regularPrice ? true : undefined}>
              {plan.regularPrice && (
                <div className="pricing-plan__regular-price">
                  <span>{yaldaOfferCopy[locale].regularPrice}</span>
                  <del>{plan.regularPrice} {plan.unit}</del>
                </div>
              )}
              <small>{plan.regularPrice ? yaldaOfferCopy[locale].monthlyPrice : text.from}</small>
              <strong>{plan.price}</strong>
              <span>{plan.unit}</span>
            </div>
            <p className="pricing-plan__description">{plan.description}</p>
            {plan.paymentNote && <Link href={contactHref(locale)} className="pricing-plan__payment-note">{plan.paymentNote}</Link>}
            <div className="pricing-plan__scope">
              <div>
                <span>{text.includes}</span>
                <b>{plan.timeline}</b>
              </div>
              <ul>
                {plan.features.map((feature) => (
                  <li key={feature}>
                    <span aria-hidden="true">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
            <Link href={contactHref(locale)} className="button pricing-plan__cta">
              {contactLabel[locale]}
              <ArrowIcon />
            </Link>
          </article>
        ))}
      </div>
    </>
  );
}
