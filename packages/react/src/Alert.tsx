import { ReactNode } from "react";
import { cn } from "./cn";

export type AlertTone = "info" | "warning" | "danger" | "success";

export interface AlertProps {
  tone?: AlertTone;
  title?: string;
  children: ReactNode;
  className?: string;
}

const TAG: Record<AlertTone, string> = {
  info: "INFO",
  warning: "WARN",
  danger: "ERROR",
  success: "OK",
};

/** Bordered message with a [TAG] prefix and left bar. */
export function Alert({ tone = "info", title, children, className }: AlertProps) {
  return (
    <div className={cn("noct-alert", `noct-alert--${tone}`, className)}>
      <div className="noct-alert__head">
        <span className="noct-alert__tag">[{TAG[tone]}]</span>
        {title && <span className="noct-alert__title">{title}</span>}
      </div>
      <div className="noct-alert__body">{children}</div>
    </div>
  );
}
