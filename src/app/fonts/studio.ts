import localFont from "next/font/local";
import "./studio-faces.css";

const morabba = localFont({
  src: "./morabba/MorabbaVF.woff2",
  weight: "250 900",
  variable: "--font-morabba",
  display: "swap",
  adjustFontFallback: false,
});

// Match the preload to the primary body font for each locale. Each URL is
// fingerprinted so the browser can reuse exactly the same file across pages.
export const raviRegularFont = "/fonts/studio/Ravi-Regular.439e39ea1a.woff2";
export const studioLatinFont = "/fonts/studio/DM-Sans-Latin.9fea608a94.woff2";
export const studioFontVariables = morabba.variable;
