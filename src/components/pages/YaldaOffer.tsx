import Image from "next/image";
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
          <strong>{formatNumber(yaldaOffer.discountToman, locale, { useGrouping: true })}</strong>
          <span>{t.discountUnit}</span>
        </span>
        <span className={s.description}>{t.description}</span>
        <span className={s.action}>{t.cta}<ArrowIcon direction={href.startsWith("#") ? "down" : undefined} /></span>
      </div>
      <div className={s.visual} aria-hidden="true">
        <Image src="/images/services/yalda-offer.webp" alt="" fill sizes="(max-width: 520px) 30vw, 260px" unoptimized />
      </div>
    </Link>
  );
}
