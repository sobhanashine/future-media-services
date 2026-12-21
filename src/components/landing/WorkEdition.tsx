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
  return <div className={s.caseGrid} role="group" aria-label={`${t.work[1]} ${t.work[2]}`}>
    {order.map(slug => {
      const project = findProject(slug);
      if (!project?.images) return null;
      const { title } = project.copy[locale];
      const url = localePath(locale, "/work/" + slug);
      return <article className={s.case} data-project={slug} key={slug} data-reveal="card">
        <div className={s.caseText}>
          <span className={s.caseCategory}>{t.workNames[slug]}</span>
          <h3><Link href={url}>{title}</Link></h3>
          <p>{t.workDescriptions[slug]}</p>
          <div className={s.caseLinks}>
            <Link href={url} aria-label={t.detail + " — " + title}>{t.detail}</Link>
            <a href={project.url} target="_blank" rel="noreferrer" aria-label={t.visit + " — " + title}>{t.visit}<Icon name="share" /></a>
          </div>
        </div>
        <Link href={url} tabIndex={-1} aria-hidden="true" className={s.caseScreen}>
          <span className={s.screenAddress} dir="ltr">{project.domain}</span>
          <Image src={project.images.desktop} alt="" width={1440} height={900} sizes="(min-width: 960px) 28vw, (min-width: 520px) 360px, 80vw" />
        </Link>
      </article>;
    })}
  </div>;
}
