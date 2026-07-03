import { HTMLAttributes, forwardRef } from "react";
import { cn } from "./cn";

export type AvatarSize = "sm" | "md" | "lg";
export type AvatarTone = "default" | "primary" | "cyan" | "violet";

export interface AvatarProps extends HTMLAttributes<HTMLSpanElement> {
  name: string;
  src?: string;
  size?: AvatarSize;
  tone?: AvatarTone;
}

function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

/** Square identity block with a clipped corner. Shows an image or mono initials. */
export const Avatar = forwardRef<HTMLSpanElement, AvatarProps>(
  ({ name, src, size = "md", tone = "default", className, ...rest }, ref) => (
    <span
      ref={ref}
      className={cn(
        "noct-avatar",
        `noct-avatar--${size}`,
        tone !== "default" && `noct-avatar--${tone}`,
        className,
      )}
      {...rest}
    >
      {src ? <img className="noct-avatar__img" src={src} alt={name} /> : initials(name)}
    </span>
  ),
);
Avatar.displayName = "Avatar";
