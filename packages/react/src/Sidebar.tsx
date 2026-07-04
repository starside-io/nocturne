import { ReactNode, forwardRef, HTMLAttributes } from "react";
import { cn } from "./cn";

export interface SidebarItem {
  id: string;
  label: string;
  href?: string;
  badge?: string;
}

export interface SidebarSection {
  id: string;
  label?: string;
  items: SidebarItem[];
}

export interface SidebarProps extends Omit<HTMLAttributes<HTMLElement>, "onSelect"> {
  sections: SidebarSection[];
  activeId?: string;
  onSelect?: (id: string) => void;
  header?: ReactNode;
  footer?: ReactNode;
}

/** Vertical nav rail with mono section labels and a glowing active item. */
export const Sidebar = forwardRef<HTMLElement, SidebarProps>(
  ({ sections, activeId, onSelect, header, footer, className, ...rest }, ref) => (
    <aside ref={ref} className={cn("noct-sidebar", className)} {...rest}>
      {header && <div className="noct-sidebar__header">{header}</div>}
      <nav className="noct-sidebar__nav" aria-label="Sidebar">
        {sections.map((section) => (
          <div key={section.id} className="noct-sidebar__section">
            {section.label && (
              <div className="noct-sidebar__section-label">{section.label}</div>
            )}
            {section.items.map((item) => {
              const active = item.id === activeId;
              const itemClass = cn(
                "noct-sidebar__item",
                active && "noct-sidebar__item--active",
              );
              const content = (
                <>
                  <span>{item.label}</span>
                  {item.badge && <span className="noct-sidebar__badge">{item.badge}</span>}
                </>
              );
              return item.href ? (
                <a
                  key={item.id}
                  href={item.href}
                  className={itemClass}
                  aria-current={active ? "page" : undefined}
                  onClick={() => onSelect?.(item.id)}
                >
                  {content}
                </a>
              ) : (
                <button
                  key={item.id}
                  type="button"
                  className={itemClass}
                  aria-current={active ? "page" : undefined}
                  onClick={() => onSelect?.(item.id)}
                >
                  {content}
                </button>
              );
            })}
          </div>
        ))}
      </nav>
      {footer && <div className="noct-sidebar__footer">{footer}</div>}
    </aside>
  ),
);
Sidebar.displayName = "Sidebar";
