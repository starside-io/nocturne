import React from "react";
import type { Meta } from "@storybook/react";
import { Avatar } from "@nocturne/react";

const meta: Meta = { title: "Components/Avatar" };
export default meta;

export const Sizes = () => (
  <div style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
    <Avatar name="Vincent Vega" size="sm" />
    <Avatar name="Judy Alvarez" size="md" />
    <Avatar name="Panam Palmer" size="lg" />
  </div>
);

export const Tones = () => (
  <div style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
    <Avatar name="Rogue Amendiares" />
    <Avatar name="Johnny Silverhand" tone="primary" />
    <Avatar name="Alt Cunningham" tone="cyan" />
    <Avatar name="Goro Takemura" tone="violet" />
  </div>
);

export const WithImage = () => (
  <div style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
    <Avatar
      name="Night City"
      size="lg"
      tone="cyan"
      src="https://picsum.photos/seed/nightcity/96/96"
    />
    <Avatar name="Night City" size="lg" tone="cyan" />
  </div>
);
