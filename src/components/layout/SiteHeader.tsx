"use client";

import { interfaceCopy } from "@/content/interface";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/landing/StudioVisuals";
import { BrandIdentity } from "@/components/layout/BrandIdentity";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import type { SiteCopy } from "@/content/site";
import { languageNames, localePath, locales, switchLocalePath, type Locale } from "@/content/locales";
import { contactHref, contactLabel, directContactHref } from "@/lib/contact";
import s from "./Navigation.module.css";

export function SiteHeader({ locale, common, nav }: { locale: Locale; common: SiteCopy["common"]; nav: SiteCopy["nav"] }) {
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const home = localePath(locale);
  const contact = localePath(locale, "/contact");
  const alternatives = locales.filter(target => target !== locale);
  const languageLabel = { fa: common.switchToPersianAria, en: common.switchToEnglishAria, it: "Passa all’italiano" };
  const pages = [
    { label: nav.services, href: localePath(locale, "/services") },
    { label: nav.work, href: localePath(locale, "/work") },
    { label: interfaceCopy[locale].pricing, href: localePath(locale, "/pricing") },
    { label: nav.blog, href: localePath(locale, "/blog"), language: locale },
    ...(locale === "fa" ? [{ label: interfaceCopy.fa.videos, href: "/videos", language: locale }] : []),
    { label: nav.about, href: localePath(locale, "/about") },
  ];
  const mobilePages = [{ label: interfaceCopy[locale].home, href: home, language: undefined }, ...pages, { label: nav.contact, href: contact, language: undefined }];
  const isCurrent = (href: string) => pathname === href || (href !== home && pathname.startsWith(href + "/"));
  const openMenu = () => {
    const menu = dialog.current;
    if (!menu || menu.open) return;
    menu.showModal();
    closeButton.current?.focus({ preventScroll: true });
    setOpen(true);
    // Commit the initial styles before starting the opening transition.
    menu.getBoundingClientRect();
    menu.setAttribute("data-visible", "");
  };

  const close = () => {
    const menu = dialog.current;
    if (!menu?.open || !menu.hasAttribute("data-visible")) return;
    menu.removeAttribute("data-visible");
    const transitions = menu.getAnimations?.() ?? [];
    if (transitions.length === 0) {
      menu.close();
      return;
    }

    // Keep the dialog modal, and keep the page scroll locked, until the exit finishes.
    void Promise.allSettled(transitions.map(animation => animation.finished)).then(() => {
      if (menu.open && !menu.hasAttribute("data-visible")) menu.close();
    });
  };

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 810px)");
    const closeImmediately = () => {
      const menu = dialog.current;
      if (!menu?.open) return;
      menu.removeAttribute("data-visible");
      menu.close();
    };
    const handleResize = () => { if (desktop.matches) closeImmediately(); };
    document.body.dataset.menuOpen = "true";
    desktop.addEventListener("change", handleResize);
    window.addEventListener("popstate", closeImmediately);
    window.addEventListener("pagehide", closeImmediately);
    return () => {
      delete document.body.dataset.menuOpen;
      desktop.removeEventListener("change", handleResize);
      window.removeEventListener("popstate", closeImmediately);
      window.removeEventListener("pagehide", closeImmediately);
    };
  }, [open]);

  return (
    <header className="site-header">
      <div className="site-header__inner container-shell">
        <Link href={home} className="brand-mark" aria-label={common.homeAria}><BrandIdentity compactOnMobile /></Link>
        <nav className="desktop-nav" aria-label={common.mainNavAria}>
          {pages.map(({ label, href, language }) => (
            <Link key={href} href={href} hrefLang={language} aria-current={isCurrent(href) ? "page" : undefined}>{label}</Link>
          ))}
        </nav>
        <div className="header-actions">
          <div className="language-links" dir="ltr">
            <Icon name="globe" />
            {alternatives.map(target => <a key={target} className="language-switch" href={switchLocalePath(target, pathname)}
              hrefLang={target} lang={target} aria-label={languageLabel[target]}>{target === "fa" ? "فا" : target.toUpperCase()}</a>)}
          </div>
          {locale === "fa" ? (
            <a href={directContactHref(locale)} className="button button--compact header-cta" aria-label="شروع همکاری با تماس تلفنی">
              شروع همکاری
            </a>
          ) : (
            <Link href={contactHref(locale)} className="button button--compact header-cta" aria-current={isCurrent(contact) ? "page" : undefined}>
              {locale === "en" ? "Start a project" : "Parliamone"}
            </Link>
          )}
          <button type="button" className="menu-toggle" aria-label={nav.menu} aria-haspopup="dialog"
            aria-expanded={open} aria-controls="mobile-menu"
            onClick={openMenu}>
            <span /><span />
          </button>
        </div>
      </div>

      <dialog ref={dialog} id="mobile-menu" className={s.menu} aria-label={common.mobileNavAria}
        onCancel={event => {
          event.preventDefault();
          close();
        }}
        onClose={event => {
          if (event.currentTarget.open) return;
          event.currentTarget.removeAttribute("data-visible");
          setOpen(false);
        }}>
        <div className={s.sheet}>
          <div className={s.bar}>
            <Link href={home} onClick={close} className="brand-mark" aria-label={common.homeAria}><BrandIdentity compactOnMobile /></Link>
            <button ref={closeButton} type="button" className={s.close} aria-label={nav.close} onClick={close}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19" /></svg>
            </button>
          </div>
          <nav className={s.links} aria-label={common.mobileNavAria}>
            {mobilePages.map(({ label, href, language }) => (
              <Link key={href} href={href} hrefLang={language} aria-current={isCurrent(href) ? "page" : undefined} onClick={close}>
                {label}<ArrowIcon />
              </Link>
            ))}
          </nav>
          <div className={s.utilities}>
            <Link href={localePath(locale, "/faq")} onClick={close}>{nav.faq}</Link>
            {alternatives.map(target => <a key={target} href={switchLocalePath(target, pathname)} hrefLang={target} lang={target} onClick={close}>{languageNames[target]}</a>)}
          </div>
          <Link href={directContactHref(locale)} className={s.callback} onClick={close}>{contactLabel[locale]}<ArrowIcon /></Link>
        </div>
      </dialog>
      <noscript><nav className={s.staticLinks} aria-label={common.mobileNavAria}>
        {mobilePages.map(({ href, label, language }) => <a key={href} href={href} hrefLang={language}>{label}</a>)}
      </nav></noscript>
    </header>
  );
}
