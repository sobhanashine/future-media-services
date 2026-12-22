import { describe, expect, it } from "vitest";
import { persianBlogPosts, relatedBlogPosts } from "./blog";

describe("Persian blog search snippets", () => {
  it("keeps article titles and descriptions concise for search results", () => {
    for (const post of persianBlogPosts) {
      if (post.slug.startsWith("instagram-")) expect(post.relatedServicePath).toBe("/services/instagram-management");
      expect(`${post.title} | FMS`.length).toBeLessThanOrEqual(60);
      expect(post.excerpt.length).toBeGreaterThanOrEqual(100);
      expect(post.excerpt.length).toBeLessThanOrEqual(160);
    }
  });

  it("returns at most three server-renderable guides for a service", () => {
    const webGuides = relatedBlogPosts("/services/web-development");
    const instagramGuides = relatedBlogPosts("/services/instagram-management");

    expect(webGuides).toHaveLength(3);
    expect(webGuides.map((post) => post.updatedAt)).toEqual(
      webGuides.map((post) => post.updatedAt).toSorted().toReversed(),
    );
    expect(instagramGuides.map((post) => post.slug)).toContain("instagram-content-calendar-guide");
    for (const post of [...webGuides, ...instagramGuides]) {
      expect(post.relatedServicePath).toMatch(/^\/services\//);
    }
  });
});
