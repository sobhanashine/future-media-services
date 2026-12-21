import { PlansPage } from "@/components/pages/PlansPage";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata("it", "Prezzi per siti web, Instagram e assistenza AI | FMS", "Confronta costi, funzioni e tempi di consegna dei siti web e i canoni mensili per Instagram e assistenza clienti con AI.", "/pricing");

export default function Page() {
  return <PlansPage locale="it" />;
}
