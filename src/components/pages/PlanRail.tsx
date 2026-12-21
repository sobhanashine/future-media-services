"use client";

import { useId, useRef, useState, type ReactNode } from "react";

type Props = {
  names: string[];
  hint: string;
  labelledBy?: string;
  children: ReactNode;
};

// Keep every price and CTA server-rendered. Native scroll snap also works without JS.
export function PlanRail({ names, hint, labelledBy, children }: Props) {
  const rail = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState(0);
  const id = useId();
  const hintId = id + "-hint";

  function select(index: number) {
    const row = rail.current;
    const card = row?.children[index];
    if (!row || !card) return;
    const bounds = row.getBoundingClientRect();
    const target = card.getBoundingClientRect();
    const edge = getComputedStyle(row).direction === "rtl" ? "right" : "left";
    row.scrollBy({ left: target[edge] - bounds[edge] });
  }

  function sync() {
    const row = rail.current;
    if (!row?.clientWidth || row.scrollWidth <= row.clientWidth) return;
    const center = row.getBoundingClientRect().left + row.clientWidth / 2;
    const index = Array.from(row.children).findIndex(card => {
      const bounds = card.getBoundingClientRect();
      return bounds.left <= center && bounds.right >= center;
    });
    if (index >= 0) setSelected(index);
  }

  return (
    <>
      <p className="pricing-plans__hint" id={hintId}><span aria-hidden="true">↔</span>{hint}</p>
      <div className="plan-picker" role="group" aria-labelledby={labelledBy}>
        {names.map((name, index) => (
          <button type="button" key={name} onClick={() => select(index)} aria-pressed={index === selected} aria-controls={id}>
            {name}
          </button>
        ))}
      </div>
      <div className="pricing-plans pricing-plans--carousel" role="group" aria-labelledby={labelledBy}
        aria-describedby={hintId} id={id} ref={rail} onScroll={sync}>
        {children}
      </div>
    </>
  );
}
