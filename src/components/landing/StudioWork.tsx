import Image from "next/image";
import Link from "next/link";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { featuredInstagramProjects } from "@/content/instagram-portfolio";
import { landingCopy } from "@/content/landing";
import { findProject } from "@/content/projects";
import { localePath, type Locale } from "@/content/locales";
import { Icon } from "./StudioVisuals";
import { ProjectShowcase, type ShowcaseSlide } from "./ProjectShowcase";
import s from "./Landing.module.css";

const showcaseCopy = {
  fa: {
    ofoq: { option: "سایت افق", name: "وب‌سایت مهندسی افق", category: "طراحی وب‌سایت شرکتی", description: landingCopy.fa.workDescriptions.ofoq },
    "karats-diamond": {
      option: "فروشگاه کاراتس", name: "فروشگاه جواهرات کاراتس", category: "طراحی فروشگاه اینترنتی",
      description: "ویترین آنلاین جواهرات، صفحات محصول و پنل مدیریت محصولات را طراحی کردیم. وب‌سایت فعلی نسخهٔ نمایشی پروژه است.",
    },
    instagram: {
      option: "اینستاگرام", name: "نمونه‌کارهای اینستاگرام", category: "تولید محتوا و مدیریت پیج",
      description: "طراحی پست، استوری و تدوین ریلز از نمونه‌کارهای ملیسا اسلام‌دوست، همکار تولید محتوای ما، برای برندهایی مانند خانهٔ پوست نورا و پویان وود.",
    },
    details: "مشاهدهٔ جزئیات پروژه", visit: "بازدید از وب‌سایت", demo: "بازدید از نسخهٔ نمایشی", portfolio: "مشاهدهٔ نمونه‌کارهای اینستاگرام",
  },
  en: {
    ofoq: { option: "OFOQ website", name: "OFOQ engineering website", category: "Corporate website design", description: landingCopy.en.workDescriptions.ofoq },
    "karats-diamond": {
      option: "Karats store", name: "Karats Diamond store", category: "E-commerce website design",
      description: "We designed the jewellery storefront, product pages and catalogue dashboard. The public website is a demonstration of the project.",
    },
    instagram: {
      option: "Instagram", name: "Instagram portfolio", category: "Content production and management",
      description: "Examples of our content creator’s post and story design and reel editing for brands including Noora Skin House and Pooyan Wood.",
    },
    details: "View project details", visit: "Visit website", demo: "Visit demo store", portfolio: "View Instagram portfolio",
  },
  it: {
    ofoq: { option: "Sito OFOQ", name: "Sito di ingegneria OFOQ", category: "Progettazione sito aziendale", description: landingCopy.it.workDescriptions.ofoq },
    "karats-diamond": {
      option: "Negozio Karats", name: "Negozio Karats Diamond", category: "Progettazione e-commerce",
      description: "Abbiamo progettato la vetrina di gioielli, le pagine prodotto e il pannello del catalogo. Il sito pubblico è una demo del progetto.",
    },
    instagram: {
      option: "Instagram", name: "Portfolio Instagram", category: "Creazione e gestione dei contenuti",
      description: "Esempi di post, storie e montaggio di reel realizzati dalla nostra content creator per marchi come Noora Skin House e Pooyan Wood.",
    },
    details: "Scopri il progetto", visit: "Visita il sito", demo: "Visita la demo", portfolio: "Guarda il portfolio Instagram",
  },
};

export function StudioWork({ locale }: { locale: Locale }) {
  const text = showcaseCopy[locale];
  const slides: ShowcaseSlide[] = (["ofoq", "karats-diamond"] as const).flatMap(slug => {
    const project = findProject(slug);
    if (!project?.images) return [];
    const info = text[slug];
    const href = localePath(locale, "/work/" + slug);
    return [{
      ...info,
      artwork: (
        <Link href={href} className={s.stage} data-work={slug} tabIndex={-1} aria-hidden="true" dir="ltr">
          <Image className={s.projectMockup} src={project.images.mockup} alt="" fill
            sizes="(max-width: 809px) 88vw, (min-width: 1440px) 600px, 48vw" />
        </Link>
      ),
      preview: <Image src={project.images.desktop} alt="" width={128} height={80} sizes="64px" />,
      actions: (
        <>
          <Link className="button" href={href} data-showcase-detail>{text.details}<ArrowIcon /></Link>
          {project.available && (
            <a className="button button--outline" href={project.url} target="_blank" rel="noopener noreferrer">
              {project.status === "demo" ? text.demo : text.visit}<Icon name="share" />
            </a>
          )}
        </>
      ),
    }];
  });

  const profiles = featuredInstagramProjects.slice(0, 2);
  const instagramHref = localePath(locale, "/services/instagram-management#instagram-portfolio");
  if (profiles.length) {
    slides.push({
      ...text.instagram,
      artwork: (
        <Link href={instagramHref} className={`${s.stage} ${s.socialStage}`} data-work="instagram-portfolio" tabIndex={-1} aria-hidden="true" dir="ltr">
          {profiles.map(profile => (
            <span className={s.socialProfile} key={profile.handle}>
              <span className={s.socialFeed}>
                <Image src={profile.screenshot.src} alt="" fill sizes="(max-width: 809px) 40vw, 22vw" />
              </span>
              <span className={s.socialHandle}>@{profile.handle}</span>
            </span>
          ))}
        </Link>
      ),
      preview: <Image className={s.socialThumbnail} {...profiles[0].screenshot} alt="" sizes="64px" />,
      actions: <Link className="button" href={instagramHref} data-showcase-detail>{text.portfolio}<ArrowIcon /></Link>,
    });
  }
  return slides.length > 0 ? <ProjectShowcase slides={slides} locale={locale} /> : null;
}
