import Link from "next/link";
import { interfaceCopy } from "@/content/interface";
import { landingCopy } from "@/content/landing";
import { copy, formatIndex, localePath, type Locale } from "@/content/site";
import { getServicePricingPlans } from "@/content/yalda-offer";
import { Icon, serviceIcons } from "./StudioVisuals";
import { WorkflowDrawing } from "./StudioDrawings";
import { BannerDrawing, type DrawingSubject } from "./StudioScenes";
import s from "./ServiceOverview.module.css";

const words = {
  fa: {
    title: "خدمات ما", more: "جزئیات و تعرفه‌ها", free: "شروع رایگان",
    method: "روش کار ما", process: ["مراحل همکاری", "با فیوچر مدیا"],
  },
  en: {
    title: "Our Services", more: "Details and pricing", free: "Start free",
    method: "Our process", process: ["How we work", "with you"],
  },
  it: {
    title: "I nostri servizi", more: "Dettagli e tariffe", free: "Inizia gratis",
    method: "Come funziona", process: ["Come lavoriamo", "insieme"],
  },
};

type BannerProps = { locale: Locale; title?: string; category?: string; subject?: DrawingSubject; id?: string };

export function IllustratedBanner({ locale, title, category, subject = "puzzle", id = "page-title" }: BannerProps) {
  const { nav } = copy[locale];
  const heading = title ?? words[locale].title;
  return (
    <section className={s.banner} aria-labelledby={id} data-subject={subject}>
      <div className={`container-shell ${s.bannerInner}`}>
        <div className={s.intro}>
          <div className={s.path} data-enter="label">
            <Link href={localePath(locale)}>{interfaceCopy[locale].home}</Link>
            <svg width="7" height="10" viewBox="0 0 7 10" fill="none" stroke="currentColor" aria-hidden="true"><path d="m1 1 4 4-4 4" /></svg>
            <span>{category ?? nav.services}</span>
          </div>
          <h1 id={id} data-enter="title">{heading}</h1>
        </div>
        <div className={s.illustration} data-enter="visual"><BannerDrawing subject={subject} /></div>
      </div>
    </section>
  );
}

export function ServiceOverview({ locale, offerActive }: { locale: Locale; offerActive: boolean }) {
  const t = words[locale];
  const content = copy[locale];
  const landing = landingCopy[locale];
  return (
    <section id="services" aria-label={content.nav.services} className={`container-shell service-list ${s.grid}`}>
      {content.services.map((service, index) => {
        const first = getServicePricingPlans(service, locale, offerActive)?.[0];
        const prefix = first?.monthlyToman ? interfaceCopy[locale].monthlyFrom : content.pricing.from;
        const titleId = `service-card-${service.slug}`;
        return (
          <article className={s.card} key={service.slug} data-reveal="card">
            <Link href={localePath(locale, "/services/" + service.slug)} aria-labelledby={titleId}>
              <span className={s.disc}><Icon name={serviceIcons[index]} /></span>
              <h2 id={titleId}>{service.title}</h2>
              <p>{landing.serviceCards[index]}</p>
              <div className={s.action}>
                {first && <span>{first.monthlyToman === 0 ? t.free : <>{prefix} <bdi><span className={first.priceOnRequest ? undefined : "price-number"}>{first.price}</span> {first.unit}</bdi></>}</span>}
                <span className={s.read}>{t.more}</span>
              </div>
            </Link>
          </article>
        );
      })}
    </section>
  );
}

export function Workflow({ locale }: { locale: Locale }) {
  const t = words[locale];
  return (
    <section className={`container-shell ${s.workflow}`} id="process" aria-labelledby="process-title">
      <header data-reveal>
        <p>{t.method}</p>
        <h2 id="process-title">{t.process[0]}<br />{t.process[1]}</h2>
      </header>
      <div className={s.drawing} data-reveal="visual"><WorkflowDrawing /></div>
      <ol>
        {copy[locale].process.map((step, index) => (
          <li key={step.title} data-reveal>
            <span aria-hidden="true">{formatIndex(index + 1, locale)}</span>
            <div><h3>{step.title}</h3><p>{step.body}</p></div>
          </li>
        ))}
      </ol>
    </section>
  );
}
