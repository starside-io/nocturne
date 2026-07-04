import { HTMLAttributes, forwardRef } from "react";
import { cn } from "./cn";

export interface StepItem {
  id: string;
  label: string;
  hint?: string;
}

export interface StepperProps extends HTMLAttributes<HTMLOListElement> {
  steps: StepItem[];
  activeIndex: number;
}

/** Horizontal wizard progress with done, active and todo step markers. */
export const Stepper = forwardRef<HTMLOListElement, StepperProps>(
  ({ steps, activeIndex, className, ...rest }, ref) => (
    <ol ref={ref} aria-label="Progress" className={cn("noct-stepper", className)} {...rest}>
      {steps.map((step, i) => {
        const done = i < activeIndex;
        const active = i === activeIndex;
        const last = i === steps.length - 1;
        return (
          <li
            key={step.id}
            className={cn(
              "noct-stepper__step",
              done && "noct-stepper__step--done",
              active && "noct-stepper__step--active",
            )}
            aria-current={active ? "step" : undefined}
          >
            <span className="noct-stepper__marker" aria-hidden="true">
              {done ? "✓" : i + 1}
            </span>
            <span className="noct-stepper__text">
              <span className="noct-stepper__label">{step.label}</span>
              {step.hint && <span className="noct-stepper__hint">{step.hint}</span>}
            </span>
            {!last && (
              <span
                className={cn(
                  "noct-stepper__connector",
                  done && "noct-stepper__connector--done",
                )}
                aria-hidden="true"
              />
            )}
          </li>
        );
      })}
    </ol>
  ),
);
Stepper.displayName = "Stepper";
