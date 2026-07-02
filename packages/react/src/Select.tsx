import { SelectHTMLAttributes, forwardRef } from "react";
import { cn } from "./cn";

export const Select = forwardRef<
  HTMLSelectElement,
  SelectHTMLAttributes<HTMLSelectElement>
>(({ className, children, ...rest }, ref) => (
  <div className="noct-select">
    <select ref={ref} className={cn("noct-select__el", className)} {...rest}>
      {children}
    </select>
    <span className="noct-select__caret" aria-hidden>
      ▾
    </span>
  </div>
));
Select.displayName = "Select";
