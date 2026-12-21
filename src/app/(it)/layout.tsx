import "../globals.css";
import "../studio.css";
import { studioFontVariables } from "../fonts/studio";
import { SiteFrame } from "@/components/layout/SiteFrame";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata(
  "it",
  "Siti web e contenuti Instagram | Future Media Services",
  "Progettiamo siti web ed e-commerce, gestiamo Instagram e offriamo assistenza intelligente ai clienti. Scopri i progetti e confronta i piani.",
);

export default function ItalianRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it" dir="ltr" className={studioFontVariables}>
      <body className="font-it studio-site"><SiteFrame locale="it">{children}</SiteFrame></body>
    </html>
  );
}
