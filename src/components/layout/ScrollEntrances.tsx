"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function ScrollEntrances() {
  const pathname = usePathname();

  useEffect(() => {
    const main = document.getElementById("main-content");
    if (!main || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.setAttribute("data-revealed", "");
        observer.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px 24px 0px", threshold: 0.05 });

    const observeSections = () => {
      main.querySelectorAll("[data-reveal]:not([data-revealed])").forEach(element => observer.observe(element));
    };

    // The page can stream in after navigation. Content is visible even before observation.
    const mutations = new MutationObserver(observeSections);
    mutations.observe(main, { childList: true, subtree: true });
    observeSections();

    return () => {
      mutations.disconnect();
      observer.disconnect();
    };
  }, [pathname]);

  return null;
}
