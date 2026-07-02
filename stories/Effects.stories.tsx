import React from "react";
import type { Meta } from "@storybook/react";
import { space, radius } from "@nocturne/tokens";

const meta: Meta = { title: "Foundations/Space & Effects", parameters: { layout: "padded" } };
export default meta;

export const Spacing = () => (
  <div style={{ display: "grid", gap: "0.5rem" }}>
    {Object.entries(space).map(([name, value]) => (
      <div key={name} style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
        <span className="noct-mono" style={{ width: "8rem", color: "var(--noct-text-dim)", fontSize: 12 }}>space-{name} · {value}</span>
        <span style={{ height: 12, width: value === "0" ? 1 : value, background: "var(--noct-primary)" }} />
      </div>
    ))}
  </div>
);

export const Radii = () => (
  <div style={{ display: "flex", gap: "1.5rem" }}>
    {Object.entries(radius).map(([name, value]) => (
      <div key={name} style={{ textAlign: "center" }}>
        <div style={{ width: 72, height: 72, background: "var(--noct-elevated)", border: "1px solid var(--noct-border-strong)", borderRadius: value }} />
        <div className="noct-mono" style={{ marginTop: "0.5rem", fontSize: 12, color: "var(--noct-text-dim)" }}>{name}<br />{value}</div>
      </div>
    ))}
  </div>
);

export const Shapes = () => (
  <div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap" }}>
    <div className="noct-clip-corner" style={{ background: "var(--noct-surface)", border: "1px solid var(--noct-border-strong)", padding: "2rem" }}>clip-corner</div>
    <div className="noct-clip-corner-sm" style={{ background: "var(--noct-surface)", border: "1px solid var(--noct-border-strong)", padding: "2rem" }}>clip-corner-sm</div>
    <div className="noct-grid-lines" style={{ border: "1px solid var(--noct-border)", padding: "2.5rem 3rem" }}>grid-lines</div>
  </div>
);
