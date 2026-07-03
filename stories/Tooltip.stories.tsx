import React from "react";
import type { Meta } from "@storybook/react";
import { Tooltip, Button } from "@nocturne/react";

const meta: Meta = { title: "Components/Tooltip" };
export default meta;

export const Sides = () => (
  <div
    style={{
      display: "flex",
      gap: "2rem",
      alignItems: "center",
      justifyContent: "center",
      padding: "5rem",
    }}
  >
    <Tooltip label="Scan the Watson subnet" side="top">
      <Button variant="secondary">Top</Button>
    </Tooltip>
    <Tooltip label="Ping the fixer for intel" side="bottom">
      <Button variant="secondary">Bottom</Button>
    </Tooltip>
    <Tooltip label="Route eddies to escrow" side="left">
      <Button variant="secondary">Left</Button>
    </Tooltip>
    <Tooltip label="Jack in to the uplink" side="right">
      <Button variant="secondary">Right</Button>
    </Tooltip>
  </div>
);

export const OnText = () => (
  <p style={{ padding: "4rem", maxWidth: 480 }}>
    The netrunner left a{" "}
    <Tooltip label="Encrypted drop, Watson docks, 02:00">
      <a href="#drop">dead drop</a>
    </Tooltip>{" "}
    with the coordinates. Hover or focus the link to decode it.
  </p>
);
