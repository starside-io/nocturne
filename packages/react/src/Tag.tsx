import { HTMLAttributes, forwardRef } from "react";
import { cn } from "./cn";

export type TagTone = "default" | "primary" | "cyan" | "violet" | "danger" | "success";

export interface TagProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: TagTone;
  onRemove?: () => void;
}

/** Removable interactive chip with a toned hairline border. */
export const Tag = forwardRef<HTMLSpanElement, TagProps>(
  ({ tone = "default", onRemove, className, children, ...rest }, ref) => (
    <span
      ref={ref}
      className={cn("noct-tag", tone !== "default" && `noct-tag--${tone}`, className)}
      {...rest}
    >
      {children}
      {onRemove && (
        <button type="button" className="noct-tag__remove" aria-label="Remove" onClick={onRemove}>
          ✕
        </button>
      )}
    </span>
  ),
);
Tag.displayName = "Tag";
