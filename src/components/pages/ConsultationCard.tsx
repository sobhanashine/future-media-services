import Link from "next/link";
import { StudioTeam } from "@/components/landing/StudioScenes";
import { Icon } from "@/components/landing/StudioVisuals";
import type { ConsultationCopy, Locale } from "@/content/site";
import { contactLabel, directContactHref } from "@/lib/contact";
import s from "./ServicePortfolio.module.css";

export function ConsultationCard({ locale, content, headingId, className = "" }: {
  locale: Locale;
  content: ConsultationCopy;
  headingId: string;
  className?: string;
}) {
  return (
    <aside className={`${s.consultation} ${className}`} aria-labelledby={headingId} data-reveal>
      <div className={s.consultationCopy}>
        <h2 id={headingId}>{content.title}</h2>
        <p>{content.body}</p>
        <Link href={directContactHref(locale)} className="button">
          <Icon name={locale === "fa" ? "handset" : "mail"} />
          {locale === "fa" ? "تماس برای مشاوره" : contactLabel[locale]}
        </Link>
      </div>
      <div className={s.consultationArt} aria-hidden="true"><StudioTeam about /></div>
    </aside>
  );
}
