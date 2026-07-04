import React from "react";
import type { Meta } from "@storybook/react";
import { EmptyState, Button } from "@nocturne/react";

const meta: Meta = { title: "Components/EmptyState" };
export default meta;

export const Default = () => (
  <EmptyState
    icon="//"
    title="No gigs found"
    description="No fixers are calling right now. Check back after the heat dies down in Watson."
  />
);

export const WithAction = () => (
  <EmptyState
    icon="//"
    title="Inbox empty"
    description="No messages on the holo. Ping a fixer to pick up new work."
    action={<Button variant="primary">Ping a fixer</Button>}
  />
);

export const Minimal = () => <EmptyState title="Nothing here" />;
