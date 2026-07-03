import React from "react";
import type { Meta } from "@storybook/react";
import { Drawer, Button } from "@nocturne/react";

const meta: Meta = { title: "Components/Drawer" };
export default meta;

export const RightSide = () => {
  const [open, setOpen] = React.useState(false);
  return (
    <div>
      <Button onClick={() => setOpen(true)}>Open loadout</Button>
      <Drawer
        open={open}
        onClose={() => setOpen(false)}
        title="Loadout"
        footer={
          <>
            <Button variant="ghost" onClick={() => setOpen(false)}>
              Close
            </Button>
            <Button onClick={() => setOpen(false)}>Equip</Button>
          </>
        }
      >
        <p>Gear staged for the Watson run:</p>
        <ul>
          <li>Militech smart pistol, two clips</li>
          <li>Netrunner deck with fresh ICE breakers</li>
          <li>Ripperdoc-tuned optics, thermal mode</li>
          <li>3,000 eddies for bribes and bar tabs</li>
        </ul>
        <p>
          The fixer says the gig window opens at midnight. Jack in from the roof, delta before
          the corpo patrols rotate.
        </p>
      </Drawer>
    </div>
  );
};

export const LeftSide = () => {
  const [open, setOpen] = React.useState(false);
  return (
    <div>
      <Button variant="cyan" onClick={() => setOpen(true)}>
        Open comms
      </Button>
      <Drawer open={open} onClose={() => setOpen(false)} side="left" title="Comms log">
        <p>Encrypted messages from the last 24 hours:</p>
        <ul>
          <li>Fixer: payment cleared, 4,000 eddies</li>
          <li>Netrunner: subnet ICE upgraded, reroute</li>
          <li>Ripperdoc: chrome install slot at 21:00</li>
        </ul>
      </Drawer>
    </div>
  );
};
