import React from "react";
import type { Meta } from "@storybook/react";
import { color } from "@nocturne/tokens";

const meta: Meta = { title: "Foundations/Colors" };
export default meta;

function Swatch({ name, value }: { name: string; value: string }) {
  return (
    <div style={{ border: "1px solid var(--noct-border)", background: "var(--noct-surface)" }}>
      <div style={{ height: 64, background: value }} />
      <div style={{ padding: "0.75rem", borderTop: "1px solid var(--noct-border)" }}>
        <div className="noct-mono" style={{ fontSize: 12, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--noct-text)" }}>{name}</div>
        <div className="noct-mono" style={{ fontSize: 12, color: "var(--noct-text-dim)" }}>{value}</div>
      </div>
    </div>
  );
}

export const Palette = () => (
  <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 160px)", gap: "0.75rem" }}>
    {Object.entries(color).map(([name, value]) => (
      <Swatch key={name} name={name} value={value} />
    ))}
  </div>
);
