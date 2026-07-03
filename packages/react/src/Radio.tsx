import { InputHTMLAttributes, forwardRef } from "react";
import { cn } from "./cn";

export interface RadioProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

/** Single radio control with a glowing dot when selected. */
export const Radio = forwardRef<HTMLInputElement, RadioProps>(
  ({ label, className, id, ...rest }, ref) => (
    <label htmlFor={id} className={cn("noct-radio", className)}>
      <span className="noct-radio__ring">
        <input
          ref={ref}
          id={id}
          type="radio"
          className="noct-radio__input"
          {...rest}
        />
        <span className="noct-radio__dot" aria-hidden />
      </span>
      {label && <span>{label}</span>}
    </label>
  ),
);
Radio.displayName = "Radio";

export interface RadioOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface RadioGroupProps {
  name: string;
  label?: string;
  options: RadioOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  direction?: "column" | "row";
  className?: string;
}

/** Group of Radio controls wired to a shared name. Controlled via `value` or uncontrolled via `defaultValue`. */
export function RadioGroup({
  name,
  label,
  options,
  value,
  defaultValue,
  onChange,
  direction = "column",
  className,
}: RadioGroupProps) {
  const controlled = value !== undefined;
  return (
    <div className={className}>
      {label && <span className="noct-radio-group__label">{label}</span>}
      <div
        role="radiogroup"
        aria-label={label}
        className={cn(
          "noct-radio-group",
          direction === "row" && "noct-radio-group--row",
        )}
      >
        {options.map((opt) => (
          <Radio
            key={opt.value}
            name={name}
            value={opt.value}
            label={opt.label}
            disabled={opt.disabled}
            checked={controlled ? value === opt.value : undefined}
            defaultChecked={controlled ? undefined : defaultValue === opt.value}
            onChange={(e) => {
              if (e.target.checked) onChange?.(opt.value);
            }}
          />
        ))}
      </div>
    </div>
  );
}
