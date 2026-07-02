import { ReactNode } from "react";
import { cn } from "./cn";

export interface TopBarLink {
  label: string;
  href: string;
  current?: boolean;
}

export interface TopBarProps {
  brand?: ReactNode;
  brandAccent?: string;
  links?: TopBarLink[];
  status?: ReactNode;
  className?: string;
}

/** Sticky translucent header with brand mark and mono nav. */
export function TopBar({
  brand = "Nocturne",
  brandAccent = "OS",
  links = [],
  status,
  className,
}: TopBarProps) {
  return (
    <header className={cn("noct-topbar", className)}>
      <div className="noct-topbar__inner">
        <a className="noct-topbar__brand" href="/">
          <span className="noct-dot" aria-hidden />
          <span>{brand}</span>
          <span>{brandAccent}</span>
        </a>
        <nav className="noct-topbar__nav">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="noct-topbar__link"
              aria-current={l.current ? "page" : undefined}
            >
              {l.label}
            </a>
          ))}
          {status && <span className="noct-topbar__status">{status}</span>}
        </nav>
      </div>
    </header>
  );
}
