"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import s from "./PlanFinder.module.css";

export function PlanFinderSwitch({ children }: { children: ReactNode }) {
  const fieldsetRef = useRef<HTMLFieldSetElement>(null);

  useLayoutEffect(() => {
    const fieldset = fieldsetRef.current;
    if (!fieldset) return;
    const options = Array.from(fieldset.querySelectorAll<HTMLInputElement>('input[type="radio"]'));
    const [defaultOption] = options;
    if (!defaultOption) return;

    const selectFromFragment = (scroll: boolean) => {
      const target = window.location.hash.slice(1);
      const match = options.find(option => option.getAttribute("aria-controls") === target);
      (match ?? defaultOption).checked = true;
      if (match && scroll) document.getElementById(target)?.scrollIntoView();
    };

    const onHashChange = () => selectFromFragment(true);
    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted) selectFromFragment(false);
    };
    selectFromFragment(true);
    window.addEventListener("hashchange", onHashChange);
    window.addEventListener("pageshow", onPageShow);
    return () => {
      window.removeEventListener("hashchange", onHashChange);
      window.removeEventListener("pageshow", onPageShow);
    };
  }, []);

  return <fieldset ref={fieldsetRef} className={s.serviceSwitch}>{children}</fieldset>;
}
