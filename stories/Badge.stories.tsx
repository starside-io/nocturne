import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Badge } from "@nocturne/react";

const meta: Meta<typeof Badge> = {
  title: "Components/Badge",
  component: Badge,
  args: { children: "online", tone: "cyan" },
  argTypes: {
    tone: {
      control: "select",
      options: ["yellow", "cyan", "magenta", "green", "violet", "orange", "dim"],
    },
  },
};
export default meta;
type Story = StoryObj<typeof Badge>;

export const Default: Story = {};
export const AllTones: Story = {
  render: () => (
    <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
      <Badge tone="yellow">yellow</Badge>
      <Badge tone="cyan">online</Badge>
      <Badge tone="magenta">error</Badge>
      <Badge tone="green">ready</Badge>
      <Badge tone="violet">beta</Badge>
      <Badge tone="orange">pending</Badge>
      <Badge tone="dim">dim</Badge>
    </div>
  ),
};
