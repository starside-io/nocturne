import React from "react";
import type { Meta } from "@storybook/react";
import { Slider } from "@nocturne/react";

const meta: Meta = { title: "Components/Slider" };
export default meta;

export const Basic = () => (
  <div style={{ width: 320 }}>
    <Slider label="Signal gain" defaultValue={40} showValue />
  </div>
);

export const NoLabel = () => (
  <div style={{ width: 320 }}>
    <Slider defaultValue={65} />
  </div>
);

export const Steps = () => (
  <div style={{ width: 320 }}>
    <Slider
      label="Overclock (risk of flatline past 80)"
      min={0}
      max={100}
      step={10}
      defaultValue={50}
      showValue
    />
  </div>
);

export const Controlled = () => {
  const [eddies, setEddies] = React.useState(1200);
  return (
    <div style={{ width: 320, display: "grid", gap: "1rem" }}>
      <Slider
        label="Fixer cut (eddies)"
        min={0}
        max={5000}
        step={100}
        value={eddies}
        showValue
        onChange={(e) => setEddies(Number(e.target.value))}
      />
      <span style={{ fontFamily: "monospace", fontSize: 12 }}>
        payout after cut: {5000 - eddies}
      </span>
    </div>
  );
};

export const Disabled = () => (
  <div style={{ width: 320 }}>
    <Slider label="Cyberware capacity (maxed)" defaultValue={100} showValue disabled />
  </div>
);
