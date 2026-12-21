"use client";

import Image from "next/image";
import { useId, useRef, useState } from "react";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import type { ProjectImages } from "@/content/projects";
import type { Locale } from "@/content/locales";
import s from "./ProjectViewer.module.css";

const labels = {
  fa: {
    open: "نمایش در سه اندازه", close: "بستن پیش‌نمایش", full: "اندازهٔ اصلی",
    devices: "انتخاب دستگاه", desktop: "دسکتاپ", tablet: "تبلت", mobile: "موبایل",
  },
  en: {
    open: "Preview on three screens", close: "Close preview", full: "Original size",
    devices: "Choose a device", desktop: "Desktop", tablet: "Tablet", mobile: "Mobile",
  },
  it: {
    open: "Vedi su tre schermi", close: "Chiudi anteprima", full: "Dimensioni originali",
    devices: "Scegli un dispositivo", desktop: "Computer", tablet: "Tablet", mobile: "Telefono",
  },
};

const devices = ["desktop", "tablet", "mobile"] as const;
type Device = typeof devices[number];
const icons = {
  desktop: "M3 4h18v13H3z M8 21h8m-4-4v4",
  tablet: "M5 2h14v20H5z M11 19h2",
  mobile: "M7 2h10v20H7z M11 19h2",
};

type Props = { locale: Locale; images: ProjectImages; title: string; domain: string };

export function ProjectViewer({ locale, images, title, domain }: Props) {
  const t = labels[locale];
  const dialog = useRef<HTMLDialogElement>(null);
  const id = useId();
  const [device, setDevice] = useState<Device>("desktop");
  const [opened, setOpened] = useState(false);

  return (
    <>
      <a href={images.desktop} className={s.open} aria-haspopup="dialog"
        onClick={event => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !dialog.current?.showModal) return;
          event.preventDefault();
          setDevice(window.matchMedia("(max-width: 600px)").matches ? "mobile" : "desktop");
          setOpened(true);
          dialog.current.showModal();
        }}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6" /></svg>
        {t.open}
      </a>
      <dialog ref={dialog} className={s.viewer} aria-labelledby={id}
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        <div className={s.layout}>
          <div className={s.bar}>
            <strong id={id}>{title}</strong>
            <fieldset className={s.devices} aria-label={t.devices}>
              {devices.map(key => (
                <label key={key}>
                  <input type="radio" name={id} value={key} checked={device === key} onChange={() => setDevice(key)} />
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d={icons[key]} /></svg>
                  {t[key]}
                </label>
              ))}
            </fieldset>
            <button type="button" className={s.close} aria-label={t.close} onClick={() => dialog.current?.close()}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14m0-14L5 19" /></svg>
            </button>
          </div>
          <div className={s.screen}>
            {opened && (
              <Image key={device} src={images[device]} alt={title + " — " + t[device]}
                fill unoptimized loading="eager" />
            )}
          </div>
          <div className={s.actions}>
            <bdi dir="ltr">{domain}</bdi>
            <a href={images[device]} target="_blank" rel="noreferrer">{t.full}<ArrowIcon /></a>
          </div>
        </div>
      </dialog>
    </>
  );
}
