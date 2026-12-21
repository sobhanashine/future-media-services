import Image from "next/image";
import brandMark from "@/components/landing/art/studio-symbol.webp";

export function BrandIdentity() {
  return (
    <>
      <span className="brand-symbol" aria-hidden="true">
        <Image
          src={brandMark}
          alt=""
          className="brand-symbol__image"
          unoptimized
        />
      </span>
      <span className="brand-wordmark">FMS</span>
    </>
  );
}
