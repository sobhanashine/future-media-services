import { afterEach, describe, expect, it, vi } from "vitest";
import { videoChannels } from "@/content/video-channels";
import { getVideoLibrary, mergeVideoUploads, parseAparatFeed, parseYouTubeFeed } from "./video-feeds";

const youtubeChannel = videoChannels.youtube.channelId;
const aparatUser = videoChannels.aparat.userId;
const title = "مقایسهٔ هزینهٔ دو پیش‌فاکتور";
const guide = "/blog/affordable-web-design-first-year-cost";

function youtubeEntry({
  id = "_3EZwCwiF7o", published = "2026-12-05T13:07:18Z", channel = youtubeChannel,
  name = title, urlPath = "watch?v=" + id,
}: { id?: string; published?: string; channel?: string; name?: string; urlPath?: string } = {}) {
  return `<entry>
    <yt:videoId>${id}</yt:videoId>
    <yt:channelId>${channel}</yt:channelId>
    <title>${name}</title>
    <link rel="alternate" href="https://www.youtube.com/${urlPath}" />
    <published>${published}</published>
    <media:group><media:description>راهنما https://futuremservices.ir${guide}</media:description></media:group>
  </entry>`;
}

function youtubeFeed(...entries: string[]) {
  return `<feed xmlns:yt="http://www.youtube.com/xml/schemas/2015" xmlns:media="http://search.yahoo.com/mrss/">
    <yt:channelId>${youtubeChannel.slice(2)}</yt:channelId>${entries.join("")}</feed>`;
}

function aparatVideo(attributes = {}) {
  return {
    type: "Video",
    attributes: {
      uid: "smkzjvk", title, sdate_rss: "2026-12-05 16:52:38", userid: aparatUser,
      process: "done", isHidden: false, description: `https://futuremservices.ir${guide}`,
      ...attributes,
    },
  };
}

function aparatFeed(...videos: ReturnType<typeof aparatVideo>[]) {
  return { data: [{ type: "Row" }], included: [...videos, { type: "channel", id: aparatUser }] };
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("FMS video feeds", () => {
  it("matches a release on both channels and shows only uploads from the series", () => {
    const youtube = parseYouTubeFeed(youtubeFeed(
      youtubeEntry(),
      youtubeEntry({ id: "ABCDEFGHI01", published: "2024-08-01T13:07:18Z" }),
      youtubeEntry({ id: "ABCDEFGHI02", channel: "another-channel" }),
    ));
    const aparat = parseAparatFeed(aparatFeed(
      aparatVideo({ title: "مقایسه هزینه دو پیش فاکتور" }),
      aparatVideo({ uid: "wrongchannel", userid: "999" }),
      aparatVideo({ uid: "stillprocessing", process: "waiting" }),
      aparatVideo({ uid: "hidden", isHidden: true }),
    ));

    expect(mergeVideoUploads({ youtube, aparat })).toMatchObject([{
      links: { youtube: "https://www.youtube.com/watch?v=_3EZwCwiF7o", aparat: "https://www.aparat.com/v/smkzjvk" },
      guideHref: guide,
    }]);
  });

  it("refreshes an expired snapshot and keeps the other channel available through a feed failure", async () => {
    const clock = vi.spyOn(Date, "now").mockReturnValue(Date.parse("2026-12-05T14:00:00Z"));
    const nextShort = "ABCDEFGHI01";
    let youtube = youtubeFeed(youtubeEntry());
    let aparatAvailable = true;
    const fetchMock = vi.fn(async (url: string) => {
      if (url.includes("youtube")) return new Response(youtube);
      return aparatAvailable ? Response.json(aparatFeed(aparatVideo())) : new Response(null, { status: 503 });
    });
    const snapshots = new Map<string, Response>();
    vi.stubGlobal("fetch", fetchMock);
    vi.stubGlobal("caches", {
      open: async () => ({
        match: async (key: string) => snapshots.get(key)?.clone(),
        put: async (key: string, response: Response) => { snapshots.set(key, response.clone()); },
      }),
    });
    vi.spyOn(console, "warn").mockImplementation(() => {});

    expect(await getVideoLibrary()).toHaveLength(1);
    youtube = youtubeFeed(youtubeEntry(), youtubeEntry({
      id: nextShort, name: "راهنمای تازه", urlPath: "shorts/" + nextShort,
      published: "2026-12-05T14:02:00Z",
    }));
    clock.mockReturnValue(Date.parse("2026-12-05T14:05:00Z"));
    expect(await getVideoLibrary()).toHaveLength(1);
    expect(fetchMock).toHaveBeenCalledTimes(2);

    aparatAvailable = false;
    clock.mockReturnValue(Date.parse("2026-12-05T14:11:00Z"));
    expect(await getVideoLibrary()).toMatchObject([
      { title: "راهنمای تازه", links: { youtube: "https://www.youtube.com/shorts/" + nextShort } },
      { links: { aparat: "https://www.aparat.com/v/smkzjvk", youtube: "https://www.youtube.com/watch?v=_3EZwCwiF7o" } },
    ]);
  });
});
