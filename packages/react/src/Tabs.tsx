"use client";

import { ReactNode, useState } from "react";
import { cn } from "./cn";

export interface TabItem {
  id: string;
  label: string;
  content: ReactNode;
}

export interface TabsProps {
  tabs: TabItem[];
  defaultId?: string;
  className?: string;
}

/** Underlined tab strip with a glowing active indicator. */
export function Tabs({ tabs, defaultId, className }: TabsProps) {
  const [active, setActive] = useState(defaultId ?? tabs[0]?.id);
  const current = tabs.find((t) => t.id === active);

  return (
    <div className={cn("noct-tabs", className)}>
      <div className="noct-tabs__list" role="tablist">
        {tabs.map((t) => {
          const selected = t.id === active;
          return (
            <button
              key={t.id}
              role="tab"
              aria-selected={selected}
              className={cn("noct-tabs__tab", selected && "noct-tabs__tab--active")}
              onClick={() => setActive(t.id)}
            >
              {t.label}
            </button>
          );
        })}
      </div>
      <div className="noct-tabs__panel" role="tabpanel">
        {current?.content}
      </div>
    </div>
  );
}
