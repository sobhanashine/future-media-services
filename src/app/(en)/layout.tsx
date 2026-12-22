import "../globals.css";
import "../studio.css";
import { studioFontVariables, studioLatinFont } from "../fonts/studio";
import { SiteFrame } from "@/components/layout/SiteFrame";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata(
  "en",
  "Future Media Services (FMS) | Web Design & Instagram",
  "Explore our website design, Instagram content management and smart customer support services. See client projects, compare plans and send an enquiry.",
);

export default function EnglishRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={studioFontVariables}>
      <head><link rel="preload" href={studioLatinFont} as="font" type="font/woff2" crossOrigin="anonymous" /></head>
      <body className="font-en studio-site"><SiteFrame locale="en">{children}</SiteFrame></body>
    </html>
  );
}
