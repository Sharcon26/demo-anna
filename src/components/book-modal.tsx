"use client";

import { BookForm } from "@/components/book-form";
import { clinic } from "@/lib/content";
import { getCopy } from "@/lib/copy";
import type { Locale } from "@/lib/locale";
import { createContext, useContext, useEffect, useRef, useState } from "react";

type BookApi = {
  open: (service?: string) => void;
};

const BookContext = createContext<BookApi | null>(null);

export function useBook() {
  const value = useContext(BookContext);
  if (!value) throw new Error("Booking is only available inside the site shell.");
  return value;
}

export function BookProvider({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  const t = getCopy(locale);
  const dialog = useRef<HTMLDialogElement>(null);
  const [ticket, setTicket] = useState<{ id: number; service: string } | null>(null);

  function open(service?: string) {
    setTicket((current) => ({ id: (current?.id ?? 0) + 1, service: service ?? "" }));
  }

  useEffect(() => {
    const node = dialog.current;
    if (!ticket || !node || node.open) return;
    node.showModal();
  }, [ticket]);

  return (
    <BookContext.Provider value={{ open }}>
      {children}
      <dialog
        ref={dialog}
        className="book-dialog"
        aria-labelledby="book-title"
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className="book-panel">
          <button type="button" className="book-close" onClick={() => dialog.current?.close()}>
            {t.nav.close}
          </button>
          <p className="eyebrow">{t.book.kicker}</p>
          <h2 id="book-title" className="display mt-3 text-4xl md:text-5xl">
            {t.book.title}
          </h2>
          <p className="mt-3 max-w-md text-sm leading-6">{t.book.lead}</p>
          <p className="mt-4 text-sm">
            {t.book.call}{" "}
            <a href={clinic.phoneHref} className="font-semibold">
              {clinic.phone}
            </a>
          </p>
          <div className="mt-6">
            {ticket ? <BookForm key={ticket.id} locale={locale} service={ticket.service || undefined} /> : null}
          </div>
        </div>
      </dialog>
    </BookContext.Provider>
  );
}

export function BookButton({
  service,
  className,
  children,
  onOpen,
}: {
  service?: string;
  className?: string;
  children: React.ReactNode;
  onOpen?: () => void;
}) {
  const book = useBook();
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        onOpen?.();
        book.open(service);
      }}
    >
      {children}
    </button>
  );
}
