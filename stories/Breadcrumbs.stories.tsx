import React from "react";
import type { Meta } from "@storybook/react";
import { Breadcrumbs } from "@nocturne/react";

const meta: Meta = { title: "Components/Breadcrumbs" };
export default meta;

export const Trail = () => (
  <Breadcrumbs
    items={[
      { label: "Night City", href: "#" },
      { label: "Watson", href: "#" },
      { label: "Kabuki", href: "#" },
      { label: "Gig: The Heist" },
    ]}
  />
);

export const CustomSeparator = () => (
  <Breadcrumbs
    separator=">"
    items={[
      { label: "Net", href: "#" },
      { label: "Uplinks", href: "#" },
      { label: "Daemon 07" },
    ]}
  />
);

export const SingleLevel = () => <Breadcrumbs items={[{ label: "Dashboard" }]} />;
