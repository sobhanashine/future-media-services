import { PlansPage } from "@/components/pages/PlansPage";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata("fa", "تعرفهٔ طراحی وب‌سایت، ادمینی اینستاگرام و پشتیبانی هوشمند | FMS", "مقایسهٔ هزینه و زمان تحویل سایت، تعرفه‌های ماهانهٔ اینستاگرام و چهار پلن پشتیبانی هوشمند از آزمایشی تا حرفه‌ای.", "/pricing");
export default function Page() { return <PlansPage locale="fa" />; }
