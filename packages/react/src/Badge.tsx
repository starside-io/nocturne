import { HTMLAttributes } from "react";
import { cn } from "./cn";

export type BadgeTone =
  | "yellow"
  | "cyan"
  | "magenta"
  | "green"
  | "violet"
  | "orange"
  | "dim";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
}

/** Small uppercase status tag. */
export function Badge({ tone = "yellow", className, ...rest }: BadgeProps) {
  return <span className={cn("noct-badge", `noct-badge--${tone}`, className)} {...rest} />;
}
