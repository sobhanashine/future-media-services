// @vitest-environment jsdom
// @vitest-environment-options {"url":"https://futuremservices.ir/pricing?email=private%40example.org&gclid=secret#phone","referrer":"https://www.google.com/search?q=secret"}
import { afterEach, describe, expect, it, vi } from "vitest";
import { acceptedForm, choose, measurementId, preference, watchPage } from "./measurement";

const data = () => ((window as Window & { dataLayer?: IArguments[] }).dataLayer ?? []).map(row => Array.from(row));
const events = () => data().filter(row => row[0] === "event").map(row => row[1]);

afterEach(() => {
  vi.unstubAllGlobals();
  document.body.replaceChildren();
});

describe("FMS consent and acquisition", () => {
  it("does not load or send before permission or with an explicit browser opt-out", () => {
    expect(preference()).toBe("ask");
    expect(watchPage()).toBeUndefined();
    acceptedForm();
    expect(data()).toEqual([]);
    vi.stubGlobal("navigator", { globalPrivacyControl: true });
    expect(preference()).toBe("off");
    expect(watchPage()).toBeUndefined();
    choose("deny");
    expect(document.querySelector("script")).toBeNull();
    expect(data()).toEqual([]);
  });

  it("separates intent from accepted messages, sanitizes URLs, handles navigation and revocation", () => {
    document.body.innerHTML = '<div data-kind="smart-support"><div data-plan="2"><a href="tel:+123456789"><b>secret</b></a></div></div><a href="/contact#phone">Contact</a><a href="/services/web-development">Web</a>';
    document.addEventListener("click", event => event.preventDefault());
    let visible: IntersectionObserverCallback | undefined;
    vi.stubGlobal("IntersectionObserver", class {
      constructor(fn: IntersectionObserverCallback) { visible = fn; }
      observe() {}
      unobserve() {}
      disconnect() {}
    });
    choose("allow");
    watchPage()?.();
    const leave = watchPage();
    expect(data().slice(0, 4).map(row => row[0])).toEqual(["consent", "set", "js", "config"]);
    expect(data()[1][1]).toMatchObject({
      send_page_view: false, page_location: "https://futuremservices.ir/pricing",
      page_referrer: "https://www.google.com/", allow_google_signals: false,
    });
    expect(data().find(row => row[0] === "config")).toEqual(["config", measurementId, expect.objectContaining({
      send_page_view: false, campaign_source: "google", campaign_medium: "cpc", page_location: "https://futuremservices.ir/pricing", page_referrer: "https://www.google.com/",
    })]);
    expect(events()).toEqual(["page_view"]);
    const plan = document.querySelector("[data-plan]")!;
    visible?.([{ isIntersecting: true, intersectionRatio: 0.4, target: plan } as IntersectionObserverEntry], {} as IntersectionObserver);
    document.querySelector("b")!.click();
    expect(data().at(-1)?.[2]).toMatchObject({ service: "smart-support", plan_slot: "2", placement: "plan" });
    document.querySelectorAll("a")[1].click();
    document.querySelectorAll("a")[2].click();
    expect(events()).toEqual(["page_view", "plan_view", "phone_click", "contact_open", "service_click"]);
    expect(data().at(-1)?.[2]).toMatchObject({ service: "web-development" });
    leave?.();
    history.pushState({}, "", "/it/contact?email=private#message");
    const cleanup = watchPage();
    acceptedForm();
    expect(events().slice(-2)).toEqual(["page_view", "generate_lead"]);
    expect(JSON.stringify(data())).not.toMatch(/secret|123456789|private|#message|#phone|\?/);
    expect(document.querySelectorAll("script")).toHaveLength(1);
    document.cookie = "_ga=test; Path=/";
    choose("deny");
    const before = data().length;
    acceptedForm();
    document.querySelector("b")!.click();
    expect(data()).toHaveLength(before);
    expect(document.cookie).not.toContain("_ga=");
    cleanup?.();
  });
});
