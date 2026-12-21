import { ServicesPage } from "@/components/pages/ServicesPage";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata("en", "Web design, Instagram and smart support | Future Media Services", "Explore custom websites, online stores, Instagram content management and smart customer support. See our process, deliverables, project examples and pricing.", "/services");

export default function Page() {
  return <ServicesPage locale="en" />;
}
