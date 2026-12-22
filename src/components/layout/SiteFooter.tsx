import Link from "next/link";
import { BrandIdentity } from "@/components/layout/BrandIdentity";
import { AnalyticsControls } from "./AnalyticsControls";
import { BackToTopLink } from "./BackToTopLink";
import { Icon } from "@/components/landing/StudioVisuals";
import { interfaceCopy } from "@/content/interface";
import { copy, localePath, type Locale } from "@/content/site";
import { videoChannels } from "@/content/video-channels";
import { contactHref } from "@/lib/contact";

// Brand marks from Simple Icons (https://github.com/simple-icons/simple-icons).
const socialLogos = {
  instagram: "M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077",
  youtube: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
  aparat: "M12.0014 1.5938C2.7317 1.5906-1.9119 12.7965 4.641 19.3515c2.975 2.976 7.4496 3.8669 11.3374 2.257 3.8877-1.61 6.4228-5.4036 6.4228-9.6116 0-5.7441-4.6555-10.4012-10.3997-10.4031zM6.11 6.783c.5011-2.5982 3.8927-3.2936 5.376-1.1028 1.4834 2.1907-.4216 5.0816-3.02 4.5822-1.6118-.3098-2.6668-1.868-2.356-3.4794zm4.322 8.9882c-.5045 2.5971-3.8965 3.288-5.377 1.0959-1.4807-2.1922.427-5.0807 3.0247-4.5789 1.612.3114 2.6655 1.8714 2.3524 3.483zm1.2605-2.405c-1.1528-.2231-1.4625-1.7273-.4917-2.3877.9708-.6604 2.256.18 2.0401 1.3343-.1347.7198-.8294 1.1924-1.5484 1.0533zm6.197 3.8375c-.501 2.5981-3.8927 3.2935-5.376 1.1028-1.4834-2.1908.4217-5.0817 3.0201-4.5822 1.6117.3097 2.6667 1.8679 2.356 3.4794zm-1.9662-5.5018c-2.5981-.501-3.2935-3.8962-1.1027-5.3795 2.1907-1.4834 5.0816.4216 4.5822 3.02-.3082 1.6132-1.8668 2.6701-3.4795 2.3595zm-2.3348 11.5618l2.2646.611c1.9827.5263 4.0167-.6542 4.5433-2.6368l.639-2.4016a11.3828 11.3828 0 0 1-7.4469 4.4274zM21.232 3.5985l-2.363-.6284a11.3757 11.3757 0 0 1 4.3538 7.619l.6495-2.4578c.5194-1.9804-.6615-4.0076-2.6403-4.5328zM.6713 13.8086l-.5407 2.04c-.5263 1.9826.6542 4.0166 2.6368 4.5432l2.1066.5618a11.3792 11.3792 0 0 1-4.2027-7.145zM10.3583.702L8.1498.1261C6.166-.4024 4.1296.7785 3.603 2.763l-.5512 2.082A11.3757 11.3757 0 0 1 10.3583.702Z",
} as const;

export function SiteFooter({ locale }: { locale: Locale }) {
  const { nav, common, services } = copy[locale];
  const ui = interfaceCopy[locale];
  const channels = [
    { href: "https://www.instagram.com/future.m.services/", name: ui.instagram, icon: "instagram" },
    { href: videoChannels.youtube.url, name: "YouTube", icon: "youtube" },
    { href: videoChannels.aparat.url, name: locale === "fa" ? "آپارات" : "Aparat", icon: "aparat" },
  ] as const;
  return (
    <footer className="site-footer">
      <svg className="footer-curve" viewBox="0 0 1200 62" preserveAspectRatio="none" aria-hidden="true">
        <path fill="var(--paper)" d="M0 0H1200Q600 120 0 0Z" />
      </svg>
      <div className="site-footer__top container-shell">
        <div className="site-footer__lead">
          <Link href={localePath(locale)} prefetch={false} className="footer-brand" aria-label={common.homeAria}>
            <BrandIdentity />
          </Link>
          <p>{common.footerLine}</p>
          <div className="site-footer__social">
            {channels.map(({ href, name, icon }) => (
              <a key={href} href={href} target="_blank" rel="noopener noreferrer" aria-label={name} title={name}>
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
                  <path d={socialLogos[icon]} />
                </svg>
              </a>
            ))}
          </div>
        </div>
        <nav className="site-footer__nav" aria-label={common.footerNavAria}>
          <section>
            <h2>{nav.services}</h2>
            <Link href={localePath(locale, "/services")} prefetch={false}>{common.allServices}</Link>
            {services.map(service => (
              <Link key={service.slug} href={localePath(locale, "/services/" + service.slug)} prefetch={false}>{service.title}</Link>
            ))}
            <Link href={localePath(locale, "/pricing")} prefetch={false}>{ui.pricing}</Link>
          </section>
          <section>
            <h2>{{ fa: "فیوچر مدیا", en: "Company", it: "Agenzia" }[locale]}</h2>
            <Link href={localePath(locale, "/about")} prefetch={false}>{nav.about}</Link>
            <Link href={localePath(locale, "/work")} prefetch={false}>{nav.work}</Link>
            <Link href={localePath(locale, "/blog")} prefetch={false}>{nav.blog}</Link>
            <Link href="/videos" hrefLang="fa" prefetch={false}>{ui.videos}</Link>
            <Link href={localePath(locale, "/faq")} prefetch={false}>{nav.faq}</Link>
          </section>
          <section>
            <h2>{nav.contact}</h2>
            {locale !== "fa" && (
              <Link href={contactHref(locale)} prefetch={false} className="site-footer__call"><Icon name="mail" />{nav.start}</Link>
            )}
            <Link href={localePath(locale, "/contact")} prefetch={false}>{nav.contact}</Link>
            <Link href={localePath(locale, "/privacy")} prefetch={false}>{common.privacy}</Link>
            <AnalyticsControls locale={locale} />
          </section>
        </nav>
      </div>
      <div className="site-footer__bottom container-shell">
        <BackToTopLink label={{ fa: "بازگشت به بالای صفحه", en: "Back to top", it: "Torna in alto" }[locale]} />
        <span><bdi dir="ltr">© {new Date().getFullYear()} Future Media Services.</bdi> {common.rights}</span>
      </div>
    </footer>
  );
}
