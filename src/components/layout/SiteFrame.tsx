import { copy, type Locale } from "@/content/site";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { ScrollEntrances } from "./ScrollEntrances";
import { JsonLd } from "@/components/layout/JsonLd";
import { siteJsonLd } from "@/lib/metadata";

export function SiteFrame({ children, locale }: { children: React.ReactNode; locale: Locale }) {
  return (
    <>
      <JsonLd data={siteJsonLd(locale)} />
      <div id="site-top" tabIndex={-1} />
      <a className="skip-link" href="#main-content">
        {copy[locale].common.skipToContent}
      </a>
      <SiteHeader locale={locale} common={copy[locale].common} nav={copy[locale].nav} />
      <main id="main-content" className="studio-interior">{children}</main>
      <ScrollEntrances />
      <SiteFooter locale={locale} />
    </>
  );
}
