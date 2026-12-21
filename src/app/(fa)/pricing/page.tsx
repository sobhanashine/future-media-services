import { PlansPage } from "@/components/pages/PlansPage";
import { persianSeoMetadata } from "@/content/seo";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata("fa", persianSeoMetadata.pricing.title, persianSeoMetadata.pricing.description, "/pricing");
export default function Page() { return <PlansPage locale="fa" />; }
