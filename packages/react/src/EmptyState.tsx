import { HTMLAttributes, ReactNode, forwardRef } from "react";
import { cn } from "./cn";

export interface EmptyStateProps extends HTMLAttributes<HTMLDivElement> {
  title: string;
  description?: string;
  action?: ReactNode;
  icon?: ReactNode;
}

/** Centered placeholder block for empty lists and zero-result views. */
export const EmptyState = forwardRef<HTMLDivElement, EmptyStateProps>(
  ({ title, description, action, icon, className, ...rest }, ref) => (
    <div ref={ref} className={cn("noct-empty", className)} {...rest}>
      {icon && <div className="noct-empty__icon">{icon}</div>}
      <div className="noct-empty__title">{title}</div>
      {description && <div className="noct-empty__desc">{description}</div>}
      {action && <div className="noct-empty__action">{action}</div>}
    </div>
  ),
);
EmptyState.displayName = "EmptyState";
