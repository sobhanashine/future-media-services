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

    const revealSelector = "[data-reveal]:not([data-revealed])";
    const observeSections = (root: Element) => {
      if (root.matches(revealSelector)) observer.observe(root);
      root.querySelectorAll(revealSelector).forEach(element => observer.observe(element));
    };

    // Streamed content needs observation, but existing cards do not need to be scanned again.
    const mutations = new MutationObserver(records => {
      for (const record of records) {
        for (const node of record.addedNodes) {
          if (node instanceof Element) observeSections(node);
        }
      }
    });
    mutations.observe(main, { childList: true, subtree: true });
    observeSections(main);

    return () => {
      mutations.disconnect();
      observer.disconnect();
    };
  }, [pathname]);

  return null;
}
