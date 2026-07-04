"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "./cn";

export interface CodeBlockProps {
  code: string;
  language?: string;
  title?: string;
  showLineNumbers?: boolean;
  className?: string;
}

/** Terminal-flavored code display with a copy button and optional line numbers. */
export function CodeBlock({ code, language, title, showLineNumbers, className }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const copy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1500);
  };

  const lines = code.split("\n");

  return (
    <div className={cn("noct-code", className)}>
      <div className="noct-code__header">
        {title && <span className="noct-code__title">{title}</span>}
        {language && <span className="noct-code__lang">[{language.toUpperCase()}]</span>}
        <button type="button" className="noct-code__copy" onClick={copy}>
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <div className="noct-code__body">
        <pre className="noct-code__pre">
          {showLineNumbers
            ? lines.map((line, i) => (
                <span key={i} className="noct-code__line">
                  <span className="noct-code__line-no" aria-hidden>
                    {i + 1}
                  </span>
                  <span>{line}</span>
                </span>
              ))
            : code}
        </pre>
      </div>
    </div>
  );
}
