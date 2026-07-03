import React from "react";
import type { Meta } from "@storybook/react";
import { Radio, RadioGroup } from "@nocturne/react";

const meta: Meta = { title: "Components/Radio" };
export default meta;

export const Single = () => (
  <div style={{ display: "grid", gap: "0.75rem" }}>
    <Radio name="uplink" value="direct" label="Direct uplink" defaultChecked />
    <Radio name="uplink" value="proxy" label="Proxy through Watson relay" />
    <Radio name="uplink" value="dead" label="Dead channel" disabled />
  </div>
);

export const Group = () => (
  <RadioGroup
    name="district"
    label="Drop point"
    defaultValue="watson"
    options={[
      { value: "watson", label: "Watson" },
      { value: "westbrook", label: "Westbrook" },
      { value: "pacifica", label: "Pacifica" },
      { value: "badlands", label: "Badlands (fixer offline)", disabled: true },
    ]}
    onChange={(v) => console.log("drop point:", v)}
  />
);

export const Row = () => (
  <RadioGroup
    name="payout"
    label="Payout"
    direction="row"
    defaultValue="eddies"
    options={[
      { value: "eddies", label: "Eddies" },
      { value: "chrome", label: "Chrome" },
      { value: "favors", label: "Favors" },
    ]}
  />
);

export const Controlled = () => {
  const [value, setValue] = React.useState("netrunner");
  return (
    <div style={{ display: "grid", gap: "1rem" }}>
      <RadioGroup
        name="role"
        label="Crew role"
        value={value}
        onChange={setValue}
        options={[
          { value: "netrunner", label: "Netrunner" },
          { value: "solo", label: "Solo" },
          { value: "techie", label: "Techie" },
        ]}
      />
      <span style={{ fontFamily: "monospace", fontSize: 12 }}>
        selected: {value}
      </span>
    </div>
  );
};
