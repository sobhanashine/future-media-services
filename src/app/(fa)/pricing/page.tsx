import { PlansPage } from "@/components/pages/PlansPage";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata("fa", "تعرفهٔ طراحی وب‌سایت، ادمینی اینستاگرام و پشتیبانی هوشمند | FMS", "مقایسهٔ هزینه و زمان تحویل سایت، تعرفه‌های ماهانهٔ اینستاگرام و سه پلن پشتیبانی هوشمند پایه، رشد و حرفه‌ای.", "/pricing");
export default function Page() { return <PlansPage locale="fa" />; }
