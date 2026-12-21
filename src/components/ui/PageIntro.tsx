import type { DrawingSubject } from "@/components/landing/StudioScenes";
import { IllustratedBanner } from "@/components/landing/ServiceOverview";
import Link from "next/link";
import type { Locale } from "@/content/site";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { directContactHref, contactLabel } from "@/lib/contact";

export function PageIntro({
  locale,
  eyebrow,
  title,
  body,
  subject,
}: {
  locale: Locale;
  eyebrow: string;
  title: string;
  body: string;
  subject: DrawingSubject;
}) {
  return (
    <>
      <IllustratedBanner locale={locale} title={title} category={eyebrow} subject={subject} />
      <div className="page-intro page-intro__footer container-shell">
        <p>{body}</p>
        <Link className="button button--outline" href={directContactHref(locale)}>
          {contactLabel[locale]}
          <ArrowIcon />
        </Link>
      </div>
    </>
  );
}
