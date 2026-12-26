const cacheablePages = new Set(["/", "/services", "/pricing", "/services/instagram-management"]);
const maximumTtl = 600;
const browserCacheControl = "private, no-cache, no-store, max-age=0, must-revalidate";
const routerHeaders = ["rsc", "next-router-state-tree", "next-router-prefetch", "next-router-segment-prefetch", "next-url"];

type PageCache = Pick<Cache, "match" | "put">;

export function getPublicPageCachePolicy(request: Request, versionId: string | undefined, now: number) {
  if (request.method !== "GET" || !versionId) return null;

  const url = new URL(request.url);
  const path = url.pathname.replace(/^\/(?:en|it)(?=\/|$)/, "") || "/";
  if (url.search || !cacheablePages.has(path)) return null;
  if (request.headers.has("authorization") || request.headers.has("range")) return null;
  if (routerHeaders.some(name => request.headers.has(name))) return null;

  const accept = request.headers.get("accept");
  if (accept && !accept.includes("text/html") && !accept.includes("*/*")) return null;
  const destination = request.headers.get("sec-fetch-dest");
  if (destination && destination !== "document") return null;
  const cookie = request.headers.get("cookie");
  if (cookie && cookie.split(";").some(part => !/^\s*NEXT_LOCALE=(?:fa|en|it)\s*$/.test(part))) return null;

  const expiresAt = now + maximumTtl * 1000;
  url.searchParams.set("__fms_release", versionId);
  return { key: new Request(url, { method: "GET" }), expiresAt };
}

function withCacheHeaders(response: Response, status: "HIT" | "MISS", cacheControl?: string) {
  const headers = new Headers(response.headers);
  headers.set("X-FMS-Cache", status);
  if (cacheControl) headers.set("Cache-Control", cacheControl);
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}

export async function fetchCachedPublicPage(
  request: Request,
  versionId: string | undefined,
  cache: PageCache | undefined,
  waitUntil: (promise: Promise<unknown>) => void,
  render: () => Promise<Response>,
) {
  const policy = getPublicPageCachePolicy(request, versionId, Date.now());
  if (!policy || !cache) return render();

  const cached = await cache.match(policy.key).catch(() => undefined);
  if (cached) return withCacheHeaders(cached, "HIT", browserCacheControl);

  const response = await render();
  if (response.status !== 200 || !response.headers.get("content-type")?.includes("text/html") || response.headers.has("set-cookie") || response.headers.get("vary") === "*") return response;

  const ttl = Math.floor((policy.expiresAt - Date.now()) / 1000);
  if (ttl < 1) return response;

  const cacheResponse = withCacheHeaders(response.clone(), "MISS", `public, max-age=${ttl}`);
  waitUntil(cache.put(policy.key, cacheResponse).catch(() => undefined));
  return withCacheHeaders(response, "MISS");
}
