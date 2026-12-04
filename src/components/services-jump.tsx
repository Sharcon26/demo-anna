"use client";

type Jump = { id: string; label: string };

export function ServicesJump({
  items,
  label,
  active,
  onSelect,
}: {
  items: Jump[];
  label: string;
  active: string;
  onSelect: (id: string) => void;
}) {
  return (
    <nav className="svc-jump" aria-label={label}>
      <div className="svc-jump-track" role="tablist" aria-label={label}>
        {items.map((item) => {
          const selected = active === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              className={`svc-jump-tab${selected ? " is-active" : ""}`}
              aria-selected={selected}
              id={`tab-${item.id}`}
              onClick={() => onSelect(item.id)}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
