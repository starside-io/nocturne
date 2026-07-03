"use client";

import { ReactNode, useEffect, useRef } from "react";
import { cn } from "./cn";

export type ModalTone = "default" | "danger";

export interface ModalProps {
  /** Whether the modal is shown. Fully controlled. */
  open: boolean;
  /** Called when the scrim, close button, or Escape key requests dismissal. */
  onClose: () => void;
  /** Mono uppercase header text, also used as the dialog aria-label. */
  title?: string;
  /** Right-aligned action row rendered below the body. */
  footer?: ReactNode;
  /** Visual tone. "danger" swaps the border and header accent to magenta. */
  tone?: ModalTone;
  children?: ReactNode;
  className?: string;
}

/** Centered dialog on a dimmed scrim. Controlled via open/onClose; Escape closes. */
export function Modal({
  open,
  onClose,
  title,
  footer,
  tone = "default",
  children,
  className,
}: ModalProps) {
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
    <div className={cn("noct-modal", tone === "danger" && "noct-modal--danger", className)}>
      <div className="noct-modal__scrim" onClick={onClose} />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
        className="noct-modal__panel"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="noct-modal__header">
          <span className="noct-modal__title">{title}</span>
          <button type="button" className="noct-modal__close" aria-label="Close" onClick={onClose}>
            &#10005;
          </button>
        </div>
        <div className="noct-modal__body">{children}</div>
        {footer && <div className="noct-modal__footer">{footer}</div>}
      </div>
    </div>
  );
}
