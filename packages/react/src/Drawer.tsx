"use client";

import { ReactNode, useEffect, useRef } from "react";
import { cn } from "./cn";

export type DrawerSide = "right" | "left";

export interface DrawerProps {
  /** Whether the drawer is shown. Fully controlled. */
  open: boolean;
  /** Called when the scrim, close button, or Escape key requests dismissal. */
  onClose: () => void;
  /** Screen edge the panel slides in from. */
  side?: DrawerSide;
  /** Mono uppercase header text, also used as the dialog aria-label. */
  title?: string;
  /** Action row rendered below the scrolling body. */
  footer?: ReactNode;
  children?: ReactNode;
  className?: string;
}

/** Side sheet sliding in over a dimmed scrim. Controlled via open/onClose; Escape closes. */
export function Drawer({
  open,
  onClose,
  side = "right",
  title,
  footer,
  children,
  className,
}: DrawerProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (open) panelRef.current?.focus();
  }, [open]);

  if (!open) return null;

  return (
    <div className={cn("noct-drawer", `noct-drawer--${side}`, className)}>
      <div className="noct-drawer__scrim" onClick={onClose} />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
        className="noct-drawer__panel"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="noct-drawer__header">
          <span className="noct-drawer__title">{title}</span>
          <button type="button" className="noct-drawer__close" aria-label="Close" onClick={onClose}>
            &#10005;
          </button>
        </div>
        <div className="noct-drawer__body">{children}</div>
        {footer && <div className="noct-drawer__footer">{footer}</div>}
      </div>
    </div>
  );
}
