import { IllustratedBanner, ServiceOverview, Workflow } from "@/components/landing/ServiceOverview";
import { persianSeoMetadata } from "@/content/seo";
import type { Locale } from "@/content/site";
import { isYaldaOfferActiveForRequest } from "@/lib/yalda-offer";

export async function ServicesPage({ locale }: { locale: Locale }) {
  const offerActive = await isYaldaOfferActiveForRequest();
  return (
    <>
      <IllustratedBanner locale={locale} title={locale === "fa" ? persianSeoMetadata.services.heading : undefined} />
      <ServiceOverview locale={locale} offerActive={offerActive} />
      <Workflow locale={locale} />
    </>
  );
}
