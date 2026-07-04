import React from "react";
import type { Meta } from "@storybook/react";
import { Stepper } from "@nocturne/react";

const meta: Meta = { title: "Components/Stepper" };
export default meta;

const steps = [
  { id: "brief", label: "Brief", hint: "fixer call" },
  { id: "infiltrate", label: "Infiltrate", hint: "kabuki market" },
  { id: "extract", label: "Extract", hint: "the shard" },
  { id: "payout", label: "Payout", hint: "eddies in escrow" },
];

export const MidGig = () => (
  <div style={{ maxWidth: 720 }}>
    <Stepper steps={steps} activeIndex={2} />
  </div>
);

export const Start = () => (
  <div style={{ maxWidth: 720 }}>
    <Stepper steps={steps} activeIndex={0} />
  </div>
);

export const AllDone = () => (
  <div style={{ maxWidth: 720 }}>
    <Stepper steps={steps} activeIndex={4} />
  </div>
);

export const NoHints = () => (
  <div style={{ maxWidth: 520 }}>
    <Stepper
      steps={[
        { id: "scan", label: "Scan" },
        { id: "breach", label: "Breach" },
        { id: "upload", label: "Upload" },
      ]}
      activeIndex={1}
    />
  </div>
);
