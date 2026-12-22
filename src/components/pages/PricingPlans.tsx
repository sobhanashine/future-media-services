import Link from "next/link";
import { PlanRail } from "./PlanRail";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { copy, type Locale, type PricingCopy } from "@/content/site";
import { yaldaOfferCopy, type DisplayPricingPlan } from "@/content/yalda-offer";
import { directContactHref, contactLabel } from "@/lib/contact";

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
  const cards = plans.map((plan) => (
    <article className="pricing-plan" data-featured={plan.featured || undefined} key={plan.name} data-reveal="plan">
      <header>
        {plan.featured && <small className="plan-recommendation">{text.featured}</small>}
        <h3>{plan.name}</h3>
        <p>{plan.audience}</p>
      </header>
      <div className="pricing-plan__price" data-yalda-price={plan.regularPrice ? true : undefined}>
        {plan.regularPrice && (
          <div className="pricing-plan__regular-price">
            <span>{yaldaOfferCopy[locale].regularPrice}</span>
            <del><bdi className="price-number">{plan.regularPrice}</bdi> {plan.unit}</del>
          </div>
        )}
        <small>{plan.regularPrice ? yaldaOfferCopy[locale].monthlyPrice : text.from}</small>
        <strong className="price-number">{plan.price}</strong>
        <span>{plan.unit}</span>
      </div>
      <p className="pricing-plan__description">{plan.description}</p>
      {plan.paymentNote && <Link href={directContactHref(locale)} className="pricing-plan__payment-note">{plan.paymentNote}</Link>}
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
      <Link href={directContactHref(locale)} className="button pricing-plan__cta">
        {contactLabel[locale]}
        <ArrowIcon />
      </Link>
    </article>
  ));

  return carousel ? (
    <PlanRail names={plans.map(plan => plan.name)} hint={carousel.hint} labelledBy={labelledBy}>
      {cards}
    </PlanRail>
  ) : (
    <div className="pricing-plans" role="group" aria-labelledby={labelledBy}>{cards}</div>
  );
}
