import { interfaceCopy } from "@/content/interface";
import Link from "next/link";
import { JsonLd } from "@/components/layout/JsonLd";
import { ServiceScene } from "@/components/landing/StudioScenes";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { instagramRateCopy, instagramRates } from "@/content/instagram-rates";
import { specialtyPath, type Specialty } from "@/content/service-specialties";
import { copy, findService, formatNumber, localePath, type Locale } from "@/content/site";
import { directContactHref, contactLabel } from "@/lib/contact";
import { siteUrl } from "@/lib/metadata";
import s from "./ServicePortfolio.module.css";

export function ServiceSpecialtyPage({ locale, specialty }: { locale: Locale; specialty: Specialty }) {
  const t = specialty[locale];
  const parent = findService(locale, specialty.parent)!;
  const parentPath = localePath(locale, "/services/" + parent.slug);
  const plan = specialty.websitePlan === undefined ? undefined : parent.plans?.[specialty.websitePlan];
  const ig = instagramRateCopy[locale];
  const money = (value: number) => formatNumber(value, locale, { useGrouping: true }) + " " + ig.currency;
  const range = ([low, high]: readonly number[]) => `${formatNumber(low, locale, { useGrouping: true })} ${ig.through} ${money(high)}`;
  const prices = plan
    ? [[interfaceCopy[locale].fromDesign, plan.price + " " + plan.unit], [interfaceCopy[locale].delivery, plan.timeline]]
    : specialty.slug === "reels-production"
      ? [[interfaceCopy[locale].fromReel, money(instagramRates.reelFrom)], [interfaceCopy[locale].duration, interfaceCopy[locale].length]]
      : [[ig.photo, range(instagramRates.photoStory)], [ig.motion, range(instagramRates.motionStory)], [interfaceCopy[locale].fromPost, money(instagramRates.reelFrom)]];
  const url = new URL(localePath(locale, specialtyPath(specialty)), siteUrl).toString();
  return (
    <article className={`service-detail container-shell ${s.service}`}>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: t.title, description: t.summary, url, provider: { "@id": siteUrl + "/#organization" } }} />
      <nav aria-label={interfaceCopy[locale].breadcrumb} className={s.breadcrumb}>
        <Link href={localePath(locale, "/services")}>{copy[locale].nav.services}</Link><span aria-hidden="true">/</span><Link href={parentPath}>{parent.title}</Link>
      </nav>
      <header className="service-detail__hero">
        <div className="service-detail__hero-copy">
          <p className="eyebrow" data-enter="label">{parent.label}</p>
          <h1 data-enter="title">{t.title}</h1>
          <p className={s.heroSummary} data-enter="body">{t.summary}</p>
          <Link className="button" href={directContactHref(locale)} data-enter="actions">{contactLabel[locale]}<ArrowIcon /></Link>
        </div>
        <div className={s.specialtyArt} aria-hidden="true" data-enter="visual"><ServiceScene slug={specialty.slug} /></div>
      </header>
      <dl className={s.rateStrip}>{prices.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      <div className="service-detail__body">
        <section><h2>{interfaceCopy[locale].receive}</h2>
          <ul>{(plan?.features ?? t.deliverables)?.map(item => <li key={item}><span aria-hidden="true">✓</span>{item}</li>)}</ul>
        </section>
        <section><h2>{interfaceCopy[locale].before}</h2>
          <p>{t.preparation}</p>
          {t.orderComparison && <p>{t.orderComparison}</p>}
          {plan?.paymentNote && <p>{plan.paymentNote}</p>}
          <div className={s.relatedLinks}>
            <Link href={parentPath + "#service-pricing-title"}>{interfaceCopy[locale].fullRates}<ArrowIcon /></Link>
            {t.preparationLinks?.map(({ href, label }) => (
              <Link key={href} href={localePath(locale, href)}>{label}<ArrowIcon /></Link>
            ))}
            {specialty.project && <Link href={localePath(locale, "/work/" + specialty.project.slug)}>{interfaceCopy[locale].viewProject} · {specialty.project.name}<ArrowIcon /></Link>}
          </div>
        </section>
      </div>
    </article>
  );
}
