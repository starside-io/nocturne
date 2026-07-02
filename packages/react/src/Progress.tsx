import { cn } from "./cn";

export type ProgressTone = "yellow" | "cyan" | "magenta" | "green";

export interface ProgressProps {
  value: number;
  tone?: ProgressTone;
  label?: string;
  className?: string;
}

/** Thin progress bar with a glowing fill. */
export function Progress({ value, tone = "yellow", label, className }: ProgressProps) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div className={cn("noct-progress", `noct-progress--${tone}`, className)}>
      {label && (
        <div className="noct-progress__row">
          <span>{label}</span>
          <span className="noct-tabular">{clamped}%</span>
        </div>
      )}
      <div
        className="noct-progress__track"
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div className="noct-progress__fill" style={{ width: `${clamped}%` }} />
      </div>
    </div>
  );
}
