import { PlansPage } from "@/components/pages/PlansPage";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata("en", "Website, Instagram and smart support pricing | FMS", "Compare delivery times, scope and prices for personal websites, corporate sites, online stores, Instagram management and smart support.", "/pricing");
export default function Page() { return <PlansPage locale="en" />; }
