import { Fragment, type ReactNode } from "react";

/** Keep “&” in the sans face so it matches the surrounding UI text. */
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
