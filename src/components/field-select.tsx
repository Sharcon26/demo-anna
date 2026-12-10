"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";

type Option = { value: string; label: string };

export function FieldSelect({
  name,
  options,
  defaultValue = "",
  className = "field",
  "aria-label": ariaLabel,
}: {
  name: string;
  options: Option[];
  defaultValue?: string;
  className?: string;
  "aria-label"?: string;
}) {
  const listId = useId();
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState(defaultValue);
  const [menuStyle, setMenuStyle] = useState<CSSProperties>();
  const selected = options.find((item) => item.value === value) ?? options[0];

  useLayoutEffect(() => {
    if (!open || !button.current) return;

    const place = () => {
      const trigger = button.current;
      if (!trigger) return;
      const rect = trigger.getBoundingClientRect();
      const dialog = trigger.closest("dialog");
      const bounds = dialog?.getBoundingClientRect();
      const gap = 6;
      const inset = 10;

      if (dialog && bounds) {
        const limitTop = bounds.top + inset;
        const limitBottom = bounds.bottom - inset;
        const spaceBelow = Math.max(0, limitBottom - rect.bottom - gap);
        const spaceAbove = Math.max(0, rect.top - limitTop - gap);
        const openUp = spaceBelow < 72 && spaceAbove > spaceBelow;
        const room = openUp ? spaceAbove : spaceBelow;

        setMenuStyle({
          position: "absolute",
          zIndex: 30,
          left: rect.left - bounds.left + dialog.scrollLeft,
          width: rect.width,
          maxHeight: Math.min(240, room),
          top: openUp ? "auto" : rect.bottom - bounds.top + dialog.scrollTop + gap,
          bottom: openUp ? bounds.bottom - rect.top + dialog.scrollTop + gap : "auto",
        });
        return;
      }

      const maxHeight = Math.min(288, window.innerHeight * 0.5);
      const spaceBelow = window.innerHeight - rect.bottom - gap;
      const spaceAbove = rect.top - gap;
      const openUp = spaceBelow < Math.min(maxHeight, 220) && spaceAbove > spaceBelow;
      const height = Math.min(maxHeight, openUp ? spaceAbove : spaceBelow);

      setMenuStyle({
        position: "fixed",
        zIndex: 80,
        left: rect.left,
        width: rect.width,
        maxHeight: height,
        top: openUp ? undefined : rect.bottom + gap,
        bottom: openUp ? window.innerHeight - rect.top + gap : undefined,
      });
    };

    place();
    const frame = window.requestAnimationFrame(place);
    const timer = window.setTimeout(place, 480);
    const dialog = button.current.closest("dialog");
    dialog?.addEventListener("animationend", place);
    window.addEventListener("resize", place);
    window.addEventListener("scroll", place, true);
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      dialog?.removeEventListener("animationend", place);
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place, true);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const onPointer = (event: MouseEvent) => {
      const target = event.target as Node;
      if (root.current?.contains(target) || menu.current?.contains(target)) return;
      setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };

    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className={`field-select${open ? " is-open" : ""}`} ref={root}>
      <input type="hidden" name={name} value={value} />
      <button
        ref={button}
        type="button"
        className={`field-select-trigger ${className}`}
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((next) => !next)}
      >
        <span>{selected?.label}</span>
        <svg className="field-select-chevron" viewBox="0 0 12 12" aria-hidden="true" focusable="false">
          <path d="M2.5 4.25 6 7.75l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.25" />
        </svg>
      </button>
      {open
        ? createPortal(
            <ul
              ref={menu}
              id={listId}
              className="field-select-menu"
              role="listbox"
              aria-label={ariaLabel}
              style={menuStyle}
            >
              {options.map((item) => {
                const active = item.value === value;
                return (
                  <li key={`${name}-${item.value || "any"}`} role="none">
                    <button
                      type="button"
                      role="option"
                      aria-selected={active}
                      className={active ? "is-current" : undefined}
                      onMouseDown={(event) => event.stopPropagation()}
                      onClick={() => {
                        setValue(item.value);
                        setOpen(false);
                        button.current?.focus();
                      }}
                    >
                      {item.label}
                    </button>
                  </li>
                );
              })}
            </ul>,
            root.current?.closest("dialog") ?? document.body,
          )
        : null}
    </div>
  );
}
