import { HTMLAttributes, forwardRef } from "react";
import { cn } from "./cn";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface BreadcrumbsProps extends HTMLAttributes<HTMLElement> {
  items: BreadcrumbItem[];
  separator?: string;
}

/** Mono uppercase breadcrumb trail; the last item is the current page. */
export const Breadcrumbs = forwardRef<HTMLElement, BreadcrumbsProps>(
  ({ items, separator = "//", className, ...rest }, ref) => (
    <nav
      ref={ref}
      aria-label="Breadcrumb"
      className={cn("noct-breadcrumbs", className)}
      {...rest}
    >
      <ol className="noct-breadcrumbs__list">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={`${item.label}-${i}`} className="noct-breadcrumbs__item">
              {i > 0 && (
                <span className="noct-breadcrumbs__sep" aria-hidden="true">
                  {separator}
                </span>
              )}
              {last ? (
                <span className="noct-breadcrumbs__current" aria-current="page">
                  {item.label}
                </span>
              ) : (
                <a className="noct-breadcrumbs__link" href={item.href}>
                  {item.label}
                </a>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  ),
);
Breadcrumbs.displayName = "Breadcrumbs";
