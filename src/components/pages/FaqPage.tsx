import { IllustratedBanner } from "@/components/landing/ServiceOverview";
import Link from "next/link";
import { JsonLd } from "@/components/layout/JsonLd";
import { FaqSection } from "@/components/pages/FaqSection";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { copy, type Locale } from "@/content/site";
import { directContactHref, contactLabel } from "@/lib/contact";
import s from "./StudioEditorial.module.css";

export function FaqPage({ locale }: { locale: Locale }) {
  const { faq } = copy[locale];
  const contact = directContactHref(locale);
  return (
    <div className={s.page}>
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "FAQPage",
        mainEntity: faq.items.map(item => ({
          "@type": "Question", name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      }}/>
      <IllustratedBanner locale={locale} subject="faq" title={faq.allLabel} category={faq.eyebrow} />
      <div className={`container-shell ${s.faqLayout}`}>
        <header className={s.lead} data-reveal>
          <p className={s.dek}>{faq.intro}</p>
          <Link className="button" href={contact}>{contactLabel[locale]}<ArrowIcon /></Link>
        </header>
        <FaqSection locale={locale}/>
      </div>
      <section className={`container-shell ${s.faqCall}`} data-reveal>
        <div><p className={s.label}>{faq.contactPrompt}</p><h2>{faq.contactTitle}</h2></div>
        <Link className="button" href={contact}>{contactLabel[locale]}<ArrowIcon /></Link>
      </section>
    </div>
  );
}
