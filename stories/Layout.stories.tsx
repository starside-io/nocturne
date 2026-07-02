import React from "react";
import type { Meta } from "@storybook/react";
import {
  Panel,
  SectionHeader,
  Divider,
  TopBar,
  Disclosure,
  Dot,
  Badge,
  Button,
} from "@nocturne/react";

const meta: Meta = { title: "Layout/Structure", parameters: { layout: "padded" } };
export default meta;

export const Panels = () => (
  <div style={{ display: "grid", gap: "1.5rem", maxWidth: 720 }}>
    <Panel index="01" tone="yellow" title="System" accent="core" right={<Badge tone="dim">v0.1</Badge>}>
      A panel frames a major section with a glowing rail, a corner notch and a tinted wash.
    </Panel>
    <Panel index="02" tone="cyan" title="Uplink" accent="status" meta="last sync 2m ago">
      Signal locked. Throughput nominal.
    </Panel>
    <Panel index="03" tone="violet" title="Danger" accent="zone">
      Irreversible operations live here.
    </Panel>
  </div>
);

export const SectionHeaders = () => (
  <div style={{ display: "grid", gap: "2rem", maxWidth: 720 }}>
    <SectionHeader index="01" tone="yellow" title="System" accent="core" meta="tokens" />
    <SectionHeader index="02" tone="cyan" title="Netrun" accent="log" meta="live" />
    <SectionHeader index="03" tone="magenta" title="Threats" accent="feed" meta="3 active" />
  </div>
);

export const Dividers = () => (
  <div style={{ maxWidth: 520 }}>
    <p style={{ color: "var(--noct-text-muted)" }}>Above.</p>
    <Divider />
    <p style={{ color: "var(--noct-text-muted)" }}>Between two plain rules.</p>
    <Divider label="section" />
    <p style={{ color: "var(--noct-text-muted)" }}>Below the labelled divider.</p>
  </div>
);

export const TopBarExample = () => (
  <div style={{ margin: "-1rem" }}>
    <TopBar
      brand="Nocturne"
      brandAccent="OS"
      links={[
        { label: "Home", href: "#", current: true },
        { label: "Components", href: "#" },
        { label: "Settings", href: "#" },
      ]}
      status={
        <>
          <Dot tone="success" pulse />
          <span>local</span>
        </>
      }
    />
  </div>
);

export const Disclosures = () => (
  <div style={{ maxWidth: 520, border: "1px solid var(--noct-border)", background: "var(--noct-surface)" }}>
    <Disclosure summary={<span className="noct-label">Advanced</span>} defaultOpen>
      Hidden configuration lives here.
    </Disclosure>
    <Disclosure summary={<span className="noct-label">Danger zone</span>}>
      <Button variant="danger" size="sm">Delete everything</Button>
    </Disclosure>
  </div>
);

export const Dots = () => (
  <div style={{ display: "flex", gap: "1.5rem", alignItems: "center" }}>
    <span><Dot /> idle</span>
    <span><Dot tone="info" pulse /> info</span>
    <span><Dot tone="success" pulse /> online</span>
    <span><Dot tone="danger" pulse /> alert</span>
  </div>
);
