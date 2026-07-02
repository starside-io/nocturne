import { InputHTMLAttributes, forwardRef } from "react";
import { cn } from "./cn";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  invalid?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, invalid, ...rest }, ref) => (
    <input
      ref={ref}
      aria-invalid={invalid || undefined}
      className={cn("noct-input", invalid && "noct-input--invalid", className)}
      {...rest}
    />
  ),
);
Input.displayName = "Input";
