import { IllustratedBanner, Workflow } from "@/components/landing/ServiceOverview";
import { Icon } from "@/components/landing/StudioVisuals";
import { interfaceCopy } from "@/content/interface";
import Image from "next/image";
import Link from "next/link";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { copy, localePath, type Locale } from "@/content/site";
import { directContactHref, contactLabel } from "@/lib/contact";
import symbol from "@/components/landing/art/studio-symbol.webp";
import webPhoto from "@/components/landing/art/studio-reel.webp";
import campaign from "@/components/landing/art/simone-chess.webp";
import s from "./StudioEditorial.module.css";

const office = {
  fa: {
    title: "دفتر ما در رشت",
    address: "گیلان، رشت، چهارراه میکاییل، جنب کوچهٔ یاس، ساختمان واحدهای فناور",
  },
  en: {
    title: "Our office in Rasht",
    address: "Technology Units Building, next to Yas Alley, Mikaeil Crossroads, Rasht, Gilan, Iran",
  },
  it: {
    title: "Il nostro ufficio a Rasht",
    address: "Edificio delle unità tecnologiche, accanto a vicolo Yas, incrocio Mikaeil, Rasht, Gilan, Iran",
  },
} as const;

export function AboutPage({ locale }: { locale: Locale }) {
  const { about, nav } = copy[locale];
  return (
    <div className={s.page}>
      <IllustratedBanner locale={locale} subject="team" title={about.title} category={about.eyebrow} />
      <header className={`container-shell ${s.aboutHeader}`}>
        <div className={s.lead} data-reveal>
          <p className={s.dek}>{about.intro}</p>
          <div className={s.office}>
            <span className={s.officeIcon}><Icon name="pin" /></span>
            <div>
              <h2>{office[locale].title}</h2>
              <address>{office[locale].address}</address>
            </div>
          </div>
          <Link className="button" href={directContactHref(locale)}>{contactLabel[locale]}<ArrowIcon /></Link>
        </div>
        <figure className={s.studioPrint} data-reveal>
          <div className={s.studioBoard} aria-hidden="true">
            <div className={s.identitySheet} dir="ltr"><Image src={symbol} alt="" sizes="120px" /><b>Future Media<br/>Services.</b></div>
            <div className={s.webSheet}><Image src={webPhoto} alt="" fill sizes="(min-width: 850px) 23vw, 46vw" /></div>
            <div className={s.campaignSheet}><Image src={campaign} alt="" fill sizes="(min-width: 850px) 14vw, 30vw" /></div>
          </div>
          <figcaption>
            <span>{interfaceCopy[locale].desk}</span>
            <Link href={localePath(locale, "/work")}>{nav.work}<ArrowIcon /></Link>
          </figcaption>
        </figure>
      </header>
      <section className={`container-shell ${s.statement}`}>
        <blockquote data-reveal>{about.statement}</blockquote>
      </section>
      <Workflow locale={locale} />
      <section className={`container-shell ${s.values}`}>
        {about.values.map(value => (
          <article key={value.title} data-reveal="card"><h2>{value.title}</h2><p>{value.body}</p></article>
        ))}
      </section>
    </div>
  );
}
