"use client";

import { KeyboardEvent, ReactNode, useEffect, useRef, useState } from "react";
import { cn } from "./cn";

export interface MenuItem {
  id: string;
  label: string;
  hint?: string;
  danger?: boolean;
  disabled?: boolean;
  onSelect?: () => void;
}

export interface DropdownMenuProps {
  label: ReactNode;
  items: MenuItem[];
  align?: "left" | "right";
  className?: string;
}

/** Dropdown menu: a trigger button that opens a keyboard-navigable panel of actions. */
export function DropdownMenu({
  label,
  items,
  align = "left",
  className,
}: DropdownMenuProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  const move = (from: number, step: 1 | -1) => {
    let i = from;
    for (let n = 0; n < items.length; n += 1) {
      i = (i + step + items.length) % items.length;
      if (!items[i]?.disabled) return i;
    }
    return from;
  };

  const select = (item: MenuItem) => {
    if (item.disabled) return;
    item.onSelect?.();
    setOpen(false);
    setActive(-1);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Escape") {
      setOpen(false);
      setActive(-1);
      triggerRef.current?.focus();
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!open) setOpen(true);
      setActive((a) => move(a, 1));
      return;
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) setOpen(true);
      setActive((a) => (a === -1 ? move(items.length, -1) : move(a, -1)));
      return;
    }
    if ((e.key === "Enter" || e.key === " ") && open && items[active]) {
      e.preventDefault();
      select(items[active]);
    }
  };

  return (
    <div
      ref={rootRef}
      className={cn("noct-menu", className)}
      onKeyDown={onKeyDown}
    >
      <button
        ref={triggerRef}
        type="button"
        className="noct-menu__trigger"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => {
          setOpen((o) => !o);
          setActive(-1);
        }}
      >
        {label}
        <span className="noct-menu__caret" aria-hidden>
          ▾
        </span>
      </button>
      {open && (
        <div
          role="menu"
          className={cn(
            "noct-menu__list",
            align === "right" && "noct-menu__list--right",
          )}
        >
          {items.map((item, i) => (
            <button
              key={item.id}
              type="button"
              role="menuitem"
              tabIndex={-1}
              aria-disabled={item.disabled || undefined}
              className={cn(
                "noct-menu__item",
                item.danger && "noct-menu__item--danger",
                item.disabled && "noct-menu__item--disabled",
                i === active && "noct-menu__item--active",
              )}
              onClick={() => select(item)}
              onMouseEnter={() => !item.disabled && setActive(i)}
            >
              {item.label}
              {item.hint && <span className="noct-menu__hint">{item.hint}</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
