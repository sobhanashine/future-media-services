import { interfaceCopy } from "@/content/interface";
import { supportOfferCopy } from "@/content/smart-support";
import Image from "next/image";
import { ServiceScene } from "@/components/landing/StudioScenes";
import { ConsultationCard } from "./ConsultationCard";
import Link from "next/link";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { JsonLd } from "@/components/layout/JsonLd";
import { PlanCards } from "@/components/landing/PlanFinder";
import { PricingPlans } from "@/components/pages/PricingPlans";
import { InstagramPortfolio, instagramPortfolioAnchor } from "@/components/pages/InstagramPortfolio";
import { YaldaOffer } from "@/components/pages/YaldaOffer";
import { guideEditions } from "@/content/guide-editions";
import { hasGuideEdition } from "@/content/guide-slugs";
import { landingCopy } from "@/content/landing";
import { instagramPortfolioCopy } from "@/content/instagram-portfolio";
import { findPersianBlogPost, relatedBlogPosts } from "@/content/blog";
import { copy, formatIndex, formatNumber, localePath, type Locale, type Service } from "@/content/site";
import { getServicePricingPlans, yaldaOffer, yaldaOfferCopy } from "@/content/yalda-offer";
import { isYaldaOfferActiveForRequest } from "@/lib/yalda-offer";
import { ServiceSpecialtyLinks } from "./ServiceSpecialtyLinks";
import { siteUrl } from "@/lib/metadata";
import s from "./ServicePortfolio.module.css";

export async function ServiceDetailPage({ locale, service }: { locale: Locale; service: Service }) {
  const content = copy[locale];
  const pricingCopy = service.pricing ?? content.pricing;
  const serviceUrl = new URL(localePath(locale, `/services/${service.slug}`), siteUrl).toString();
  const smart = service.slug === "smart-support";
  const isInstagramService = service.slug === "instagram-management";
  const isPersianInstagramService = locale === "fa" && isInstagramService;
  const offerActive = isInstagramService && await isYaldaOfferActiveForRequest();
  const plans = getServicePricingPlans(service, locale, offerActive);
  const serviceOffers = plans?.flatMap(({ name, monthlyToman, threeMonthToman, regularPrice }) => {
    if (monthlyToman === undefined) return [];
    const terms = [{ name, amount: monthlyToman, months: 1 }];
    if (threeMonthToman !== undefined) {
      terms.push({ name: `${name} · ${supportOfferCopy[locale].threeMonth}`, amount: threeMonthToman, months: 3 });
    }
    return terms.map(term => ({
      "@type": "Offer",
      name: term.name,
      url: serviceUrl + "#service-pricing-title",
      priceValidUntil: term.months === 1 && regularPrice ? yaldaOffer.validThrough : undefined,
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        priceCurrency: "IRR",
        price: term.amount * 10,
        referenceQuantity: { "@type": "QuantitativeValue", value: term.months, unitCode: "MON" },
      },
    }));
  });
  const responseScopeGuide = isPersianInstagramService
    ? findPersianBlogPost("instagram-dm-response-scope-guide")
    : undefined;
  const relatedGuides = relatedBlogPosts(`/services/${service.slug}`).flatMap(post => {
    if (locale === "fa") return [{ slug: post.slug, title: post.title }];
    return hasGuideEdition(post.slug) ? [{ slug: post.slug, title: guideEditions[post.slug][locale].title }] : [];
  });

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.title,
          description: service.summary,
          url: serviceUrl,
          provider: { "@type": "Organization", name: "Future Media Services" },
          offers: serviceOffers?.length ? serviceOffers : undefined,
        }}
      />
      <article className={`service-detail container-shell ${s.service}`}>
        <Link href={localePath(locale, "/services")} className="back-link">
          <ArrowIcon direction="left" />
          {content.common.allServices}
        </Link>
        <header className="service-detail__hero">
          <div className="service-detail__hero-copy">
            <p className="eyebrow" data-enter="label">{service.label}</p>
            <h1 data-enter="title">{service.title}</h1>
            <p className={s.heroSummary} data-enter="body">{service.summary}</p>
            {offerActive ? <YaldaOffer locale={locale} href="#service-pricing-title" /> : plans && (
              <a href="#service-pricing-title" className="button">
                {landingCopy[locale].comparePlans}<ArrowIcon direction="down" />
              </a>
            )}
            {service.slug === "web-development" && (
              <Link className="button button--outline" href={localePath(locale, "/work")}>{content.nav.work}<ArrowIcon /></Link>
            )}
            {isInstagramService && (
              <a href={`#${instagramPortfolioAnchor}`} className="button button--outline">
                {instagramPortfolioCopy[locale].viewPortfolio}<ArrowIcon direction="down" />
              </a>
            )}
          </div>
          <div className={s.specialtyArt} data-enter="visual"><ServiceScene slug={service.slug} /></div>
        </header>
        {smart && plans && (
          <section className={s.supportPlans} aria-labelledby="service-pricing-title">
            <header className="pricing-section__intro" data-reveal>
              <h2 id="service-pricing-title">{pricingCopy.title}</h2>
              <p>{pricingCopy.body}</p>
              {locale === "fa" && (
                <p>برای انتخاب پلن، تعداد پیام‌های ماه گذشته و تعداد اعضای تیم پاسخ‌گویی را مشخص کنید. اگر برای انتشار پست و استوری هم تیم می‌خواهید، <Link className="text-link" href="/services/instagram-management#service-pricing-title">پلن‌های ادمینی اینستاگرام</Link> را جداگانه ببینید.</p>
              )}
            </header>
            <PlanCards locale={locale} slug={service.slug} plans={plans} rates={pricingCopy} heading="h3" />
            {pricingCopy.disclaimer && <p className="pricing-disclaimer">{pricingCopy.disclaimer}</p>}
          </section>
        )}
        {!smart && !isInstagramService && <section className={s.scopeNav} aria-label={interfaceCopy[locale].category}>
          <h2>{interfaceCopy[locale].choose}</h2>
          {locale === "fa" && service.slug === "web-development" && (
            <p>
              پروژه‌های شرکتی و فروشگاهی انجام‌شده را در{" "}
              <Link className="text-link" href="/work">نمونه‌کارهای طراحی وب‌سایت</Link>{" "}
              ببینید.
            </p>
          )}
          <ServiceSpecialtyLinks service={service} locale={locale} />
        </section>}
        {!isInstagramService && (
          <div className="service-detail__body">
            <section>
              <p className="eyebrow">{content.serviceDetail.problem}</p>
              <h2>{service.problem}</h2>
              {service.heroImage && <div className={s.serviceArt}>
                <figure className="service-detail__hero-media">
                  <Image
                    src={service.heroImage.src}
                    alt={service.heroImage.alt}
                    fill
                    sizes="(max-width: 809px) 90vw, (min-width: 1440px) 640px, 46vw"
                    loading="lazy"
                  />
                </figure>
              </div>}
            </section>
            <section>
              <p className="eyebrow">{content.serviceDetail.deliverables}</p>
              <ul>
                {service.deliverables.map((item) => (
                  <li key={item}><span aria-hidden="true">✓</span>{item}</li>
                ))}
              </ul>
            </section>
          </div>
        )}
        {isInstagramService && <InstagramPortfolio locale={locale} />}
        <section className="service-detail__content">
          <div>
            <p className="eyebrow">{content.serviceDetail.approach}</p>
            <h2>{service.overview}</h2>
          </div>
          <ol>
            {service.workflow.map((step, index) => (
              <li key={step.title}>
                <span>{formatIndex(index + 1, locale)}</span>
                <div><h3>{step.title}</h3><p>{step.body}</p></div>
              </li>
            ))}
          </ol>
        </section>
        <section className="service-detail__fit">
          <p className="eyebrow">{content.serviceDetail.idealFor}</p>
          <ul>{service.idealFor.map((item) => <li key={item}>{item}</li>)}</ul>
        </section>
        {plans && !smart && (
          <section className="service-detail__pricing" aria-labelledby="service-pricing-title">
            <header className="pricing-section__intro" data-reveal>
              <p className="eyebrow">{pricingCopy.eyebrow}</p>
              <h2 id="service-pricing-title">{pricingCopy.title}</h2>
              <p>
                {pricingCopy.body}
                {isPersianInstagramService && (
                  <>
                    {" "}برای مقایسهٔ تعداد پست تصویری، ریلز و قاب استوری،{" "}
                    <Link className="text-link" href="/blog/instagram-management-first-month-content-volume">
                      راهنمای انتخاب حجم محتوای ماه اول
                    </Link>{" "}
                    را بخوانید.
                  </>
                )}
              </p>
            </header>
            {offerActive && (
              <p className={s.yaldaNotice}>
                <strong>{yaldaOfferCopy[locale].title} · {formatNumber(yaldaOffer.discountToman, locale, { useGrouping: true })} {yaldaOfferCopy[locale].discountUnit}</strong>
                <time dateTime={yaldaOffer.validThrough}>{yaldaOfferCopy[locale].deadline}</time>
              </p>
            )}
            <PricingPlans locale={locale} plans={plans} labelledBy="service-pricing-title" labels={pricingCopy} />
            {service.sharedPlanFeatures && service.sharedPlanTitle && (
              <div className="shared-plan-features">
                <h3>{service.sharedPlanTitle}</h3>
                <ul>
                  {service.sharedPlanFeatures.map((feature) => (
                    <li key={feature}>
                      <span aria-hidden="true">+</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {(pricingCopy.disclaimer || responseScopeGuide) && (
              <p className="pricing-disclaimer">
                {pricingCopy.disclaimer}
                {responseScopeGuide && (
                  <>
                    {" "}برای مشخص کردن ساعت پوشش و مسیر ارجاع پیام‌ها،{" "}
                    <Link className="text-link" href={`/blog/${responseScopeGuide.slug}`}>
                      راهنمای تعیین دامنهٔ پاسخ‌گویی دایرکت و کامنت
                    </Link>{" "}
                    را بخوانید.
                    {" "}اگر سؤال‌های تکراری دربارهٔ قیمت یا ارسال دارید، <Link className="text-link" href="/services/smart-support">پاسخ‌گویی هوشمند به دایرکت و کامنت</Link> خدمت جداگانه‌ای است.
                  </>
                )}
              </p>
            )}
            {locale === "fa" && service.slug === "web-development" && (
              <p className="pricing-disclaimer">
                برای استعلام قیمت طراحی سایت، نوع سایت، صفحات ضروری و یک نمونهٔ مشابه را مشخص کنید. اگر قرار است فروش آنلاین را بعداً اضافه کنید، هزینهٔ شروع را جداگانه بپرسید.{" "}
                <Link className="text-link" href="/pricing#website-budget">طراحی وب‌سایت با بودجهٔ محدود</Link>
              </p>
            )}
          </section>
        )}
        {relatedGuides.length > 0 && (
          <section className="service-detail__fit blog-post__related" aria-labelledby="service-related-guides-title">
            <p className="eyebrow">{content.nav.blog}</p>
            <h2 id="service-related-guides-title">{{ fa: "راهنماهای مرتبط", en: "Related guides", it: "Guide correlate" }[locale]}</h2>
            <nav aria-labelledby="service-related-guides-title">
              {relatedGuides.map((post) => (
                <Link key={post.slug} href={localePath(locale, `/blog/${post.slug}`)}>
                  {post.title} <ArrowIcon />
                </Link>
              ))}
            </nav>
          </section>
        )}
        <ConsultationCard locale={locale} content={service.consultation} headingId="service-cta-title" className="service-detail__cta" />
      </article>
    </>
  );
}
