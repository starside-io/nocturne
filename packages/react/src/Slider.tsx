"use client";

import { CSSProperties, InputHTMLAttributes, forwardRef, useState } from "react";
import { cn } from "./cn";

export interface SliderProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  /** Render the current value in mono next to the label. */
  showValue?: boolean;
}

/** Styled native range input with a yellow filled track portion. */
export const Slider = forwardRef<HTMLInputElement, SliderProps>(
  (
    {
      label,
      showValue = false,
      className,
      value,
      defaultValue,
      min = 0,
      max = 100,
      onChange,
      style,
      ...rest
    },
    ref,
  ) => {
    const [internal, setInternal] = useState<number>(
      Number(defaultValue ?? min),
    );
    const current = value !== undefined ? Number(value) : internal;
    const lo = Number(min);
    const hi = Number(max);
    const pct = hi > lo ? ((current - lo) / (hi - lo)) * 100 : 0;

    return (
      <div className={cn("noct-slider", className)}>
        {(label || showValue) && (
          <div className="noct-slider__header">
            {label && <span className="noct-slider__label">{label}</span>}
            {showValue && <span className="noct-slider__value">{current}</span>}
          </div>
        )}
        <input
          ref={ref}
          type="range"
          className="noct-slider__input"
          min={min}
          max={max}
          value={value}
          defaultValue={defaultValue}
          onChange={(e) => {
            setInternal(Number(e.target.value));
            onChange?.(e);
          }}
          style={
            {
              ...style,
              "--noct-slider-fill": `${pct}%`,
            } as CSSProperties
          }
          {...rest}
        />
      </div>
    );
  },
);
Slider.displayName = "Slider";
