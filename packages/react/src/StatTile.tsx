import { ReactNode } from "react";
import { cn } from "./cn";

export type StatTone = "yellow" | "cyan" | "magenta" | "green" | "violet";

export interface StatTileProps {
  label: string;
  value: string | number;
  delta?: string;
  tone?: StatTone;
  icon?: ReactNode;
  className?: string;
}

/** Compact metric tile. */
export function StatTile({
  label,
  value,
  delta,
  tone = "yellow",
  icon,
  className,
}: StatTileProps) {
  return (
    <div className={cn("noct-stat", `noct-stat--${tone}`, className)}>
      {icon && <div className="noct-stat__icon">{icon}</div>}
      <div className="noct-stat__label">{label}</div>
      <div className="noct-stat__value">{value}</div>
      {delta && <div className="noct-stat__delta">{delta}</div>}
    </div>
  );
}
