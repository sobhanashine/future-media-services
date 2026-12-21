import Image from "next/image";
import type { Locale } from "@/content/site";
import { landingCopy } from "@/content/landing";
import ofoq from "./art/ofoq-signature.webp";
import simone from "./art/simone-signature.webp";
import s from "./Landing.module.css";

const strokes = {
  web: "M3 5h18v14H3z M3 9h18 M7 7h.01 M10 7h.01",
  store: "M4 10v11h16V10 M3 10l2-7h14l2 7 M3 10q2 4 5 0 2 4 4 0 2 4 4 0 3 4 5 0 M9 21v-6h6v6",
  person: "M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0 M4 21v-2a8 6 0 0 1 16 0v2",
  layers: "m12 3 10 5-10 5L2 8z M3 12l9 5 9-5 M3 16l9 5 9-5",
  pen: "m4 20 4-1 12-12-3-3L5 16z M14 7l3 3",
  play: "M4 4h16v16H4z M10 8l6 4-6 4z",
  handset: "M5 3h3l2 5-2.5 2a14 14 0 0 0 6.5 6.5L16 14l5 2v3a2 2 0 0 1-2 2A18 18 0 0 1 3 5a2 2 0 0 1 2-2z",
  mail: "M3 5h18v14H3z M3 6l9 7 9-7",
  phone: "M7 2h10a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1z M10 18h4",
  globe: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0 M3 12h18 M12 3c5 4 5 14 0 18-5-4-5-14 0-18z",
  meter: "M3 17a9 9 0 1 1 18 0 M12 15l5-6 M4 17h16",
  check: "m5 12 4 4L19 6",
  share: "M13 4h7v7 M20 4 9 15 M10 5H4v15h15v-6",
  code: "m8 7-5 5 5 5 M16 7l5 5-5 5 M14 4l-4 16",
  support: "M3 13v-2a9 9 0 0 1 18 0v5q0 5-6 5h-3 M3 11h4v7H5a2 2 0 0 1-2-2Zm18 0h-4v7h2a2 2 0 0 0 2-2Z",
  chat: "M3 4h18v13H9l-6 4z M7 9h10 M7 12h6",
} as const;
export type StudioIcon = keyof typeof strokes;

export const serviceIcons = ["web", "layers", "support"] as const;

export function Icon({ name }: { name: StudioIcon }) {
  return <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d={strokes[name]} /></svg>;
}

export function BrandReel({ locale }: { locale: Locale }) {
  const marks = (
    <>
      <Image className={s.ofoqMark} src={ofoq} width={90} height={28} alt="" />
      <span className={s.ermetes}>ERMETES</span>
      <Image className={s.simoneMark} src={simone} width={99} height={27} alt="" />
      <span className={s.nafis}>Nafis Teb</span>
      <span className={s.karats}>KARATS</span>
    </>
  );
  return (
    <div className={s.brandReel}>
      <p>{landingCopy[locale].clients}</p>
      <div className={s.marks} role="img" aria-label="OFOQ, ERMETES, Simone Food, Nafis Teb, Karats" dir="ltr">
        {marks}
      </div>
    </div>
  );
}
