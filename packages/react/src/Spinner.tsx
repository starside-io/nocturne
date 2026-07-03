import { HTMLAttributes, forwardRef } from "react";
import { cn } from "./cn";

export type SpinnerSize = "sm" | "md" | "lg";
export type SpinnerTone = "primary" | "cyan";

export interface SpinnerProps extends HTMLAttributes<HTMLSpanElement> {
  size?: SpinnerSize;
  tone?: SpinnerTone;
  label?: string;
}

/** Indeterminate loading spinner: a clipped square with one bright rotating edge. */
export const Spinner = forwardRef<HTMLSpanElement, SpinnerProps>(
  ({ size = "md", tone = "primary", label = "Loading", className, ...rest }, ref) => (
    <span
      ref={ref}
      role="status"
      aria-label={label}
      className={cn("noct-spinner", `noct-spinner--${size}`, `noct-spinner--${tone}`, className)}
      {...rest}
    />
  ),
);
Spinner.displayName = "Spinner";
