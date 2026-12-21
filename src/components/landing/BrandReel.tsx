import Image from "next/image";
import { landingCopy } from "@/content/landing";
import { findProject } from "@/content/projects";
import type { Locale } from "@/content/site";
import ofoq from "./art/ofoq-signature.webp";
import simone from "./art/simone-signature.webp";
import s from "./Landing.module.css";

export function BrandReel({ locale }: { locale: Locale }) {
  const brands = [
    { slug: "ofoq", name: "OFOQ", logo: <Image className={s.ofoqMark} src={ofoq} width={90} height={28} alt="" /> },
    { slug: "ermetes", name: "ERMETES", logo: <span className={s.ermetes}>ERMETES</span> },
    { slug: "simone-food", name: "Simone Food", logo: <Image className={s.simoneMark} src={simone} width={99} height={27} alt="" /> },
    { slug: "nafis-teb", name: "Nafis Teb", logo: <span className={s.nafis}>Nafis Teb</span> },
    { slug: "karats-diamond", name: "Karats", logo: <span className={s.karats}>KARATS</span> },
  ];
  const label = landingCopy[locale].clients;

  return (
    <div className={s.brandReel}>
      <p>{label}</p>
      <div className={s.marks} role="group" aria-label={label} dir="ltr">
        {brands.map(({ slug, name, logo }) => {
          const project = findProject(slug);
          if (!project?.available) return <span key={slug}>{logo}</span>;
          return (
            <a key={slug} href={project.url} target="_blank" rel="noopener noreferrer" aria-label={name}>
              {logo}
            </a>
          );
        })}
      </div>
    </div>
  );
}
