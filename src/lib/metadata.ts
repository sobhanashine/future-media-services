import type { Metadata } from "next";
import { localePath, locales, type Locale } from "@/content/locales";
import { officeLocation } from "@/content/office";
import { videoChannels } from "@/content/video-channels";

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://futuremservices.ir";
export const indexableHomeLocales: readonly Locale[] = ["fa", "it"];
const siteName = "Future Media Services";
const siteAlternateNames = ["FMS", "فیوچر مدیا سرویسز", "فیوچر مدیا"];
const canonicalHome = new URL("/", siteUrl).toString();

export function createMetadata(
  locale: Locale,
  title: string,
  description: string,
  path = "",
): Metadata {
  const canonicalPath = localePath(locale, path);
  const canonical = new URL(canonicalPath, siteUrl).toString();
  const alternateLocales = path === "" || path === "/" ? indexableHomeLocales : locales;
  const languages = alternateLocales.includes(locale)
    ? {
        ...Object.fromEntries(alternateLocales.map((target) => [target, new URL(localePath(target, path), siteUrl).toString()])),
        "x-default": new URL(localePath("fa", path), siteUrl).toString(),
      }
    : undefined;
  const socialImage = new URL(locale === "fa" ? "/images/fms-social.png" : "/images/fms-social-" + locale + ".png", siteUrl).toString();

  return {
    title,
    description,
    metadataBase: new URL(siteUrl),
    alternates: { canonical, languages },
    openGraph: {
      type: "website",
      locale: { fa: "fa_IR", en: "en_GB", it: "it_IT" }[locale],
      title,
      description,
      url: canonical,
      siteName,
      images: [{ url: socialImage, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [socialImage],
    },
  };
}

export function createPersianOnlyMetadata(title: string, description: string, path = ""): Metadata {
  const canonical = new URL(path || "/", siteUrl).toString();
  const socialImage = new URL("/images/fms-social.png", siteUrl).toString();

  return {
    title,
    description,
    metadataBase: new URL(siteUrl),
    alternates: {
      canonical,
      languages: {
        fa: canonical,
        "x-default": canonical,
      },
    },
    openGraph: {
      type: "article",
      locale: "fa_IR",
      title,
      description,
      url: canonical,
      siteName,
      images: [{ url: socialImage, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [socialImage],
    },
  };
}

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${siteUrl}/#organization`,
  name: siteName,
  alternateName: siteAlternateNames,
  url: canonicalHome,
  logo: new URL("/icon.png", siteUrl).toString(),
  description: "Future Media Services designs and develops custom websites, manages Instagram content and provides smart customer support for brands and businesses.",
  address: {
    "@type": "PostalAddress",
    streetAddress: officeLocation.street,
    addressLocality: officeLocation.city,
    addressRegion: officeLocation.region,
    addressCountry: officeLocation.country,
  },
  sameAs: [
    "https://www.instagram.com/future.m.services/",
    videoChannels.youtube.url,
    videoChannels.aparat.url,
  ],
};

export function siteJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      organizationJsonLd,
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        name: siteName,
        alternateName: siteAlternateNames,
        url: canonicalHome,
        inLanguage: locale === "fa" ? "fa-IR" : locale,
        publisher: { "@id": `${siteUrl}/#organization` },
      },
    ],
  };
}
