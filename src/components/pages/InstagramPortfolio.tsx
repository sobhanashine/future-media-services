import Image from "next/image";
import Link from "next/link";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import {
  featuredInstagramProjects,
  instagramPreviewProjects,
  instagramPortfolioCopy,
  otherInstagramCollaborations,
  type InstagramPortfolioProject,
  type InstagramProfile,
} from "@/content/instagram-portfolio";
import { formatNumber, localePath, type Locale } from "@/content/site";
import previewVariants from "@/content/instagram-preview-variants.json";
import s from "./InstagramPortfolio.module.css";

export const instagramPortfolioAnchor = "instagram-portfolio";
const responsivePreviews: Record<string, { src: string; width: number }[]> = previewVariants;

export function PortfolioServiceNav({ locale, current }: {
  locale: Locale;
  current: "website" | "instagram";
}) {
  const text = instagramPortfolioCopy[locale];

  return (
    <nav className={s.serviceNav} aria-label={text.choosePortfolio}>
      <Link href={localePath(locale, "/work")} aria-current={current === "website" ? "page" : undefined}>
        {text.websiteWork}
      </Link>
      <Link
        href={localePath(locale, `/services/instagram-management#${instagramPortfolioAnchor}`)}
        aria-current={current === "instagram" ? "location" : undefined}
      >
        {text.instagramWork}
      </Link>
    </nav>
  );
}

function ProfileAvatar({ profile, size }: { profile: InstagramProfile; size: number }) {
  return profile.avatar ? (
    <Image src={profile.avatar} alt="" width={size} height={size} sizes={`${size}px`} unoptimized />
  ) : (
    <span aria-hidden="true">{profile.handle.slice(0, 2).toUpperCase()}</span>
  );
}

function InstagramProjectCard({ project, locale }: { project: InstagramPortfolioProject; locale: Locale }) {
  const text = instagramPortfolioCopy[locale];
  const name = project.name[locale];
  const variants = responsivePreviews[project.screenshot.src];
  const srcSet = variants && [...variants, project.screenshot].map(({ src, width }) => `${src} ${width}w`).join(", ");

  return (
    <article className={s.card} data-instagram-project={project.handle} data-reveal="card">
      <div className={s.cover}>
        <div className={s.phone} data-instagram-phone>
          <div className={s.phoneGlass}>
            <span className={s.phoneCamera} aria-hidden="true" />
            <div className={s.phoneScreen}>
              <picture>
                {srcSet && <source type="image/webp" srcSet={srcSet} sizes="(max-width: 400px) 200px, 240px" />}
                <Image
                  {...project.screenshot}
                  alt={`${text.previewProfile} ${name}`}
                  className={s.phoneImage}
                  loading="lazy"
                  fetchPriority="low"
                  unoptimized
                />
              </picture>
            </div>
            <span className={s.homeIndicator} aria-hidden="true" />
          </div>
        </div>
      </div>
      <div className={s.cardBody}>
        <div className={s.identity}>
          <div className={s.meta}>
            <span className={s.industry}>{project.industry[locale]}</span>
            <span className={s.duration}>{project.duration[locale]}</span>
          </div>
          <h3>{name}</h3>
          <bdi dir="ltr" className={s.handle}>@{project.handle}</bdi>
        </div>
        <p>{project.description[locale]}</p>
        {project.url && (
          <a
            className={s.visitLink}
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${text.visitProfile} ${name}`}
          >
            {text.visitProfile}
            <span className={s.visitArrow}><ArrowIcon /></span>
          </a>
        )}
      </div>
    </article>
  );
}

export function InstagramPortfolioPreview({ locale }: { locale: Locale }) {
  const text = instagramPortfolioCopy[locale];

  return (
    <section className={`${s.portfolio} ${s.preview}`} id="instagram-work" aria-labelledby="instagram-work-title">
      <header className={s.header} data-reveal>
        <div>
          <h2 id="instagram-work-title">{text.title}</h2>
          <p>{text.previewIntro}</p>
        </div>
        <Link className="button button--outline" href={localePath(locale, `/services/instagram-management#${instagramPortfolioAnchor}`)}>
          {text.allPortfolio}<ArrowIcon />
        </Link>
      </header>
      <div className={`${s.grid} ${s.previewGrid}`} role="group" aria-label={text.title}>
        {instagramPreviewProjects.map(project => (
          <InstagramProjectCard key={project.handle} project={project} locale={locale} />
        ))}
      </div>
    </section>
  );
}

function ArchiveProfile({ profile }: { profile: InstagramProfile }) {
  const identity = (
    <>
      <span className={s.archiveAvatar}><ProfileAvatar profile={profile} size={30} /></span>
      <bdi dir="ltr">@{profile.handle}</bdi>
    </>
  );

  return (
    <li>
      {profile.url ? (
        <a href={profile.url} target="_blank" rel="noopener noreferrer" className={s.archiveProfile}>
          {identity}<ArrowIcon />
        </a>
      ) : <span className={s.archiveProfile}>{identity}</span>}
    </li>
  );
}

export function InstagramPortfolio({ locale }: { locale: Locale }) {
  const text = instagramPortfolioCopy[locale];
  const otherCount = otherInstagramCollaborations.reduce((total, group) => total + group.profiles.length, 0);

  return (
    <section className={s.portfolio} id={instagramPortfolioAnchor} aria-labelledby="instagram-portfolio-title">
      <header className={s.header} data-reveal>
        <div>
          <h2 id="instagram-portfolio-title">{text.title}</h2>
          <p>{text.intro}</p>
          <p className={s.snapshotNote}>{text.snapshotNote}</p>
        </div>
        <PortfolioServiceNav locale={locale} current="instagram" />
      </header>
      <div className={s.grid}>
        {featuredInstagramProjects.map(project => <InstagramProjectCard key={project.handle} project={project} locale={locale} />)}
      </div>
      {/* The native disclosure can already be opened by a visitor before hydration. */}
      <details className={s.archive} suppressHydrationWarning>
        <summary>
          <span className={s.archiveSummary}>
            <strong>{text.archiveTitle}</strong>
            <span>{formatNumber(otherCount, locale)} {text.archiveUnit}</span>
          </span>
          <span className={s.archiveArrow}><ArrowIcon direction="down" /></span>
        </summary>
        <div className={s.archiveContent}>
          <p>{text.archiveNote}</p>
          <div className={s.archiveGrid}>
            {otherInstagramCollaborations.map(group => (
              <section key={group.industry.en} className={s.archiveGroup}>
                <h3>{group.industry[locale]}</h3>
                <ul>{group.profiles.map(profile => <ArchiveProfile key={profile.handle} profile={profile} />)}</ul>
              </section>
            ))}
          </div>
        </div>
      </details>
    </section>
  );
}
