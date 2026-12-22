import Link from "next/link";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { formatNumber, type Locale } from "@/content/site";
import { yaldaOffer, yaldaOfferCopy } from "@/content/yalda-offer";
import s from "./YaldaOffer.module.css";

export function YaldaOffer({ locale, href }: { locale: Locale; href: string }) {
  const t = yaldaOfferCopy[locale];

  return (
    <Link href={href} className={s.offer} data-yalda-offer>
      <div className={s.copy}>
        <div className={s.meta}>
          <span className={s.title}>{t.title}</span>
          <time dateTime={yaldaOffer.validThrough}>{t.deadline}</time>
        </div>
        <span className={s.discount}>
          <strong className="price-number">{formatNumber(yaldaOffer.discountToman, locale, { useGrouping: true })}</strong>
          <span>{t.discountUnit}</span>
        </span>
        <span>{t.description}</span>
        <span className={s.action}>{t.cta}<ArrowIcon direction={href.startsWith("#") ? "down" : undefined} /></span>
      </div>
      <div className={s.visual} aria-hidden="true">
        <svg viewBox="0 0 116 96" fill="none" stroke="var(--ink)" strokeWidth="1.8" strokeLinejoin="round">
          <g transform="rotate(-16 49 53)">
            <path d="M37 24 31 8l13 6 6-12 5 12 13-6-5 16c43 19 23 71-12 67C8 95-1 35 37 24Z" fill="var(--illustration-red)" />
            <path d="M38 31Q26 34 22 47" stroke="white" strokeWidth="3" strokeLinecap="round" />
          </g>
          <path d="M47 61q0 34 33 32t32-32Z" fill="var(--illustration-pink)" />
          <ellipse cx="79" cy="61" rx="33" ry="17" fill="var(--paper)" />
          {[60,73,86,99].map((x,i) => <g key={x} fill="var(--illustration-red)" stroke="none">
            <circle cx={x} cy={i === 0 || i === 3 ? 57 : 54} r="4.3"/>
            <circle cx={x} cy={i === 0 || i === 3 ? 66 : 68} r="4.3"/>
          </g>)}
          <path d="m93 12 8-7m0 18 12-3m-12 16 8 6" stroke="var(--illustration-red)" strokeWidth="3"/>
        </svg>
      </div>
    </Link>
  );
}
