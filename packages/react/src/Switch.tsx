import { InputHTMLAttributes, forwardRef } from "react";
import { cn } from "./cn";

export interface SwitchProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

/** Toggle switch built on a native checkbox with role="switch". */
export const Switch = forwardRef<HTMLInputElement, SwitchProps>(
  ({ label, className, id, ...rest }, ref) => (
    <label htmlFor={id} className={cn("noct-switch", className)}>
      <span className="noct-switch__track">
        <input
          ref={ref}
          id={id}
          type="checkbox"
          role="switch"
          className="noct-switch__input"
          {...rest}
        />
        <span className="noct-switch__thumb" aria-hidden />
      </span>
      {label && <span>{label}</span>}
    </label>
  ),
);
Switch.displayName = "Switch";
