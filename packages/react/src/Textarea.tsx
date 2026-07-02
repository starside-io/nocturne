import { TextareaHTMLAttributes, forwardRef } from "react";
import { cn } from "./cn";

export const Textarea = forwardRef<
  HTMLTextAreaElement,
  TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, rows = 4, ...rest }, ref) => (
  <textarea ref={ref} rows={rows} className={cn("noct-textarea", className)} {...rest} />
));
Textarea.displayName = "Textarea";
