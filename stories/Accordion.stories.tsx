import React from "react";
import type { Meta } from "@storybook/react";
import { Accordion } from "@nocturne/react";

const meta: Meta = { title: "Components/Accordion" };
export default meta;

const items = [
  {
    id: "gig",
    title: "Gig briefing",
    content:
      "Fixer wants a clean extraction from the Kabuki market. No flatlines, no heat. Payout: 4,000 eddies on delivery.",
  },
  {
    id: "loadout",
    title: "Loadout",
    content: "Militech shard, ICEbreaker suite v2, one borrowed Kiroshi optic. Travel light.",
  },
  {
    id: "exfil",
    title: "Exfil route",
    content: "Maglev under Watson, switch at the NID checkpoint, safehouse on the third ring.",
  },
];

export const SingleOpen = () => (
  <div style={{ maxWidth: 520 }}>
    <Accordion items={items} defaultOpenIds={["gig"]} />
  </div>
);

export const MultipleOpen = () => (
  <div style={{ maxWidth: 520 }}>
    <Accordion items={items} multiple defaultOpenIds={["gig", "exfil"]} />
  </div>
);
