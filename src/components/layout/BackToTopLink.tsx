"use client";

import type { MouseEvent } from "react";

export function BackToTopLink({ label }: { label: string }) {
  function scrollToTop(event: MouseEvent<HTMLAnchorElement>) {
    if (
      event.defaultPrevented || event.button !== 0 ||
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) return;

    const target = document.getElementById("site-top");
    if (!target) return;

    event.preventDefault();
    if (window.location.hash !== event.currentTarget.hash) {
      window.history.pushState(null, "", event.currentTarget.hash);
    }
    target.focus({ preventScroll: true });
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <a href="#site-top" aria-label={label} onClick={scrollToTop}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M12 21V3m-7 7 7-7 7 7" />
      </svg>
    </a>
  );
}
