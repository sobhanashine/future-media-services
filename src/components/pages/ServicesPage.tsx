import { IllustratedBanner, ServiceOverview, Workflow } from "@/components/landing/ServiceOverview";
import type { Locale } from "@/content/site";
import { isYaldaOfferActiveForRequest } from "@/lib/yalda-offer";

export async function ServicesPage({ locale }: { locale: Locale }) {
  const offerActive = await isYaldaOfferActiveForRequest();
  return (
    <>
      <IllustratedBanner locale={locale} />
      <ServiceOverview locale={locale} offerActive={offerActive} />
      <Workflow locale={locale} />
    </>
  );
}
