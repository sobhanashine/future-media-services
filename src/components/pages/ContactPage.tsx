import { IllustratedBanner } from "@/components/landing/ServiceOverview";
import Link from "next/link";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { copy, localePath, type Locale } from "@/content/site";
import { contactLabel, phoneHref } from "@/lib/contact";
import { Icon } from "@/components/landing/StudioVisuals";
import s from "./StudioEditorial.module.css";
import { ContactForm } from "./ContactForm";

export function ContactPage({ locale }: { locale: Locale }) {
  const { contact, nav, sections } = copy[locale];
  return (
    <div className={s.page}>
      <IllustratedBanner locale={locale} subject="message" title={contact.title} category={contact.eyebrow} />
      <div className={`container-shell ${s.contactHero}`}>
        <div className={s.lead} data-reveal>
          <p className={s.dek}>{contact.intro}</p>
          <div className={s.callNotes}>
            <p className={s.label}>{contact.briefLabel}</p>
            <h2>{contact.directTitle}</h2>
            <p>{contact.directBody}</p>
            <p>{contact.estimateNote}</p>
          </div>
        </div>
        {locale === "fa" ? (
          <section id="phone" className={s.callPanel} aria-labelledby="phone-title" data-reveal>
            <h2 id="phone-title">{contactLabel.fa}</h2>
            <a className={`button button--light ${s.directCall}`} href={phoneHref}>
              <Icon name="handset" />تماس با فیوچر مدیا
            </a>
          </section>
        ) : (
          <section id="message" className={s.callbackPanel} aria-labelledby="message-title" data-reveal>
            <span id="callback" aria-hidden="true" />
            <h2 id="message-title">{contactLabel[locale]}</h2>
            <ContactForm locale={locale} showRedirectStatus />
          </section>
        )}
      </div>
      <section className={`container-shell ${s.related}`} aria-labelledby="contact-related-title">
        <div><p className={s.label}>{nav.services}</p><h2 id="contact-related-title">{sections.servicesTitle}</h2><p>{sections.servicesPageIntro}</p></div>
        <nav aria-label={nav.services}>{[[nav.services, "/services"], [nav.work, "/work"], [nav.faq, "/faq"]].map(([label,path]) => (
          <Link key={path} href={localePath(locale, path)}>{label}<ArrowIcon /></Link>
        ))}</nav>
      </section>
    </div>
  );
}
