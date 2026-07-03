"use client";

import {
  KeyboardEvent,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import { cn } from "./cn";

export interface ComboboxOption {
  value: string;
  label: string;
}

export interface ComboboxProps {
  options: ComboboxOption[];
  value?: string;
  defaultValue?: string;
  onSelect?: (value: string) => void;
  placeholder?: string;
  label?: string;
  emptyText?: string;
  className?: string;
}

/** Searchable select: a text input that filters a dropdown listbox of options. */
export function Combobox({
  options,
  value,
  defaultValue,
  onSelect,
  placeholder,
  label,
  emptyText = "No matches",
  className,
}: ComboboxProps) {
  const listId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const labelFor = (v: string | undefined) =>
    options.find((o) => o.value === v)?.label ?? "";

  const [selected, setSelected] = useState<string | undefined>(
    value ?? defaultValue,
  );
  const [text, setText] = useState(labelFor(value ?? defaultValue));
  const [open, setOpen] = useState(false);
  const [highlight, setHighlight] = useState(0);

  // Sync with a controlled value.
  useEffect(() => {
    if (value !== undefined) {
      setSelected(value);
      setText(labelFor(value));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  const filtered = useMemo(() => {
    const q = text.trim().toLowerCase();
    if (!q) return options;
    return options.filter((o) => o.label.toLowerCase().includes(q));
  }, [options, text]);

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

  const select = (opt: ComboboxOption) => {
    setSelected(opt.value);
    setText(opt.label);
    setOpen(false);
    onSelect?.(opt.value);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!open) setOpen(true);
      else setHighlight((h) => Math.min(h + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlight((h) => Math.max(h - 1, 0));
    } else if (e.key === "Enter") {
      if (open && filtered[highlight]) {
        e.preventDefault();
        select(filtered[highlight]);
      }
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  const activeId =
    open && filtered[highlight] ? `${listId}-opt-${highlight}` : undefined;

  return (
    <div ref={rootRef} className={cn("noct-combobox", className)}>
      {label && <span className="noct-combobox__label">{label}</span>}
      <input
        type="text"
        role="combobox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={activeId}
        aria-autocomplete="list"
        className="noct-combobox__input"
        placeholder={placeholder}
        value={text}
        onFocus={() => setOpen(true)}
        onChange={(e) => {
          setText(e.target.value);
          setHighlight(0);
          setOpen(true);
        }}
        onKeyDown={onKeyDown}
      />
      {open && (
        <ul id={listId} role="listbox" className="noct-combobox__list">
          {filtered.length === 0 && (
            <li className="noct-combobox__empty">{emptyText}</li>
          )}
          {filtered.map((opt, i) => (
            <li
              key={opt.value}
              id={`${listId}-opt-${i}`}
              role="option"
              aria-selected={opt.value === selected}
              className={cn(
                "noct-combobox__option",
                i === highlight && "noct-combobox__option--active",
              )}
              onMouseDown={(e) => {
                e.preventDefault();
                select(opt);
              }}
              onMouseEnter={() => setHighlight(i)}
            >
              {opt.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
