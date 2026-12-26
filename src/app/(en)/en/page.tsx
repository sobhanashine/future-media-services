import type { Metadata } from "next";
import { HomePage } from "@/components/pages/HomePage";

export const metadata: Metadata = {
  robots: { index: false, follow: true },
};

export default function Page() {
  return <HomePage locale="en" />;
}
