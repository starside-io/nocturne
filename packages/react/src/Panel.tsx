import { ReactNode } from "react";
import { cn } from "./cn";

export type PanelTone = "yellow" | "cyan" | "magenta" | "green" | "violet";

export interface PanelProps {
  index?: string;
  tone?: PanelTone;
  title: string;
  accent?: string;
  meta?: ReactNode;
  right?: ReactNode;
  children: ReactNode;
  className?: string;
}

/** Section container with glowing rail, corner notch and tinted wash. */
export function Panel({
  index,
  tone = "yellow",
  title,
  accent,
  meta,
  right,
  children,
  className,
}: PanelProps) {
  return (
    <section className={cn("noct-panel", `noct-panel--${tone}`, className)}>
      <div className="noct-panel__head" style={{ justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: "0.75rem" }}>
          {index && <span className="noct-panel__index">§{index}</span>}
          <h2 className="noct-panel__title">
            {title}
            {accent && <span className="noct-panel__accent">{accent}</span>}
          </h2>
        </div>
        {right}
      </div>
      {meta && (
        <div
          className="noct-mono"
          style={{
            marginBottom: "1rem",
            fontSize: "11px",
            textTransform: "uppercase",
            letterSpacing: "0.1em",
            color: "var(--noct-text-dim)",
          }}
        >
          {meta}
        </div>
      )}
      <div className="noct-panel__body">{children}</div>
    </section>
  );
}
