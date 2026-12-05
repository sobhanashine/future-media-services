import { SaxesParser } from "saxes";
import {
  launchVideos,
  videoChannels,
  videoPlatforms,
  videoSeriesStart,
  type VideoPlatform,
} from "@/content/video-channels";

type ChannelUpload = {
  id: string;
  title: string;
  publishedAt: number;
  thumbnail?: string;
  guideHref?: string;
  shorts?: boolean;
};

export type LibraryVideo = {
  key: string;
  title: string;
  thumbnail?: string;
  guideHref?: string;
  links: Partial<Record<VideoPlatform, string>>;
};

function guideLink(description: string | undefined) {
  if (typeof description !== "string") return;
  return description.match(/https:\/\/futuremservices\.ir(\/blog\/[a-z0-9-]+)(?=\s|$)/)?.[1];
}

const youtubeFields = {
  "feed/entry/yt:videoId": "id",
  "feed/entry/yt:channelId": "channel",
  "feed/entry/title": "title",
  "feed/entry/published": "published",
  "feed/entry/media:group/media:description": "description",
} as const;

export function parseYouTubeFeed(xml: string): ChannelUpload[] {
  const parser = new SaxesParser();
  const path: string[] = [];
  const uploads: ChannelUpload[] = [];
  const channelId = videoChannels.youtube.channelId;
  let feedChannel = "";
  let entry: Partial<Record<(typeof youtubeFields)[keyof typeof youtubeFields], string>> = {};
  let shorts = false;

  parser.on("opentag", (tag) => {
    path.push(tag.name);
    const current = path.join("/");
    if (current === "feed/entry") {
      entry = {};
      shorts = false;
    }
    if (current === "feed/entry/link" && tag.attributes.rel === "alternate") {
      shorts = tag.attributes.href?.startsWith("https://www.youtube.com/shorts/") ?? false;
    }
  });

  const readText = (text: string) => {
    const current = path.join("/");
    if (current === "feed/yt:channelId") feedChannel += text;
    const field = youtubeFields[current as keyof typeof youtubeFields];
    if (field) entry[field] = (entry[field] ?? "") + text;
  };
  parser.on("text", readText);
  parser.on("cdata", readText);

  parser.on("closetag", () => {
    if (path.join("/") === "feed/entry") {
      const id = entry.id?.trim();
      const title = entry.title?.trim();
      const publishedAt = Date.parse(entry.published ?? "");
      if (id && /^[A-Za-z0-9_-]{11}$/.test(id) && title && entry.channel?.trim() === channelId && publishedAt >= videoSeriesStart) {
        uploads.push({
          id, title, publishedAt, shorts,
          thumbnail: `https://i.ytimg.com/vi/${id}/mqdefault.jpg`,
          guideHref: guideLink(entry.description),
        });
      }
    }
    path.pop();
  });

  parser.write(xml).close();
  if (![channelId, channelId.slice(2)].some((id) => id === feedChannel.trim())) {
    throw new Error("Unexpected YouTube channel feed");
  }
  return uploads;
}

type AparatResource = {
  type: string;
  id: string | number;
  attributes?: {
    uid?: string;
    title?: string;
    userid?: string | number;
    sdate_rss?: string;
    isHidden?: boolean;
    isReShare?: boolean;
    process?: string;
    medium_poster?: string;
    description?: string;
  };
};

export function parseAparatFeed(payload: unknown): ChannelUpload[] {
  const feed = payload as { data?: AparatResource[]; included?: AparatResource[] } | null;
  const userId = videoChannels.aparat.userId;
  if (feed?.data?.[0]?.type !== "Row" || !Array.isArray(feed.included) ||
      !feed.included.some((record) => record?.type === "channel" && String(record.id) === userId)) {
    throw new Error("Unexpected Aparat channel feed");
  }

  return feed.included.flatMap((record) => {
    const attributes = record?.attributes;
    if (record?.type !== "Video" || String(attributes?.userid) !== userId ||
        attributes?.isHidden !== false || attributes.process !== "done" || attributes.isReShare) return [];

    const { uid: id, title, sdate_rss: date, medium_poster: poster, description } = attributes;
    if (typeof id !== "string" || !/^[a-z0-9]+$/i.test(id) || typeof title !== "string" || !title.trim() ||
        typeof date !== "string" || !/^\d{4}-\d\d-\d\d \d\d:\d\d:\d\d$/.test(date)) return [];
    const publishedAt = Date.parse(date.replace(" ", "T") + "+03:30");
    if (!(publishedAt >= videoSeriesStart)) return [];
    const thumbnail = typeof poster === "string" && poster.startsWith("https://static.cdn.asset.aparat.com/avt/") ? poster : undefined;
    return [{ id, title: title.trim(), publishedAt, thumbnail, guideHref: guideLink(description) }];
  });
}

type PlatformUpload = ChannelUpload & { platform: VideoPlatform };

function watchLink(upload: PlatformUpload) {
  if (upload.platform === "aparat") return `https://www.aparat.com/v/${upload.id}`;
  return upload.shorts ? `https://www.youtube.com/shorts/${upload.id}` : `https://www.youtube.com/watch?v=${upload.id}`;
}

function libraryVideo(uploads: PlatformUpload[]) {
  const first = uploads[0];
  const launch = launchVideos.find((video) => uploads.some((upload) => video[upload.platform].id === upload.id));
  return {
    key: `${first.platform}:${first.id}`,
    title: first.title,
    thumbnail: launch?.cover ?? uploads.find((upload) => upload.thumbnail)?.thumbnail,
    guideHref: uploads.find((upload) => upload.guideHref)?.guideHref,
    publishedAt: Math.max(...uploads.map((upload) => upload.publishedAt)),
    links: Object.fromEntries(uploads.map((upload) => [upload.platform, watchLink(upload)])),
  };
}

const sameReleaseWindow = 7 * 24 * 60 * 60 * 1000;

export function mergeVideoUploads(channels: Record<VideoPlatform, ChannelUpload[]>): LibraryVideo[] {
  const byTitle = new Map<string, PlatformUpload[]>();

  for (const platform of videoPlatforms) {
    const unique = new Map(channels[platform].map((upload) => [upload.id, upload]));
    for (const upload of unique.values()) {
      const title = upload.title.normalize("NFKC").replace(/[يى]/g, "ی").replace(/ك/g, "ک").replace(/[\s\u200c\u200d\p{M}]+/gu, "").toLowerCase();
      const group = byTitle.get(title) ?? [];
      group.push({ ...upload, platform });
      byTitle.set(title, group);
    }
  }

  return Array.from(byTitle.values()).flatMap((uploads) => {
    const [first, second] = uploads;
    if (uploads.length === 2 && first.platform !== second.platform &&
        Math.abs(first.publishedAt - second.publishedAt) <= sameReleaseWindow) return [libraryVideo(uploads)];
    return uploads.map((upload) => libraryVideo([upload]));
  }).sort((a, b) => b.publishedAt - a.publishedAt).slice(0, 15);
}

const channelFeeds = {
  aparat: "https://www.aparat.com/api/fa/v1/user/video/last_videos_more/username/FutureMediaServices/page/1/perpage/15",
  youtube: `https://www.youtube.com/feeds/videos.xml?channel_id=${videoChannels.youtube.channelId}`,
};

const freshFor = 10 * 60 * 1000;
const retryAfter = 60 * 1000;
const keepLastSuccessFor = 24 * 60 * 60 * 1000;

type FeedSnapshot = { uploads: ChannelUpload[]; fetchedAt: number; refreshAfter: number };

async function readChannel(platform: VideoPlatform, cache: Cache | undefined): Promise<ChannelUpload[]> {
  const cacheKey = `https://futuremservices.ir/videos?channel-cache=${platform}`;
  const cached = await cache?.match(cacheKey)
    .then((hit) => hit?.json() as Promise<FeedSnapshot> | undefined)
    .catch(() => undefined);
  const now = Date.now();
  if (cached && now < cached.refreshAfter) return cached.uploads;

  let snapshot: FeedSnapshot;
  try {
    const response = await fetch(channelFeeds[platform], {
      cache: "no-store",
      redirect: "manual",
      signal: AbortSignal.timeout(4000),
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const uploads = platform === "youtube"
      ? parseYouTubeFeed(await response.text())
      : parseAparatFeed(await response.json());
    snapshot = { uploads, fetchedAt: now, refreshAfter: now + freshFor };
    console.info("Video feed refreshed", platform, uploads.length);
  } catch (error) {
    console.warn("Video feed unavailable", platform, error instanceof Error ? error.message : error);
    const fallback = launchVideos.map((video) => ({
      id: video[platform].id,
      title: video.title,
      publishedAt: Date.parse(video[platform].publishedAt),
      guideHref: video.guideHref,
    }));
    snapshot = {
      uploads: cached?.uploads ?? fallback,
      fetchedAt: cached?.fetchedAt ?? now,
      refreshAfter: now + retryAfter,
    };
  }

  const ttl = Math.max(1, Math.ceil((snapshot.fetchedAt + keepLastSuccessFor - now) / 1000));
  await cache?.put(cacheKey, Response.json(snapshot, {
    headers: { "Cache-Control": `public, max-age=${ttl}` },
  })).catch(() => undefined);
  return snapshot.uploads;
}

export async function getVideoLibrary(): Promise<LibraryVideo[]> {
  const cache = await globalThis.caches?.open("fms-video-library-v2").catch(() => undefined);
  const [aparat, youtube] = await Promise.all([
    readChannel("aparat", cache),
    readChannel("youtube", cache),
  ]);
  return mergeVideoUploads({ aparat, youtube });
}
