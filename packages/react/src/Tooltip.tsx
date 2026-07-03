"use client";

import { HTMLAttributes, forwardRef, useId } from "react";
import { cn } from "./cn";

export type TooltipSide = "top" | "bottom" | "left" | "right";

export interface TooltipProps extends HTMLAttributes<HTMLSpanElement> {
  /** Tooltip text shown in the bubble. */
  label: string;
  /** Which side of the trigger the bubble appears on. */
  side?: TooltipSide;
}

/** CSS-only tooltip: wraps its trigger and reveals a mono bubble on hover or focus-within. */
export const Tooltip = forwardRef<HTMLSpanElement, TooltipProps>(
  ({ className, label, side = "top", children, ...rest }, ref) => {
    const bubbleId = useId();
    return (
      <span ref={ref} className={cn("noct-tooltip", className)} {...rest}>
        {children}
        <span
          id={bubbleId}
          role="tooltip"
          className={cn("noct-tooltip__bubble", `noct-tooltip__bubble--${side}`)}
        >
          {label}
        </span>
      </span>
    );
  },
);
Tooltip.displayName = "Tooltip";
