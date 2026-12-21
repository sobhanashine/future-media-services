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

type Slide = { name: string; artwork: ReactNode; caption: ReactNode; preview: ReactNode };

export function ProjectShowcase({ locale, slides }: { locale: Locale; slides: Slide[] }) {
  const track = useRef<HTMLDivElement>(null);
  const id = useId();
  const [current, setCurrent] = useState(0);
  const [previous, next, choose] = controls[locale];
  const direction = locale === "fa" ? -1 : 1;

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
      <div
        id={id}
        className={s.track}
        ref={track}
        tabIndex={0}
        role="group"
        aria-label={slides[current].name}
        onKeyDown={navigate}
        onScroll={event => {
          const rail = event.currentTarget;
          const index = Math.round(Math.abs(rail.scrollLeft) / rail.clientWidth);
          if (slides[index]) setCurrent(index);
        }}
      >
        {slides.map(({ name, artwork }) => <div key={name} className={s.slide}>{artwork}</div>)}
      </div>
      <figcaption className={s.caption}>
        <div aria-live="polite" aria-atomic="true">{slides[current].caption}</div>
        <div className={s.controls} role="group" aria-label={choose}>
          <button type="button" className={s.step} aria-label={previous} aria-controls={id} onClick={() => show(current - 1)}>
            <ArrowIcon direction="left" />
          </button>
          {slides.map(({ name, preview }, index) => (
            <button type="button" key={name} className={s.thumbnail}
              aria-pressed={current === index} aria-label={name} aria-controls={id} onClick={() => show(index)}>
              {preview}
            </button>
          ))}
          <button type="button" className={s.step} aria-label={next} aria-controls={id} onClick={() => show(current + 1)}>
            <ArrowIcon direction="right" />
          </button>
        </div>
      </figcaption>
    </figure>
  );
}
