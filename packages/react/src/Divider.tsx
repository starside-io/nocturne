import { cn } from "./cn";

export interface DividerProps {
  label?: string;
  className?: string;
}

/** Hairline rule, optionally with a centred mono label. */
export function Divider({ label, className }: DividerProps) {
  if (!label) return <hr className={cn("noct-divider", className)} />;
  return (
    <div className={cn("noct-divider-labelled", className)}>
      <span>{label}</span>
    </div>
  );
}
