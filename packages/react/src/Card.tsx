import { HTMLAttributes, ReactNode } from "react";
import { cn } from "./cn";

export type CardAccent = "yellow" | "cyan" | "magenta" | "violet" | "green" | "none";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  title?: string;
  accent?: CardAccent;
  right?: ReactNode;
}

/** Surface with a left accent rail and optional header. */
export function Card({
  title,
  accent = "yellow",
  right,
  className,
  children,
  ...rest
}: CardProps) {
  return (
    <div className={cn("noct-card", `noct-card--${accent}`, className)} {...rest}>
      {title && (
        <div className="noct-card__header">
          <h3 className="noct-card__title">{title}</h3>
          {right}
        </div>
      )}
      <div className="noct-card__body">{children}</div>
    </div>
  );
}
