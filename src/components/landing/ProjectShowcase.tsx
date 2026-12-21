"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import type { Locale } from "@/content/locales";
import s from "./Landing.module.css";

const controls = {
  fa: ["نمونه‌کار قبلی", "نمونه‌کار بعدی", "انتخاب نمونه‌کار"],
  en: ["Previous project", "Next project", "Choose a project"],
  it: ["Progetto precedente", "Progetto successivo", "Scegli un progetto"],
};

export type ShowcaseSlide = {
  name: string;
  option: string;
  category: string;
  description: string;
  artwork: ReactNode;
  preview: ReactNode;
  actions: ReactNode;
};

export function ProjectShowcase({ locale, slides }: { locale: Locale; slides: ShowcaseSlide[] }) {
  const track = useRef<HTMLDivElement>(null);
  const id = useId();
  const [current, setCurrent] = useState(0);
  const [previous, next, choose] = controls[locale];
  const direction = locale === "fa" ? -1 : 1;
  const active = slides[current];

  function show(index: number) {
    const rail = track.current;
    if (!rail) return;
    const target = (index + slides.length) % slides.length;
    // Skip intermediate captions when wrapping or choosing a non-adjacent item.
    rail.scrollTo({
      left: direction * target * rail.clientWidth,
      behavior: Math.abs(target - current) > 1 ? "instant" : "auto",
    });
  }

  function navigate(event: KeyboardEvent<HTMLDivElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    switch (event.key) {
      case "Home": show(0); break;
      case "End": show(slides.length - 1); break;
      case "ArrowRight": show(current + direction); break;
      case "ArrowLeft": show(current - direction); break;
      default: return;
    }
    event.preventDefault();
  }

  return (
    <figure className={s.showcase} data-reveal>
      <div className={s.controls} role="group" aria-label={choose}>
        <button type="button" className={s.step} aria-label={previous} aria-controls={id} onClick={() => show(current - 1)}>
          <ArrowIcon direction="left" />
        </button>
        <div className={s.showcaseOptions}>
          {slides.map(({ name, option, preview }, index) => (
            <button type="button" key={name} className={s.thumbnail}
              aria-pressed={current === index} aria-controls={id} onClick={() => show(index)}>
              <span className={s.thumbnailImage}>{preview}</span>
              <span>{option}</span>
            </button>
          ))}
        </div>
        <button type="button" className={s.step} aria-label={next} aria-controls={id} onClick={() => show(current + 1)}>
          <ArrowIcon direction="right" />
        </button>
      </div>
      <div
        id={id}
        className={s.track}
        ref={track}
        tabIndex={0}
        role="group"
        aria-label={active.name}
        onKeyDown={navigate}
        onScroll={event => {
          const rail = event.currentTarget;
          const index = Math.round(Math.abs(rail.scrollLeft) / rail.clientWidth);
          if (slides[index]) setCurrent(index);
        }}
      >
        {slides.map(({ name, artwork }) => <div key={name} className={s.slide}>{artwork}</div>)}
      </div>
      <figcaption className={s.caption} aria-live="polite" aria-atomic="true">
        <div className={s.showcaseCopy}>
          <p className={s.projectType}>{active.category}</p>
          <h3>{active.name}</h3>
          <p className={s.projectDescription}>{active.description}</p>
        </div>
        <div className={s.showcaseActions}>{active.actions}</div>
      </figcaption>
    </figure>
  );
}
