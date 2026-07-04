import React from "react";
import type { Meta } from "@storybook/react";
import { DropdownMenu } from "@nocturne/react";

const meta: Meta = { title: "Components/DropdownMenu" };
export default meta;

export const Basic = () => (
  <DropdownMenu
    label="Gig actions"
    items={[
      { id: "accept", label: "Accept gig", hint: "Enter", onSelect: () => console.log("accepted") },
      { id: "haggle", label: "Haggle eddies", hint: "H" },
      { id: "trace", label: "Trace client uplink", hint: "T" },
      { id: "ghost", label: "Ghost the fixer", disabled: true },
      { id: "burn", label: "Burn contact", danger: true, onSelect: () => console.log("burned") },
    ]}
  />
);

export const RightAligned = () => (
  <div style={{ display: "flex", justifyContent: "flex-end", width: 360 }}>
    <DropdownMenu
      label="Netrunner ops"
      align="right"
      items={[
        { id: "breach", label: "Breach protocol" },
        { id: "ping", label: "Ping subnet", hint: "Ctrl+P" },
        { id: "ice", label: "Deploy ICE pick" },
        { id: "flatline", label: "Flatline daemon", danger: true },
      ]}
    />
  </div>
);
