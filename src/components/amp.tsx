import { Fragment, type ReactNode } from "react";

/** Prata’s ampersand is a script glyph. Draw “&” in the sans face instead. */
export function Amp({ children }: { children: string }) {
  const parts = children.split("&");
  if (parts.length === 1) return children;

  return parts.reduce<ReactNode[]>((nodes, part, index) => {
    if (index > 0) {
      nodes.push(
        <span className="amp" key={`amp-${index}`}>
          &
        </span>,
      );
    }
    if (part) nodes.push(<Fragment key={`t-${index}`}>{part}</Fragment>);
    return nodes;
  }, []);
}
