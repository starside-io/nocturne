import React from "react";
import type { Meta } from "@storybook/react";
import { Switch } from "@nocturne/react";

const meta: Meta = { title: "Components/Switch" };
export default meta;

export const Basic = () => (
  <div style={{ display: "grid", gap: "0.75rem" }}>
    <Switch label="Encrypt uplink" defaultChecked />
    <Switch label="Ghost mode" />
    <Switch label="Broadcast to fixer network" />
  </div>
);

export const Disabled = () => (
  <div style={{ display: "grid", gap: "0.75rem" }}>
    <Switch label="ICE breaker (subscription lapsed)" disabled />
    <Switch label="Blackwall filter (locked on)" disabled defaultChecked />
  </div>
);

export const Controlled = () => {
  const [on, setOn] = React.useState(false);
  return (
    <div style={{ display: "grid", gap: "1rem" }}>
      <Switch
        label="Trace scrambler"
        checked={on}
        onChange={(e) => setOn(e.target.checked)}
      />
      <span style={{ fontFamily: "monospace", fontSize: 12 }}>
        scrambler: {on ? "ON" : "OFF"}
      </span>
    </div>
  );
};
