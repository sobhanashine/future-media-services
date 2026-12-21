import { IllustratedBanner } from "@/components/landing/ServiceOverview";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { videoChannels, videoPlatforms } from "@/content/video-channels";
import { createPersianOnlyMetadata } from "@/lib/metadata";
import { getVideoLibrary, type LibraryVideo } from "@/lib/video-feeds";
import styles from "./VideoLibrary.module.css";

const title = "ویدیوهای آموزشی فیوچر مدیا";
const description = "آموزش‌های ویدیویی فیوچر مدیا دربارهٔ طراحی سایت، فروشگاه اینترنتی و مدیریت اینستاگرام.";
const pageMetadata = createPersianOnlyMetadata(title, description, "/videos");

export const metadata: Metadata = {
  ...pageMetadata,
  openGraph: { ...pageMetadata.openGraph, type: "website" },
};

function VideoCard({ video }: { video: LibraryVideo }) {
  const platform = video.links.aparat ? "aparat" : "youtube";

  return (
    <article className={styles.card} data-reveal="card">
      <a
        className={styles.cover}
        href={video.links[platform]}
        aria-label={`تماشای «${video.title}» در ${videoChannels[platform].label}`}
      >
        {video.thumbnail && (
          <Image src={video.thumbnail} alt="" fill unoptimized sizes="(max-width: 680px) 95vw, 50vw" />
        )}
        <span className={styles.play} aria-hidden="true" />
      </a>
      <div className={styles.details}>
        <h2 dir="auto">{video.title}</h2>
        <div className={styles.actions}>
          {videoPlatforms.map((provider) => video.links[provider] && (
            <a key={provider} href={video.links[provider]} className={provider === platform ? styles.primary : undefined}>
              تماشا در {videoChannels[provider].label}
              <ArrowIcon />
            </a>
          ))}
          {video.guideHref && <Link href={video.guideHref}>راهنمای مرتبط <ArrowIcon direction="left" /></Link>}
        </div>
      </div>
    </article>
  );
}

export default async function Page() {
  await connection();
  const videos = await getVideoLibrary();

  return (
    <>
      <IllustratedBanner locale="fa" subject="video" category="ویدیوها" title={title} />
      <div className={`container-shell ${styles.library}`}>
        <header className={styles.heading}>
          <p>{description}</p>
          <nav className={styles.channels} aria-label="کانال‌های ویدیویی فیوچر مدیا">
            {videoPlatforms.map((platform) => (
              <a key={platform} href={videoChannels[platform].url}>
                کانال {videoChannels[platform].label} <ArrowIcon />
              </a>
            ))}
          </nav>
        </header>

        {videos.length > 0 ? (
          <ul className={styles.grid} aria-label="تازه‌ترین ویدیوها">
            {videos.map((video) => <li key={video.key}><VideoCard video={video} /></li>)}
          </ul>
        ) : (
          <p className={styles.empty}>فهرست ویدیوها فعلاً در دسترس نیست. ویدیوها را در کانال‌های بالا ببینید.</p>
        )}
      </div>
    </>
  );
}
