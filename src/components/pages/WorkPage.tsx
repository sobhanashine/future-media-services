import { ProjectGallery } from "@/components/pages/ProjectGallery";
import { ConsultationCard } from "./ConsultationCard";
import { PortfolioServiceNav } from "@/components/pages/InstagramPortfolio";
import { PageIntro } from "@/components/ui/PageIntro";
import { copy, type Locale } from "@/content/site";
import s from "./ServicePortfolio.module.css";

export function WorkPage({ locale }: { locale: Locale }) {
  const content = copy[locale];

  return (
    <>
      <PageIntro subject="work" locale={locale} eyebrow={content.nav.work} title={content.work.title} body={content.work.intro} />
      <div className={`container-shell ${s.portfolioNav}`}><PortfolioServiceNav locale={locale} current="website" /></div>
      <section className={`inner-section container-shell work-page-gallery ${s.archiveGrid}`} aria-label={content.nav.work}>
        <ProjectGallery locale={locale} />
      </section>
      <ConsultationCard
        locale={locale}
        content={content.work.consultation}
        headingId="work-cta-title"
        className={`container-shell work-page-cta ${s.workConsultation}`}
      />
    </>
  );
}
