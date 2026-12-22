// The public ID belongs to the https://futuremservices.ir web stream.
// Automatic measurement is disabled in this stream. No calls before opt-in.
export const measurementId = "G-V1095S0Y46";
const origin = "https://futuremservices.ir";
const storageKey = "fms.analytics.v1";
const disableKey = `ga-disable-${measurementId}` as const;
const adsOff = { ad_storage: "denied", ad_personalization: "denied", ad_user_data: "denied" };
type Choice = "allow" | "deny" | "ask" | "off";
type EventName = "page_view" | "service_click" | "plan_view" | "phone_click" | "contact_open" | "generate_lead";
type TagWindow = Window & { dataLayer?: IArguments[]; [disableKey]?: boolean };
let sessionChoice: Choice | undefined;
let active = false;
let currentPage = "";
let lastReferrer = "";
let loaded = false;

export function preference(): Choice {
  if (location.origin !== origin || navigator.doNotTrack === "1" ||
      ("globalPrivacyControl" in navigator && navigator.globalPrivacyControl === true)) return "off";
  if (sessionChoice) return sessionChoice;
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved === "allow" || saved === "deny") return saved;
  } catch { /* Storage blocked. Keep any choice in this tab only. */ }
  return "ask";
}

export function choose(value: "allow" | "deny") {
  sessionChoice = value;
  try { localStorage.setItem(storageKey, value); } catch { /* session only */ }
  if (value === "deny") stopMeasurement();
  window.dispatchEvent(new Event("fms-preference"));
}

export function subscribe(callback: () => void) {
  function sync(e: StorageEvent) {
    if (e.key !== storageKey && e.key !== null) return;
    sessionChoice = undefined;
    if (preference() !== "allow") stopMeasurement();
    callback();
  }
  window.addEventListener("storage", sync);
  window.addEventListener("fms-preference", callback);
  return () => {
    window.removeEventListener("storage", sync);
    window.removeEventListener("fms-preference", callback);
  };
}

// gtag.js consumes an Arguments object in the data layer.
function tag(...commands: unknown[]) {
  if (!commands.length) return;
  const target = window as TagWindow;
  // eslint-disable-next-line prefer-rest-params
  (target.dataLayer ??= []).push(arguments);
}

function stopMeasurement() {
  active = false;
  currentPage = "";
  lastReferrer = "";
  (window as TagWindow)[disableKey] = true;
  if (loaded) tag("consent", "update", { ...adsOff, analytics_storage: "denied" });
  for (const part of document.cookie.split(";")) {
    const name = part.split("=")[0].trim();
    if (name !== "_ga" && name !== "_ga_" + measurementId.slice(2)) continue;
    for (const domain of ["", "; Domain=futuremservices.ir"]) {
      document.cookie = name + "=; Max-Age=0; Path=/" + domain;
    }
  }
}

function referrer() {
  try {
    const url = new URL(document.referrer);
    return /^https?:$/.test(url.protocol) ? url.origin + "/" : "";
  } catch { return ""; }
}

// Keep tagged campaigns out of the organic segment without forwarding raw parameters.
function campaign() {
  const params = new URLSearchParams(location.search);
  if (["gclid", "gbraid", "wbraid"].some(key => params.has(key))) {
    return { campaign_source: "google", campaign_medium: "cpc" };
  }
  if (!params.has("utm_source") && !params.has("utm_medium")) return {};
  const source = params.get("utm_source")?.toLowerCase() ?? "";
  const medium = params.get("utm_medium")?.toLowerCase() ?? "";
  return {
    campaign_source: ["google", "instagram", "telegram", "divar", "novinhub", "linkedin"].includes(source) ? source : "other",
    campaign_medium: ["social", "email", "referral", "cpc", "paid_social"].includes(medium) ? medium : "campaign",
  };
}

function service(path: string) {
  const match = path.match(/(?:^|\/services\/)(web-development|instagram-management|smart-support)(?:\/|$)/);
  return match?.[1] ?? (/^\/(?:en\/|it\/)?work\//.test(path) ? "web-development" : "general");
}

function context(element?: Element) {
  const plan = element?.closest("[data-plan]")?.getAttribute("data-plan") ?? "";
  const group = element?.closest("[data-kind], [data-service]");
  const kind = group?.getAttribute("data-kind") ?? group?.getAttribute("data-service");
  return {
    service: service(kind || location.pathname),
    placement: plan ? "plan" : element?.closest("footer") ? "footer" : element?.closest("header.site-header") ? "header" : "content",
    ...(/^[1-9]$/.test(plan) ? { plan_slot: plan } : {}),
  };
}

// Never pass form fields, link text, tel: targets, URL parameters or fragments.
function emit(name: EventName, element?: Element, destination?: string) {
  if (!active || currentPage !== origin + location.pathname || preference() !== "allow") return;
  tag("event", name, {
    send_to: measurementId,
    page_location: currentPage,
    page_referrer: lastReferrer,
    ...context(element),
    ...(destination ? { service: service(destination) } : {}),
  });
}

export function acceptedForm() {
  emit("generate_lead");
}

function onClick(event: MouseEvent) {
  const link = event.target instanceof Element && event.target.closest("a");
  if (!(link instanceof HTMLAnchorElement)) return;
  if (link.protocol === "tel:") emit("phone_click", link);
  else if (link.origin === origin) {
    if (/^\/(?:en\/|it\/)?contact\/?$/.test(link.pathname)) emit("contact_open", link);
    else if (link.pathname.includes("/services/") && link.pathname !== location.pathname) {
      emit("service_click", link, link.pathname);
    }
  }
}

export function watchPage() {
  if (preference() !== "allow") return;
  // Only public paths using the site's slug convention. Skip arbitrary URLs.
  const path = location.pathname;
  if (!/^\/(?:[a-z][a-z0-9-]*(?:\/[a-z][a-z0-9-]*)*\/?)?$/.test(path) || path.length > 180) return;
  const page = origin + path;
  const target = window as TagWindow;
  if (!active) {
    target[disableKey] = false;
    lastReferrer = referrer();
    tag("consent", loaded ? "update" : "default", { ...adsOff, analytics_storage: "granted" });
    if (!loaded) {
      // The web stream can start on the js command, before config is processed.
      // Set privacy and page defaults first, then send just the explicit page view.
      const defaults = {
        send_page_view: false, page_location: page, page_referrer: lastReferrer, ...campaign(),
        allow_google_signals: false, allow_ad_personalization_signals: false,
      };
      tag("set", { ...defaults });
      tag("js", new Date());
      tag("config", measurementId, defaults);
      const script = document.createElement("script");
      script.async = true;
      script.src = "https://www.googletagmanager.com/gtag/js?id=" + measurementId;
      document.head.appendChild(script);
      loaded = true;
    }
    active = true;
  }
  if (page !== currentPage) {
    if (currentPage) lastReferrer = currentPage;
    currentPage = page;
    tag("set", { page_location: currentPage, page_referrer: lastReferrer });
    emit("page_view", document.querySelector("[data-service]") ?? undefined);
  }
  document.addEventListener("click", onClick, true);
  const observer = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting || entry.intersectionRatio < 0.2) continue;
      emit("plan_view", entry.target);
      observer?.unobserve(entry.target);
    }
  }, { threshold: 0.2 });
  document.querySelectorAll("[data-plan]").forEach(plan => observer?.observe(plan));
  return () => {
    document.removeEventListener("click", onClick, true);
    observer?.disconnect();
  };
}
