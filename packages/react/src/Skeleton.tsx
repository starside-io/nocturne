import { CSSProperties } from "react";
import { cn } from "./cn";

export interface SkeletonProps {
  width?: string | number;
  height?: string | number;
  className?: string;
  style?: CSSProperties;
}

/** Loading placeholder with a scanning shimmer. */
export function Skeleton({ width, height, className, style }: SkeletonProps) {
  return (
    <div
      className={cn("noct-skeleton", className)}
      aria-hidden
      style={{ width, height, ...style }}
    />
  );
}
