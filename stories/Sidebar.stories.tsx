import React from "react";
import type { Meta } from "@storybook/react";
import { Sidebar } from "@nocturne/react";

const meta: Meta = { title: "Components/Sidebar" };
export default meta;

const sections = [
  {
    id: "operations",
    label: "Operations",
    items: [
      { id: "gigs", label: "Gigs" },
      { id: "contracts", label: "Contracts" },
      { id: "fixers", label: "Fixers" },
    ],
  },
  {
    id: "net",
    label: "Net",
    items: [
      { id: "daemons", label: "Daemons" },
      { id: "ice", label: "ICE" },
      { id: "uplinks", label: "Uplinks", badge: "3" },
    ],
  },
];

const Demo = () => {
  const [activeId, setActiveId] = React.useState("gigs");

  return (
    <div
      style={{
        display: "flex",
        height: 420,
        border: "1px solid var(--noct-border)",
        overflow: "hidden",
      }}
    >
      <Sidebar
        sections={sections}
        activeId={activeId}
        onSelect={setActiveId}
        header={
          <span
            style={{
              fontFamily: "var(--noct-font-display)",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "var(--noct-tracking-logo)",
              color: "var(--noct-text)",
            }}
          >
            Nocturne<span style={{ color: "var(--noct-primary)" }}>OS</span>
          </span>
        }
        footer={<span>v0.1.0 / watson node</span>}
      />
      <div
        style={{
          flex: 1,
          padding: "1.5rem",
          fontFamily: "var(--noct-font-mono)",
          fontSize: "var(--noct-text-sm)",
          color: "var(--noct-text-dim)",
        }}
      >
        Active view: {activeId}
      </div>
    </div>
  );
};

export const Rail = () => <Demo />;

export const WithLinks = () => (
  <div style={{ display: "flex", height: 420, border: "1px solid var(--noct-border)" }}>
    <Sidebar
      sections={[
        {
          id: "nav",
          items: [
            { id: "home", label: "Home", href: "#" },
            { id: "gigs", label: "Gigs", href: "#", badge: "12" },
            { id: "settings", label: "Settings", href: "#" },
          ],
        },
      ]}
      activeId="gigs"
      footer={<span>uplink stable</span>}
    />
    <div style={{ flex: 1, padding: "1.5rem", color: "var(--noct-text-dim)" }}>
      Anchor-based navigation.
    </div>
  </div>
);
