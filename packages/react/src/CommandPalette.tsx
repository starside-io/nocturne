"use client";

import {
  KeyboardEvent,
  ReactNode,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import { cn } from "./cn";

export interface Command {
  id: string;
  label: string;
  hint?: string;
  group?: string;
  onSelect?: () => void;
}

export interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  commands: Command[];
  placeholder?: string;
  emptyText?: string;
  className?: string;
}

/** Ctrl+K style command launcher: filterable listbox in a centered overlay. */
export function CommandPalette({
  open,
  onClose,
  commands,
  placeholder = "Type a command...",
  emptyText = "No results",
  className,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listId = useId();

  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIndex(0);
      inputRef.current?.focus();
    }
  }, [open]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((c) => c.label.toLowerCase().includes(q));
  }, [commands, query]);

  if (!open) return null;

  const run = (command: Command) => {
    command.onSelect?.();
    onClose();
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (filtered.length) setActiveIndex((i) => (i + 1) % filtered.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (filtered.length) setActiveIndex((i) => (i - 1 + filtered.length) % filtered.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      const command = filtered[activeIndex];
      if (command) run(command);
    } else if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    }
  };

  const hasGroups = filtered.some((c) => c.group);
  const optionId = (index: number) => `${listId}-option-${index}`;

  const renderItem = (command: Command, index: number) => (
    <div
      key={command.id}
      id={optionId(index)}
      role="option"
      aria-selected={index === activeIndex}
      className={cn("noct-cmdk__item", index === activeIndex && "noct-cmdk__item--active")}
      onMouseEnter={() => setActiveIndex(index)}
      onClick={() => run(command)}
    >
      <span>{command.label}</span>
      {command.hint && <span className="noct-cmdk__hint">{command.hint}</span>}
    </div>
  );

  let content: ReactNode;
  if (filtered.length === 0) {
    content = <div className="noct-cmdk__empty">{emptyText}</div>;
  } else if (hasGroups) {
    const groups = new Map<string, Array<{ command: Command; index: number }>>();
    filtered.forEach((command, index) => {
      const key = command.group ?? "";
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key)!.push({ command, index });
    });
    content = Array.from(groups.entries()).map(([group, entries]) => (
      <div key={group || "__ungrouped"}>
        {group && <div className="noct-cmdk__group">{group}</div>}
        {entries.map(({ command, index }) => renderItem(command, index))}
      </div>
    ));
  } else {
    content = filtered.map((command, index) => renderItem(command, index));
  }

  return (
    <div className={cn("noct-cmdk", className)} onKeyDown={onKeyDown}>
      <div className="noct-cmdk__scrim" onClick={onClose} />
      <div
        className="noct-cmdk__panel"
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
      >
        <div className="noct-cmdk__input-row">
          <span className="noct-cmdk__prompt" aria-hidden="true">
            &gt;
          </span>
          <input
            ref={inputRef}
            className="noct-cmdk__input"
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls={listId}
            aria-activedescendant={filtered.length ? optionId(activeIndex) : undefined}
            placeholder={placeholder}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
          />
        </div>
        <div id={listId} className="noct-cmdk__list" role="listbox">
          {content}
        </div>
      </div>
    </div>
  );
}
