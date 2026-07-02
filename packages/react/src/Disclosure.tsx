import { ReactNode } from "react";
import { cn } from "./cn";

export interface DisclosureProps {
  summary: ReactNode;
  defaultOpen?: boolean;
  className?: string;
  children: ReactNode;
}

/** Styled native <details> with a rotating caret. */
export function Disclosure({
  summary,
  defaultOpen = false,
  className,
  children,
}: DisclosureProps) {
  return (
    <details open={defaultOpen} className={cn("noct-disclosure", className)}>
      <summary className="noct-disclosure__summary">
        <span className="noct-disclosure__caret" aria-hidden>
          ▶
        </span>
        <div style={{ minWidth: 0, flex: 1 }}>{summary}</div>
      </summary>
      <div className="noct-disclosure__body">{children}</div>
    </details>
  );
}
