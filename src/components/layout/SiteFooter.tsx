import { interfaceCopy } from "@/content/interface";
import Link from "next/link";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { BrandIdentity } from "@/components/layout/BrandIdentity";
import { copy, localePath, type Locale } from "@/content/site";
import { contactHref } from "@/lib/contact";

export function SiteFooter({ locale }: { locale: Locale }) {
  const content = copy[locale];

  return (
    <footer className="site-footer">
      <div className="site-footer__top container-shell">
        <div className="site-footer__lead">
          <Link
            href={localePath(locale)}
            className="footer-brand"
            aria-label={content.common.homeAria}
          >
            <BrandIdentity />
          </Link>
          <p>{content.common.footerLine}</p>
          <Link href={contactHref(locale)} className="button button--compact site-footer__call">
            {content.nav.start}
            <ArrowIcon />
          </Link>
          <a
            href="https://www.instagram.com/future.m.services/"
            className="site-footer__social"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={
              interfaceCopy[locale].instagram
            }
          >
            <span>Instagram</span>
            <span dir="ltr">@future.m.services</span>
            <ArrowIcon />
          </a>
        </div>

        <nav className="site-footer__nav" aria-label={content.common.footerNavAria}>
          <section>
            <h2>{content.nav.services}</h2>
            <Link href={localePath(locale, "/services")}>{content.common.allServices}</Link>
            {content.services.map((service) => (
              <Link key={service.slug} href={localePath(locale, `/services/${service.slug}`)}>
                {service.title}
              </Link>
            ))}
          </section>
          <section>
            <h2>FMS</h2>
            <Link href={localePath(locale, "/pricing")}>{interfaceCopy[locale].pricing}</Link>
            <Link href={localePath(locale, "/work")}>{content.nav.work}</Link>
            <Link href={localePath(locale, "/blog")}>{content.nav.blog}</Link>
            <Link href="/videos" hrefLang="fa">{interfaceCopy[locale].videos}</Link>
            <Link href={localePath(locale, "/about")}>{content.nav.about}</Link>
            <Link href={localePath(locale, "/faq")}>{content.nav.faq}</Link>
            <Link href={localePath(locale, "/contact")}>{content.nav.contact}</Link>
          </section>
        </nav>
      </div>
      <div className="site-footer__bottom container-shell">
        <span>© {new Date().getFullYear()} Future Media Services. {content.common.rights}</span>
        <div>
          <Link href={localePath(locale, "/privacy")}>{content.common.privacy}</Link>
          <Link href={localePath(locale, "/faq")}>{content.nav.faq}</Link>
        </div>
      </div>
    </footer>
  );
}
