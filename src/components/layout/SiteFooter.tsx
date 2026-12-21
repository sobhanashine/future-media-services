import Link from "next/link";
import { BrandIdentity } from "@/components/layout/BrandIdentity";
import { Icon } from "@/components/landing/StudioVisuals";
import { interfaceCopy } from "@/content/interface";
import { copy, localePath, type Locale } from "@/content/site";
import { videoChannels } from "@/content/video-channels";
import { contactHref } from "@/lib/contact";

export function SiteFooter({ locale }: { locale: Locale }) {
  const { nav, common, services } = copy[locale];
  const ui = interfaceCopy[locale];
  const channels = [
    { href: "https://www.instagram.com/future.m.services/", name: ui.instagram, icon: "IG" },
    { href: videoChannels.youtube.url, name: "YouTube", icon: "YT" },
    { href: videoChannels.aparat.url, name: locale === "fa" ? "آپارات" : "Aparat", icon: "AP" },
  ];
  return (
    <footer className="site-footer">
      <svg className="footer-curve" viewBox="0 0 1200 62" preserveAspectRatio="none" aria-hidden="true">
        <path fill="var(--paper)" d="M0 0H1200Q600 120 0 0Z" />
      </svg>
      <div className="site-footer__top container-shell">
        <div className="site-footer__lead">
          <Link href={localePath(locale)} className="footer-brand" aria-label={common.homeAria}>
            <BrandIdentity />
          </Link>
          <p>{common.footerLine}</p>
          <div className="site-footer__social">
            {channels.map(({ href, name, icon }) => (
              <a key={href} href={href} target="_blank" rel="noopener noreferrer" aria-label={name} title={name}>{icon}</a>
            ))}
          </div>
        </div>
        <nav className="site-footer__nav" aria-label={common.footerNavAria}>
          <section>
            <h2>{nav.services}</h2>
            <Link href={localePath(locale, "/services")}>{common.allServices}</Link>
            {services.map(service => (
              <Link key={service.slug} href={localePath(locale, "/services/" + service.slug)}>{service.title}</Link>
            ))}
            <Link href={localePath(locale, "/pricing")}>{ui.pricing}</Link>
          </section>
          <section>
            <h2>{{ fa: "فیوچر مدیا", en: "Company", it: "Agenzia" }[locale]}</h2>
            <Link href={localePath(locale, "/about")}>{nav.about}</Link>
            <Link href={localePath(locale, "/work")}>{nav.work}</Link>
            <Link href={localePath(locale, "/blog")}>{nav.blog}</Link>
            <Link href="/videos" hrefLang="fa">{ui.videos}</Link>
            <Link href={localePath(locale, "/faq")}>{nav.faq}</Link>
          </section>
          <section>
            <h2>{nav.contact}</h2>
            {locale !== "fa" && (
              <Link href={contactHref(locale)} className="site-footer__call"><Icon name="mail" />{nav.start}</Link>
            )}
            <Link href={localePath(locale, "/contact")}>{nav.contact}</Link>
            <Link href={localePath(locale, "/privacy")}>{common.privacy}</Link>
          </section>
        </nav>
      </div>
      <div className="site-footer__bottom container-shell">
        <a href="#site-top" aria-label={{ fa: "بازگشت به بالای صفحه", en: "Back to top", it: "Torna in alto" }[locale]}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M12 21V3m-7 7 7-7 7 7" />
          </svg>
        </a>
        <span><bdi dir="ltr">© {new Date().getFullYear()} Future Media Services.</bdi> {common.rights}</span>
      </div>
    </footer>
  );
}
