import { ReactNode } from "react";
import { cn } from "./cn";

export type SectionTone = "yellow" | "cyan" | "magenta" | "green" | "violet";

export interface SectionHeaderProps {
  title: string;
  accent?: string;
  meta?: ReactNode;
  index?: string;
  tone?: SectionTone;
  className?: string;
}

/** Display heading with bracket ornaments, index tag and pulsing dot. */
export function SectionHeader({
  title,
  accent,
  meta,
  index,
  tone = "yellow",
  className,
}: SectionHeaderProps) {
  const dotTone =
    tone === "yellow"
      ? "noct-dot"
      : tone === "cyan"
        ? "noct-dot noct-dot--info"
        : tone === "green"
          ? "noct-dot noct-dot--success"
          : tone === "magenta"
            ? "noct-dot noct-dot--danger"
            : "noct-dot";

  return (
    <div className={cn("noct-section-header", `noct-section-header--${tone}`, className)}>
      <div className="noct-section-header__row">
        {index && <span className="noct-section-header__index">{index}</span>}
        <span className={cn(dotTone, "noct-dot--pulse")} aria-hidden />
        <h2 className="noct-section-header__title">
          <span className="noct-section-header__bracket">[</span>
          <span>{title}</span>
          {accent && <span className="noct-section-header__accent">{accent}</span>}
          <span className="noct-section-header__bracket">]</span>
        </h2>
      </div>
      {meta && (
        <div className="noct-section-header__rule">
          <span>{meta}</span>
        </div>
      )}
    </div>
  );
}
