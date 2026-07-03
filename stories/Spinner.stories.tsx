import React from "react";
import type { Meta } from "@storybook/react";
import { Spinner } from "@nocturne/react";

const meta: Meta = { title: "Components/Spinner" };
export default meta;

export const Sizes = () => (
  <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
    <Spinner size="sm" />
    <Spinner size="md" />
    <Spinner size="lg" />
  </div>
);

export const Tones = () => (
  <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
    <Spinner tone="primary" label="Uploading daemon" />
    <Spinner tone="cyan" label="Breaching ICE" />
  </div>
);

export const InContext = () => (
  <div
    style={{
      display: "flex",
      gap: "0.75rem",
      alignItems: "center",
      fontFamily: "var(--noct-font-mono)",
      fontSize: "var(--noct-text-sm)",
      color: "var(--noct-text-dim)",
      textTransform: "uppercase",
      letterSpacing: "var(--noct-tracking-wider)",
    }}
  >
    <Spinner size="sm" tone="cyan" label="Jacking in" />
    Jacking in
  </div>
);
