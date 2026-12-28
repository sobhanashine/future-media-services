import Image from "next/image";
import monogram from "@/components/landing/art/fms-monogram.svg";

export function BrandIdentity({ compactOnMobile = false }: { compactOnMobile?: boolean }) {
  const logo = (
    <Image
      className="brand-logo"
      src="/images/fms-logo.svg"
      alt=""
      width={500}
      height={345}
      loading={compactOnMobile ? "eager" : "lazy"}
      unoptimized
    />
  );

  if (!compactOnMobile) return logo;

  return (
    <picture>
      <source media="(max-width: 809px)" srcSet={monogram.src} width={monogram.width} height={monogram.height} />
      {logo}
    </picture>
  );
}
