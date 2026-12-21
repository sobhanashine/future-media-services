import { ServiceOverview } from "@/components/landing/ServiceOverview";
import type { ReactNode } from "react";
import Link from "next/link";
import { JsonLd } from "@/components/layout/JsonLd";
import { StudioWork } from "@/components/landing/StudioWork";
import { PricingPreview } from "@/components/landing/PricingPreview";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { Icon } from "@/components/landing/StudioVisuals";
import { BrandReel } from "@/components/landing/BrandReel";
import { StudioTeam } from "@/components/landing/StudioScenes";
import { WorkEdition } from "@/components/landing/WorkEdition";
import { ContactForm } from "./ContactForm";
import { YaldaOffer } from "./YaldaOffer";
import { guideEditions } from "@/content/guide-editions";
import { findPersianBlogPost } from "@/content/blog";
import { landingCopy } from "@/content/landing";
import { copy, formatNumber, localePath, type Locale } from "@/content/site";
import { contactLabel, phoneHref } from "@/lib/contact";
import { isYaldaOfferActiveForRequest } from "@/lib/yalda-offer";
import s from "@/components/landing/Landing.module.css";

const journalGuides = [
  { slug: "corporate-website-handover-checklist", icon: "web" },
  { slug: "custom-ecommerce-website-or-ready-made-template", icon: "store" },
  { slug: "instagram-management-outsourcing-access-handover-checklist", icon: "layers" },
] as const;

function Intro({ words, id, body, children }: { words: readonly [string, string, string]; id?: string; body?: string; children?: ReactNode }) {
  return <header className={s.sectionIntro} data-reveal>
    <p className="eyebrow">{words[0]}</p>
    <h2 id={id}>{words[1]}{" "}<span>{words[2]}</span></h2>
    {body && <p className={s.description}>{body}</p>}
    {children}
  </header>;
}

export async function HomePage({ locale }: { locale: Locale }) {
  const t = landingCopy[locale];
  const content = copy[locale];
  const faq = content.faq.items.slice(0, 3);
  const offerActive = await isYaldaOfferActiveForRequest();
  return <div className={s.landing} id="top">
    <JsonLd data={{
      "@context": "https://schema.org", "@type": "FAQPage",
      mainEntity: faq.map(({ question, answer }) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })),
    }} />
    <section className={s.welcome} aria-labelledby="page-title">
      <div className={`container-shell ${s.welcomeInner}`}>
        <div className={s.pitch}>
          <p className="eyebrow" data-enter="label">{content.hero.eyebrow}</p>
          <h1 id="page-title" data-enter="title">{content.hero.title}{" "}<span>{content.hero.accent}</span></h1>
          <p className={s.intro} data-enter="body">{content.hero.body}</p>
          <div className={s.actions} data-enter="actions">
            <Link className="button" href={localePath(locale, "/services")}>{t.servicesLink}<ArrowIcon direction="right" /></Link>
            <a href={locale === "fa" ? phoneHref : "#contact"} className="button button--outline"><Icon name={locale === "fa" ? "handset" : "mail"} />{contactLabel[locale]}</a>
          </div>
        </div>
        <div className={s.team} data-enter="visual"><StudioTeam /></div>
      </div>
    </section>
    <div className={s.homeServices}><ServiceOverview locale={locale} offerActive={offerActive} /></div>
    <div className="container-shell" data-reveal><BrandReel locale={locale} /></div>

    <section id="work" className={`container-shell ${s.portfolio}`} aria-labelledby="work-title">
      <header className={s.portfolioHeading} data-reveal>
        <div>
          <h2 id="work-title">{t.workTitle}</h2>
          <p>{t.workBody}</p>
        </div>
        <Link className="button button--outline" href={localePath(locale,"/work")}>{t.allWork}<ArrowIcon /></Link>
      </header>
      <StudioWork locale={locale} />
      <h3 className={s.websiteWorkHeading} data-reveal>{t.websiteWorkTitle}</h3>
      <WorkEdition locale={locale} />
    </section>

    {offerActive && <div className="container-shell" data-reveal>
      <YaldaOffer locale={locale} href={localePath(locale, "/services/instagram-management#service-pricing-title")} />
    </div>}
    <PricingPreview locale={locale} offerActive={offerActive} />

    <section id="about" className={`container-shell ${s.about}`} aria-labelledby="about-statement">
      <div data-reveal>
        <p className="eyebrow">{t.aboutTag}</p>
        <h2 id="about-statement">{content.about.title}</h2>
        <Link className={s.more} href={localePath(locale, "/about")}>{t.aboutLink}<ArrowIcon /></Link>
      </div>
      <p data-reveal>{t.about}</p>
    </section>

    <section className={`container-shell ${s.journal}`} aria-labelledby="journal-title">
      <Intro words={t.journal} id="journal-title"><Link className={s.more} href={localePath(locale, "/blog")}>{t.journalLink}<ArrowIcon /></Link></Intro>
      <div className={s.threeGrid}>{journalGuides.map(({ slug, icon }) => {
        const post = findPersianBlogPost(slug);
        if (!post) return null;
        return <Link key={slug} href={localePath(locale, "/blog/" + slug)} className={s.story} data-reveal="card">
          <div className={s.cardTop}><Icon name={icon} />{locale === "fa" && <small>{formatNumber(post.readingTime, locale)} {t.readingTime}</small>}</div>
          <h3>{locale === "fa" ? post.title : guideEditions[slug][locale].title}</h3>
          <span>{t.read}<ArrowIcon /></span>
        </Link>;
      })}</div>
    </section>

    <section id="faq" className={`container-shell ${s.faq}`} aria-labelledby="faq-title">
      <Intro words={t.faq} id="faq-title" body={t.faqBody}><Link href={localePath(locale,"/faq")} className={s.more}>{t.faqAll}<ArrowIcon /></Link></Intro>
      <div className={s.faqList} data-reveal>{faq.map(item => <details key={item.question}><summary>{item.question}<i aria-hidden="true"/></summary><p>{item.answer}</p></details>)}</div>
    </section>
    <section id="contact" className={`container-shell ${s.contact}`} aria-labelledby="contact-title">
      <Intro words={t.contact} id="contact-title" body={t.contactBody} />
      <div className={s.homeCallback} data-reveal>
        {locale === "fa" ? (
          <a className={`button ${s.phone}`} href={phoneHref}><Icon name="handset" />تماس با فیوچر مدیا</a>
        ) : <ContactForm locale={locale} />}
        <div className={s.contactActions}>
          <Link href={localePath(locale, "/contact")} className={s.more}>
            {locale === "fa" ? t.brief[3] : content.nav.contact}<ArrowIcon />
          </Link>
        </div>
      </div>
    </section>
  </div>;
}
