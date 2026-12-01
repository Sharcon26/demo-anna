"use client";

import { clinic, services } from "@/lib/content";
import { getCopy } from "@/lib/copy";
import type { Locale } from "@/lib/locale";
import { useState } from "react";

export function BookForm({ locale, service }: { locale: Locale; service?: string }) {
  const t = getCopy(locale);
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="sheet">
        <h2 className="display text-4xl italic">{t.book.successTitle}</h2>
        <p className="mt-4 max-w-md text-sm leading-6 text-warm">{t.book.successBody}</p>
        <a href={clinic.phoneHref} className="mt-6 inline-block text-2xl">
          {clinic.phone}
        </a>
        <button type="button" className="link-quiet mt-6 block" onClick={() => setSent(false)}>
          {t.book.again}
        </button>
      </div>
    );
  }

  return (
    <form
      className="sheet grid gap-5"
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        if (String(data.get("company") || "")) return;
        setSent(true);
      }}
    >
      <label className="grid gap-2 text-sm text-warm">
        {t.book.name}
        <input required name="name" autoComplete="name" className="field" />
      </label>
      <div className="grid gap-5 md:grid-cols-2">
        <label className="grid gap-2 text-sm text-warm">
          {t.book.phone}
          <input required name="phone" autoComplete="tel" inputMode="tel" className="field" />
        </label>
        <label className="grid gap-2 text-sm text-warm">
          {t.book.email}
          <input required type="email" name="email" autoComplete="email" className="field" />
        </label>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <label className="grid gap-2 text-sm text-warm">
          {t.book.language}
          <select name="language" defaultValue={locale} className="field">
            <option value="en">English</option>
            <option value="ru">Русский</option>
            <option value="es">Español</option>
          </select>
        </label>
        <label className="grid gap-2 text-sm text-warm">
          {t.book.service}
          <select name="service" defaultValue={service ?? ""} className="field">
            <option value="">{t.book.any}</option>
            {services.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.name[locale]}
              </option>
            ))}
          </select>
        </label>
      </div>
      <label className="hidden" aria-hidden="true">
        Company
        <input name="company" tabIndex={-1} autoComplete="off" />
      </label>
      <label className="flex items-start gap-3 text-sm leading-6">
        <input required type="checkbox" name="consent" className="mt-1" />
        {t.book.consent}
      </label>
      <p className="text-xs leading-5 text-warm">{t.book.note}</p>
      <button type="submit" className="btn w-fit">
        {t.book.send}
      </button>
    </form>
  );
}
