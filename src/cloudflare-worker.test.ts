import { afterEach, describe, expect, it, vi } from "vitest";
import { getCanonicalRedirectResponse } from "../cloudflare-worker";
import { fetchCachedPublicPage, getPublicPageCachePolicy } from "../worker/public-page-cache";

describe("Cloudflare canonical URL redirects", () => {
  it("upgrades HTTP and removes a trailing slash in one redirect", () => {
    const response = getCanonicalRedirectResponse(
      new Request("http://futuremservices.ir/blog/?utm_source=search"),
    );

    expect(response?.status).toBe(308);
    expect(response?.headers.get("location")).toBe(
      "https://futuremservices.ir/blog?utm_source=search",
    );
  });

  it("leaves the canonical HTTPS URL unchanged", () => {
    const response = getCanonicalRedirectResponse(new Request("https://futuremservices.ir/blog"));

    expect(response).toBeNull();
  });

  it("preserves the existing Persian locale alias behavior", () => {
    const response = getCanonicalRedirectResponse(new Request("https://futuremservices.ir/fa/"));

    expect(response).toBeNull();
  });
});

describe("public document caching", () => {
  const now = 1_800_000_000_000;
  const documentRequest = (path = "/", headers: Record<string, string> = {}) =>
    new Request(`https://futuremservices.ir${path}`, { headers: { accept: "text/html", ...headers } });

  afterEach(() => vi.restoreAllMocks());

  it("isolates releases and locales with a ten-minute cache lifetime", () => {
    const request = documentRequest();
    const policy = getPublicPageCachePolicy(request, "version-a", now)!;
    expect(policy.expiresAt).toBe(now + 600_000);
    expect(getPublicPageCachePolicy(request, "version-b", now)?.key.url).not.toBe(policy.key.url);
    expect(getPublicPageCachePolicy(documentRequest("/en"), "version-a", now)?.key.url).not.toBe(policy.key.url);
    expect(getPublicPageCachePolicy(documentRequest("/it/pricing"), "version-a", now)).not.toBeNull();
  });

  it("bypasses API traffic, RSC prefetches, queries and requests with private credentials", () => {
    for (const request of [
      documentRequest("/api/contact"),
      documentRequest("/pricing?utm_source=campaign"),
      documentRequest("/services", { rsc: "1" }),
      documentRequest("/", { "next-router-prefetch": "1" }),
      documentRequest("/", { accept: "application/json" }),
      documentRequest("/", { authorization: "Bearer example" }),
      documentRequest("/", { cookie: "session=example" }),
      new Request("https://futuremservices.ir/", { method: "POST" }),
    ]) expect(getPublicPageCachePolicy(request, "version-a", now)).toBeNull();

    expect(getPublicPageCachePolicy(documentRequest("/", { cookie: "NEXT_LOCALE=fa" }), "version-a", now)).not.toBeNull();
    expect(getPublicPageCachePolicy(documentRequest(), undefined, now)).toBeNull();
  });

  it("uses the edge cache without making the customer's browser retain expired pricing", async () => {
    vi.spyOn(Date, "now").mockReturnValue(now);
    const stored = new Map<string, Response>();
    const cache = {
      match: vi.fn(async (request: RequestInfo | URL) => stored.get(new Request(request).url)?.clone()),
      put: vi.fn(async (request: RequestInfo | URL, response: Response) => {
        stored.set(new Request(request).url, response);
      }),
    };
    const pending: Promise<unknown>[] = [];
    const waitUntil = (task: Promise<unknown>) => { pending.push(task); };
    const render = vi.fn(async () => new Response("Regular price", {
      headers: { "content-type": "text/html; charset=utf-8", "cache-control": "private, no-store" },
    }));

    const request = documentRequest();
    const first = await fetchCachedPublicPage(request, "version-a", cache, waitUntil, render);
    await Promise.all(pending);
    expect(first.headers.get("X-FMS-Cache")).toBe("MISS");
    expect(first.headers.get("Cache-Control")).toBe("private, no-store");
    expect(await first.text()).toBe("Regular price");
    expect([...stored.values()][0].headers.get("Cache-Control")).toBe("public, max-age=600");

    const second = await fetchCachedPublicPage(request, "version-a", cache, waitUntil, render);
    expect(second.headers.get("X-FMS-Cache")).toBe("HIT");
    expect(second.headers.get("Cache-Control")).toContain("no-store");
    expect(await second.text()).toBe("Regular price");
    expect(render).toHaveBeenCalledTimes(1);

    const updated = await fetchCachedPublicPage(request, "version-b", cache, waitUntil, render);
    expect(updated.headers.get("X-FMS-Cache")).toBe("MISS");
    expect(render).toHaveBeenCalledTimes(2);
    await Promise.all(pending);
  });

  it("never stores HTML that establishes a session or takes longer to render than the cache lifetime", async () => {
    const clock = vi.spyOn(Date, "now").mockReturnValue(now);
    const cache = { match: vi.fn(async () => undefined), put: vi.fn(async () => {}) };
    const renderSession = async () => new Response("personal document", {
      headers: { "content-type": "text/html", "set-cookie": "session=example; Path=/" },
    });
    await fetchCachedPublicPage(documentRequest(), "version-a", cache, () => {}, renderSession);
    await fetchCachedPublicPage(documentRequest(), "version-a", cache, () => {}, async () => {
      clock.mockReturnValue(now + 600_000);
      return new Response("slow page", { headers: { "content-type": "text/html" } });
    });
    expect(cache.put).not.toHaveBeenCalled();
  });
});
