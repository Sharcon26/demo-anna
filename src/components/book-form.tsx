"use client";

import { FieldSelect } from "@/components/field-select";
import { clinic, services } from "@/lib/content";
import { getCopy } from "@/lib/copy";
import type { Locale } from "@/lib/locale";
import { useState } from "react";

export function BookForm({
  locale,
  service,
  variant = "page",
}: {
  locale: Locale;
  service?: string;
  variant?: "page" | "modal";
}) {
  const t = getCopy(locale);
  const [sent, setSent] = useState(false);
  const modal = variant === "modal";

  if (sent) {
    return (
      <div className={modal ? "book-success" : "sheet"}>
        <h2 className={`display ${modal ? "book-success-title" : "text-4xl italic"}`}>{t.book.successTitle}</h2>
        <p className={modal ? "book-success-body" : "mt-4 max-w-md text-sm leading-6 text-warm"}>{t.book.successBody}</p>
        <a href={clinic.phoneHref} className={modal ? "book-success-phone" : "mt-6 inline-block text-2xl"}>
          {clinic.phone}
        </a>
        <button type="button" className={modal ? "book-dismiss" : "link-quiet mt-6 block"} onClick={() => setSent(false)}>
          {t.book.again}
        </button>
      </div>
    );
  }

  return (
    <form
      className={modal ? "book-form" : "sheet grid gap-5"}
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        if (String(data.get("company") || "")) return;
        setSent(true);
      }}
    >
      <label className={modal ? "book-label" : "grid gap-2 text-sm text-warm"}>
        <span>
          {t.book.name}
          {modal ? <em>*</em> : null}
        </span>
        <input required name="name" autoComplete="name" className="field" placeholder={modal ? t.book.nameHint : undefined} />
      </label>

      <div className={modal ? "book-form-row" : "grid gap-5 md:grid-cols-2"}>
        <label className={modal ? "book-label" : "grid gap-2 text-sm text-warm"}>
          <span>
            {t.book.phone}
            {modal ? <em>*</em> : null}
          </span>
          <input
            required
            name="phone"
            autoComplete="tel"
            inputMode="tel"
            className="field"
            placeholder={modal ? t.book.phoneHint : undefined}
          />
        </label>
        <label className={modal ? "book-label" : "grid gap-2 text-sm text-warm"}>
          <span>
            {t.book.email}
            {modal ? <em>*</em> : null}
          </span>
          <input
            required
            type="email"
            name="email"
            autoComplete="email"
            className="field"
            placeholder={modal ? t.book.emailHint : undefined}
          />
        </label>
      </div>

      <div className={modal ? "book-form-row" : "grid gap-5 md:grid-cols-2"}>
        <label className={modal ? "book-label" : "grid gap-2 text-sm text-warm"}>
          <span>{t.book.language}</span>
          <FieldSelect
            name="language"
            defaultValue={locale}
            aria-label={t.book.language}
            options={[
              { value: "en", label: "English" },
              { value: "ru", label: "Русский" },
              { value: "es", label: "Español" },
            ]}
          />
        </label>
        <label className={modal ? "book-label" : "grid gap-2 text-sm text-warm"}>
          <span>{t.book.service}</span>
          <FieldSelect
            name="service"
            defaultValue={service ?? ""}
            aria-label={t.book.service}
            options={[
              { value: "", label: t.book.any },
              ...services.map((item) => ({
                value: item.slug,
                label: item.name[locale],
              })),
            ]}
          />
        </label>
      </div>

      <label className="hidden" aria-hidden="true">
        Company
        <input name="company" tabIndex={-1} autoComplete="off" />
      </label>

      <label className={modal ? "book-consent" : "flex items-start gap-3 text-sm leading-6"}>
        <input required type="checkbox" name="consent" />
        <span>{t.book.consent}</span>
      </label>

      {!modal ? <p className="text-xs leading-5 text-warm">{t.book.note}</p> : null}

      <button type="submit" className={modal ? "book-submit" : "btn w-fit"}>
        {t.book.send}
      </button>

      {modal ? <p className="book-note">{t.book.note}</p> : null}
    </form>
  );
}
