import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Card, Badge, Button } from "@nocturne/react";

const meta: Meta<typeof Card> = {
  title: "Components/Card",
  component: Card,
  args: { title: "Uplink", accent: "yellow" },
  argTypes: {
    accent: {
      control: "select",
      options: ["yellow", "cyan", "magenta", "violet", "green", "none"],
    },
  },
};
export default meta;
type Story = StoryObj<typeof Card>;

export const Default: Story = {
  render: (args) => (
    <div style={{ width: 320 }}>
      <Card {...args} right={<Badge tone="green">online</Badge>}>
        Signal locked. Throughput nominal.
        <div style={{ marginTop: "1rem" }}>
          <Button size="sm" variant="cyan">Details</Button>
        </div>
      </Card>
    </div>
  ),
};

export const Accents: Story = {
  render: () => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 220px)", gap: "1rem" }}>
      {(["yellow", "cyan", "magenta", "violet", "green", "none"] as const).map((a) => (
        <Card key={a} title={a} accent={a}>
          Accent rail {a}.
        </Card>
      ))}
    </div>
  ),
};
