import { InputHTMLAttributes, forwardRef } from "react";
import { cn } from "./cn";

export interface CheckboxProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, className, id, ...rest }, ref) => (
    <label htmlFor={id} className={cn("noct-checkbox", className)}>
      <span className="noct-checkbox__box">
        <input
          ref={ref}
          id={id}
          type="checkbox"
          className="noct-checkbox__input"
          {...rest}
        />
        <span className="noct-checkbox__tick" aria-hidden />
      </span>
      {label && <span>{label}</span>}
    </label>
  ),
);
Checkbox.displayName = "Checkbox";
