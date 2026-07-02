import { LabelHTMLAttributes, ReactNode } from "react";
import { cn } from "./cn";

export function Label({
  className,
  ...rest
}: LabelHTMLAttributes<HTMLLabelElement>) {
  return <label className={cn("noct-label-el", className)} {...rest} />;
}

export interface FieldProps {
  label?: string;
  hint?: string;
  error?: string;
  htmlFor?: string;
  className?: string;
  children: ReactNode;
}

/** Labelled form field wrapper with hint / error slots. */
export function Field({ label, hint, error, htmlFor, className, children }: FieldProps) {
  return (
    <div className={cn("noct-field", className)}>
      {label && (
        <label className="noct-field__label" htmlFor={htmlFor}>
          {label}
        </label>
      )}
      {children}
      {error ? (
        <div className="noct-field__error">{error}</div>
      ) : hint ? (
        <div className="noct-field__hint">{hint}</div>
      ) : null}
    </div>
  );
}
