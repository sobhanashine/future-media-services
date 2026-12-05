export const videoPlatforms = ["aparat", "youtube"] as const;
export type VideoPlatform = (typeof videoPlatforms)[number];

export const videoChannels = {
  aparat: {
    label: "آپارات",
    url: "https://www.aparat.com/FutureMediaServices",
    userId: "45025356",
  },
  youtube: {
    label: "یوتیوب",
    url: "https://www.youtube.com/@FutureMediaServices",
    channelId: "UC2P22ljbxHuxqmwQo3x6iew",
  },
} as const;

export const videoSeriesStart = Date.parse("2026-12-05T00:00:00+03:30");

export const launchVideos = [
  {
    title: "هزینهٔ طراحی سایت؛ چطور دو پیش‌فاکتور را مقایسه کنیم؟",
    cover: "/images/video-covers/website-quotes.jpg",
    guideHref: "/blog/affordable-web-design-first-year-cost",
    aparat: { id: "smkzjvk", publishedAt: "2026-12-05T16:52:38+03:30" },
    youtube: { id: "_3EZwCwiF7o", publishedAt: "2026-12-05T13:07:18Z" },
  },
  {
    title: "تست خرید با موبایل؛ از صفحهٔ محصول تا سبد",
    cover: "/images/video-covers/mobile-shopping.jpg",
    guideHref: "/blog/ecommerce-product-page-content-qa-guide",
    aparat: { id: "ayfn62u", publishedAt: "2026-12-05T16:47:38+03:30" },
    youtube: { id: "pYsADTJMvOM", publishedAt: "2026-12-05T13:01:10Z" },
  },
] as const;
