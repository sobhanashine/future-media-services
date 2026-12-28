import Image from "next/image";

export function BrandIdentity() {
  return (
    <Image
      className="brand-logo"
      src="/images/fms-logo.svg"
      alt=""
      width={500}
      height={345}
      loading="eager"
      unoptimized
    />
  );
}
