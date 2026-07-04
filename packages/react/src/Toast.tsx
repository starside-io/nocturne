"use client";

import { HTMLAttributes, forwardRef, useEffect } from "react";
import { cn } from "./cn";

export type ToastTone = "info" | "success" | "warning" | "danger";
export type ToastPosition = "bottom-right" | "top-right";

const TONE_TAGS: Record<ToastTone, string> = {
  info: "[INFO]",
  success: "[OK]",
  warning: "[WARN]",
  danger: "[ERR]",
};

export interface ToastProps extends HTMLAttributes<HTMLDivElement> {
  /** Visual tone. Drives the rail color and the mono tag prefix. */
  tone?: ToastTone;
  /** Optional bold headline above the message. */
  title?: string;
  /** Renders a dismiss button and is called when it is clicked. */
  onDismiss?: () => void;
  /** Auto-dismiss delay in ms. Requires onDismiss; omit to keep the toast sticky. */
  duration?: number;
}

/** Compact status toast with a tone rail and mono [TAG] prefix. */
export const Toast = forwardRef<HTMLDivElement, ToastProps>(
  ({ className, tone = "info", title, onDismiss, duration, children, ...rest }, ref) => {
    useEffect(() => {
      if (duration == null || !onDismiss) return;
      const timer = window.setTimeout(onDismiss, duration);
      return () => window.clearTimeout(timer);
    }, [duration, onDismiss]);

    return (
      <div
        ref={ref}
        role={tone === "danger" ? "alert" : "status"}
        aria-live={tone === "danger" ? "assertive" : "polite"}
        className={cn("noct-toast", `noct-toast--${tone}`, className)}
        {...rest}
      >
        <span className="noct-toast__tag">{TONE_TAGS[tone]}</span>
        <div className="noct-toast__content">
          {title && <div className="noct-toast__title">{title}</div>}
          <div className="noct-toast__message">{children}</div>
        </div>
        {onDismiss && (
          <button
            type="button"
            className="noct-toast__dismiss"
            aria-label="Dismiss"
            onClick={onDismiss}
          >
            &#10005;
          </button>
        )}
      </div>
    );
  },
);
Toast.displayName = "Toast";

export interface ToastStackProps extends HTMLAttributes<HTMLDivElement> {
  /** Screen corner the stack is pinned to. */
  position?: ToastPosition;
}

/** Fixed-position container that stacks toasts in a screen corner. */
export const ToastStack = forwardRef<HTMLDivElement, ToastStackProps>(
  ({ className, position = "bottom-right", ...rest }, ref) => (
    <div
      ref={ref}
      className={cn("noct-toast-stack", `noct-toast-stack--${position}`, className)}
      {...rest}
    />
  ),
);
ToastStack.displayName = "ToastStack";
