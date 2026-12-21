import localFont from "next/font/local";

const morabba = localFont({
  src: "./morabba/MorabbaVF.woff2",
  weight: "250 900",
  variable: "--font-morabba",
  display: "swap",
  adjustFontFallback: false,
});

const ravi = localFont({
  src: [
    { path: "./ravi/Ravi-Regular.woff2", weight: "400", style: "normal" },
    { path: "./ravi/Ravi-Medium.woff2", weight: "500", style: "normal" },
    { path: "./ravi/Ravi-SemiBold.woff2", weight: "600", style: "normal" },
    { path: "./ravi/Ravi-Bold.woff2", weight: "700", style: "normal" },
    { path: "./ravi/Ravi-ExtraBold.woff2", weight: "800", style: "normal" },
  ],
  variable: "--font-ravi",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

const studioLatin = localFont({
  src: "./dm-sans/DM-Sans-Latin.woff2",
  weight: "100 1000",
  variable: "--font-studio-latin",
  display: "swap",
  adjustFontFallback: false,
});

export const studioFontVariables = `${morabba.variable} ${ravi.variable} ${studioLatin.variable}`;
