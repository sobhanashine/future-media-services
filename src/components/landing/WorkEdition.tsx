import Image from "next/image";
import Link from "next/link";
import { landingCopy } from "@/content/landing";
import { findProject } from "@/content/projects";
import { localePath, type Locale } from "@/content/site";
import { Icon } from "./StudioVisuals";
import s from "./Landing.module.css";

const defaultOrder = ["ofoq", "simone-food", "ermetes"] as const;
const italianOrder = ["ermetes", "ofoq", "simone-food"] as const;

export function WorkEdition({ locale }: { locale: Locale }) {
  const t = landingCopy[locale];
  const order = locale === "it" ? italianOrder : defaultOrder;
  return <div className={s.caseGrid} role="group" aria-label={t.websiteWorkTitle}>
    {order.map(slug => {
      const project = findProject(slug);
      if (!project?.images) return null;
      const { title } = project.copy[locale];
      const url = localePath(locale, "/work/" + slug);
      return <article className={s.case} data-project={slug} key={slug} data-reveal="card">
        <div className={s.caseText}>
          <span className={s.caseCategory}>{t.workNames[slug]}</span>
          <h3><Link href={url} prefetch={false}>{title}</Link></h3>
          <bdi dir="ltr" className={s.screenAddress}>{project.domain}</bdi>
          <p>{t.workDescriptions[slug]}</p>
          <div className={s.caseLinks}>
            <Link href={url} prefetch={false} aria-label={t.detail + " — " + title}>{t.detail}</Link>
            <a href={project.url} target="_blank" rel="noreferrer" aria-label={t.visit + " — " + title}>{t.visit}<Icon name="share" /></a>
          </div>
        </div>
        <Link href={url} prefetch={false} tabIndex={-1} aria-hidden="true" dir="ltr" className={s.caseScreen}>
          <span className={s.caseLaptop} data-work-device="desktop">
            <span className={s.laptopLid}>
              <span className={s.laptopDisplay}>
                <Image src={project.images.desktop} alt="" width={1600} height={1000}
                  sizes="(min-width: 1121px) 25vw, (min-width: 420px) 300px, 72vw" loading="lazy" fetchPriority="low" />
              </span>
            </span>
            <span className={s.laptopBase} />
          </span>
          <span className={s.caseMobile} data-work-device="mobile">
            <span className={s.mobileGlass}>
              <span className={s.mobileCamera} />
              <span className={s.mobileDisplay}>
                <Image src={project.images.mobile} alt="" width={390} height={844}
                  sizes="(min-width: 420px) 96px, 24vw" loading="lazy" fetchPriority="low" />
              </span>
              <span className={s.mobileHomeIndicator} />
            </span>
          </span>
        </Link>
      </article>;
    })}
  </div>;
}
