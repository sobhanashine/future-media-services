"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { localePath, type Locale } from "@/content/locales";
import { choose, preference, subscribe, watchPage } from "@/lib/measurement";
import s from "./AnalyticsControls.module.css";

const labels = {
  fa: {
    settings: "تنظیمات آمار بازدید", accept: "موافقم", decline: "بدون آمار", details: "حریم خصوصی",
    text: "اجازه می‌دهید با کوکی‌های Google Analytics بررسی کنیم بازدیدکننده‌ها بعد از دیدن کدام صفحات و پلن‌ها روی شماره می‌زنند یا فرم می‌فرستند؟",
  },
  en: {
    settings: "Analytics settings", accept: "Allow", decline: "Decline", details: "Privacy",
    text: "May we use Google Analytics cookies to see which pages and plans lead to phone clicks or form submissions?",
  },
  it: {
    settings: "Preferenze statistiche", accept: "Accetto", decline: "Rifiuto", details: "Privacy",
    text: "Possiamo usare i cookie di Google Analytics per capire quali pagine e piani portano a clic sul telefono o all’invio del modulo?",
  },
};

export function AnalyticsControls({ locale }: { locale: Locale }) {
  const path = usePathname();
  const choice = useSyncExternalStore(subscribe, preference, () => "off");
  const [editing, setEditing] = useState(false);
  const t = labels[locale];
  useEffect(() => {
    if (choice === "allow") return watchPage();
  }, [choice, path]);
  if (choice === "off") return null;
  const open = choice === "ask" || editing;
  function save(value: "deny" | "allow") {
    choose(value);
    setEditing(false);
  }
  return (
    <>
      <button className={s.settings} type="button" onClick={() => setEditing(true)} aria-expanded={open}>{t.settings}</button>
      {open && (
        <aside className={s.panel} aria-label={t.settings}>
          <p>{t.text} <a href={localePath(locale, "/privacy") + "#policy-4"}>{t.details}</a></p>
          <div>
            <button type="button" onClick={() => save("allow")}>{t.accept}</button>
            <button type="button" onClick={() => save("deny")}>{t.decline}</button>
          </div>
        </aside>
      )}
    </>
  );
}
