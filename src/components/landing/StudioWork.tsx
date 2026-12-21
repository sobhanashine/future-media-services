import Image from "next/image";
import Link from "next/link";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { findProject } from "@/content/projects";
import { localePath, type Locale } from "@/content/locales";
import { FmsServiceArt } from "./FmsArtwork";
import { ProjectShowcase } from "./ProjectShowcase";
import poster from "./art/simone-poster.webp";
import s from "./Landing.module.css";

const captions = {
  fa: ["فروشگاه جواهرات کاراتس", "نمونه‌کارهای اینستاگرام", "سایت مهندسی افق"],
  en: ["Karats Diamond store", "Instagram portfolio", "OFOQ engineering website"],
  it: ["Negozio Karats Diamond", "Progetti Instagram", "Sito di ingegneria OFOQ"],
};

export function StudioWork({ locale }: { locale: Locale }) {
  const slides = ["karats-diamond", "simone-food", "ofoq"].flatMap((slug, index) => {
    const project = findProject(slug);
    if (!project?.images) return [];
    const name = captions[locale][index];
    const social = slug === "simone-food";
    const path = social ? "/services/instagram-management#instagram-portfolio" : "/work/" + slug;
    const href = localePath(locale, path);
    const artwork = (
      <Link href={href} className={s.stage} data-work={slug} aria-label={name} tabIndex={-1} aria-hidden="true" dir="ltr">
        {social ? <FmsServiceArt index={4} locale={locale} /> : (
          <>
            <Image className={s.desk} src="/images/services/instagram-management-hero.webp" alt="" fill
              sizes="(max-width: 809px) 100vw, (min-width: 1440px) 704px, 52vw" loading="lazy"/>
            <span className={s.display}>
              <Image src={project.images.desktop} alt="" width={1440} height={900} unoptimized loading="lazy" />
            </span>
            <span className={s.mobile}>
              <Image src={project.images.mobile} alt="" width={390} height={844} unoptimized loading="lazy" />
            </span>
          </>
        )}
      </Link>
    );
    const preview = <Image src={social ? poster : project.images.desktop} alt="" width={128} height={80} sizes="64px" />;
    return [{ name, artwork, preview, caption: <Link href={href}>{name}<ArrowIcon /></Link> }];
  });
  return slides.length ? <ProjectShowcase slides={slides} locale={locale} /> : null;
}
