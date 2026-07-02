import { cn } from "./cn";

export type DotTone = "yellow" | "info" | "success" | "danger";

export interface DotProps {
  tone?: DotTone;
  pulse?: boolean;
  className?: string;
}

/** Small glowing status dot, optionally pulsing. */
export function Dot({ tone = "yellow", pulse, className }: DotProps) {
  const toneClass = tone === "yellow" ? "" : `noct-dot--${tone}`;
  return (
    <span
      className={cn("noct-dot", toneClass, pulse && "noct-dot--pulse", className)}
      aria-hidden
    />
  );
}
