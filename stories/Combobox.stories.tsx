import React from "react";
import type { Meta } from "@storybook/react";
import { Combobox } from "@nocturne/react";

const meta: Meta = { title: "Components/Combobox" };
export default meta;

const fixers = [
  { value: "rogue", label: "Rogue (Afterlife)" },
  { value: "wakako", label: "Wakako (Westbrook)" },
  { value: "regina", label: "Regina (Watson)" },
  { value: "padre", label: "Padre (Heywood)" },
  { value: "dakota", label: "Dakota (Badlands)" },
  { value: "muamar", label: "Muamar (Santo Domingo)" },
];

export const Basic = () => (
  <div style={{ width: 320 }}>
    <Combobox
      label="Fixer"
      placeholder="Search the network"
      options={fixers}
      onSelect={(v) => console.log("fixer:", v)}
    />
  </div>
);

export const WithDefault = () => (
  <div style={{ width: 320 }}>
    <Combobox
      label="Fixer"
      options={fixers}
      defaultValue="regina"
      emptyText="No fixer on that channel"
    />
  </div>
);

export const Controlled = () => {
  const [fixer, setFixer] = React.useState("rogue");
  return (
    <div style={{ width: 320, display: "grid", gap: "1rem" }}>
      <Combobox label="Fixer" options={fixers} value={fixer} onSelect={setFixer} />
      <span style={{ fontFamily: "monospace", fontSize: 12 }}>
        contract routed to: {fixer}
      </span>
    </div>
  );
};
