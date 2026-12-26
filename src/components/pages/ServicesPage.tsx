import { IllustratedBanner, ServiceOverview, Workflow } from "@/components/landing/ServiceOverview";
import { persianSeoMetadata } from "@/content/seo";
import type { Locale } from "@/content/site";

export function ServicesPage({ locale }: { locale: Locale }) {
  return (
    <>
      <IllustratedBanner locale={locale} title={locale === "fa" ? persianSeoMetadata.services.heading : undefined} />
      <ServiceOverview locale={locale} />
      <Workflow locale={locale} />
    </>
  );
}
