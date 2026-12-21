import { ServicesPage } from "@/components/pages/ServicesPage";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata("it", "Siti web, Instagram e assistenza AI | FMS", "Siti aziendali, e-commerce, siti personali, gestione dei contenuti Instagram e assistenza clienti con AI. Scopri servizi, esempi di progetto e tariffe.", "/services");

export default function Page() {
  return <ServicesPage locale="it" />;
}
