import React from "react";
import type { Meta } from "@storybook/react";
import { font } from "@nocturne/tokens";

const meta: Meta = { title: "Foundations/Typography", parameters: { layout: "padded" } };
export default meta;

const sizes = Object.entries(font.size);

export const Scale = () => (
  <div style={{ display: "grid", gap: "0.5rem" }}>
    {sizes.map(([name, value]) => (
      <div key={name} style={{ display: "flex", alignItems: "baseline", gap: "1.5rem", borderBottom: "1px solid var(--noct-border)", paddingBottom: "0.5rem" }}>
        <span className="noct-mono" style={{ width: "6rem", color: "var(--noct-text-dim)", fontSize: 12 }}>{name} · {value}</span>
        <span className="noct-display" style={{ fontSize: value }}>Night City</span>
      </div>
    ))}
  </div>
);

export const Families = () => (
  <div style={{ display: "grid", gap: "1.5rem" }}>
    <div>
      <div className="noct-label" style={{ marginBottom: "0.5rem" }}>Display / UI — Rajdhani</div>
      <div className="noct-display" style={{ fontSize: "var(--noct-text-3xl)" }}>Jack into the net</div>
    </div>
    <div>
      <div className="noct-label" style={{ marginBottom: "0.5rem" }}>Mono — JetBrains Mono</div>
      <div className="noct-mono" style={{ fontSize: "var(--noct-text-md)", color: "var(--noct-text-muted)" }}>const uplink = connect(0xdead);</div>
    </div>
    <div>
      <div className="noct-label" style={{ marginBottom: "0.5rem" }}>Label — uppercase mono, wide tracking</div>
      <div className="noct-label">System / status / metadata</div>
    </div>
    <div>
      <div className="noct-label" style={{ marginBottom: "0.5rem" }}>Glitch utility</div>
      <div className="noct-display noct-text-glitch" style={{ fontSize: "var(--noct-text-2xl)" }}>Signal lost</div>
    </div>
  </div>
);
