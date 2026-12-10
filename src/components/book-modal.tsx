"use client";

import { BookForm } from "@/components/book-form";
import { Logo } from "@/components/logo";
import { clinic, tx } from "@/lib/content";
import { getCopy } from "@/lib/copy";
import type { Locale } from "@/lib/locale";
import { X } from "lucide-react";
import Image from "next/image";
import { createContext, useContext, useEffect, useRef, useState, type ButtonHTMLAttributes, type ReactNode } from "react";

type BookApi = {
  open: (service?: string) => void;
};

const BookContext = createContext<BookApi | null>(null);

export function useBook() {
  const value = useContext(BookContext);
  if (!value) throw new Error("Booking is only available inside the site shell.");
  return value;
}

export function BookProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  const t = getCopy(locale);
  const dialog = useRef<HTMLDialogElement>(null);
  const [ticket, setTicket] = useState<{ id: number; service: string } | null>(null);

  function open(service?: string) {
    setTicket((current) => ({ id: (current?.id ?? 0) + 1, service: service ?? "" }));
  }

  function close() {
    dialog.current?.close();
  }

  useEffect(() => {
    const node = dialog.current;
    if (!ticket || !node) return;
    if (!node.open) node.showModal();

    const scrollY = window.scrollY;
    const body = document.body;
    const root = document.documentElement;
    const previous = {
      position: body.style.position,
      top: body.style.top,
      left: body.style.left,
      right: body.style.right,
      width: body.style.width,
      overflow: body.style.overflow,
      rootOverflow: root.style.overflow,
    };
    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";
    body.style.overflow = "hidden";
    root.style.overflow = "hidden";

    const unlock = () => {
      body.style.position = previous.position;
      body.style.top = previous.top;
      body.style.left = previous.left;
      body.style.right = previous.right;
      body.style.width = previous.width;
      body.style.overflow = previous.overflow;
      root.style.overflow = previous.rootOverflow;
      window.scrollTo(0, scrollY);
    };

    node.addEventListener("close", unlock);
    return () => {
      node.removeEventListener("close", unlock);
      if (body.style.position === "fixed") unlock();
    };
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
        <div className="book-shell">
          <figure className="book-media">
            <Image
              src="/photos/book-portrait.jpg"
              alt={tx(
                "Portrait of a woman with natural skin and a calm expression.",
                "Портрет женщины с естественной кожей и спокойным взглядом.",
                "Retrato de una mujer con piel natural y expresión calmada.",
              )[locale]}
              fill
              sizes="(min-width: 900px) 22vw, 100vw"
              className="object-cover object-[50%_18%]"
              priority={false}
            />
            <figcaption className="book-media-cap">
              <Logo locale={locale} variant="on-dark" />
              <span>{clinic.line}</span>
            </figcaption>
          </figure>

          <div className="book-panel">
            <button type="button" className="book-close" onClick={close} aria-label={t.nav.close}>
              <X size={18} strokeWidth={1.75} aria-hidden="true" />
            </button>

            <p className="book-badge">{t.book.badge}</p>
            <h2 id="book-title" className="display book-title">
              {t.book.title}
            </h2>

            <div className="book-form-wrap">
              {ticket ? (
                <BookForm key={ticket.id} locale={locale} service={ticket.service || undefined} variant="modal" />
              ) : null}
            </div>

            <div className="book-foot">
              <p className="book-call">
                {t.book.call}{" "}
                <a href={clinic.phoneHref}>{clinic.phone}</a>
              </p>
            </div>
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
  ...props
}: {
  service?: string;
  className?: string;
  children: ReactNode;
  onOpen?: () => void;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type" | "onClick" | "children" | "className">) {
  const book = useBook();
  return (
    <button
      type="button"
      className={className}
      {...props}
      onClick={() => {
        onOpen?.();
        book.open(service);
      }}
    >
      {children}
    </button>
  );
}
