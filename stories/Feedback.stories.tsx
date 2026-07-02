import React from "react";
import type { Meta } from "@storybook/react";
import { Alert, Progress, StatTile, Skeleton, TaskChip, Tabs } from "@nocturne/react";

const meta: Meta = { title: "Components/Feedback" };
export default meta;

export const Alerts = () => (
  <div style={{ display: "grid", gap: "0.75rem", width: 380 }}>
    <Alert tone="info" title="Sync complete">42 sessions indexed.</Alert>
    <Alert tone="warning" title="Low signal">Reconnecting to relay.</Alert>
    <Alert tone="danger" title="Flatlined">Index rebuild failed, timeout after 30s.</Alert>
    <Alert tone="success" title="Saved">Config written to disk.</Alert>
  </div>
);

export const ProgressBars = () => (
  <div style={{ display: "grid", gap: "1rem", width: 360 }}>
    <Progress label="Sync" value={62} />
    <Progress label="Upload" value={88} tone="cyan" />
    <Progress label="Danger" value={30} tone="magenta" />
    <Progress label="Healthy" value={95} tone="green" />
  </div>
);

export const Stats = () => (
  <div style={{ display: "flex", gap: "1rem" }}>
    <StatTile label="Uptime" value="99.9" delta="+0.2" tone="green" />
    <StatTile label="Eddies" value="12.4k" tone="yellow" />
    <StatTile label="Threats" value={3} tone="magenta" />
  </div>
);

export const Skeletons = () => (
  <div style={{ display: "grid", gap: "0.5rem", width: 320 }}>
    <Skeleton height="1.5rem" width="70%" />
    <Skeleton height="1rem" width="100%" />
    <Skeleton height="1rem" width="40%" />
  </div>
);

export const Tasks = () => (
  <div style={{ display: "grid", gap: "0.5rem", width: 360 }}>
    <TaskChip taskId="t-4821" status="running" description="Rebuilding search index…" />
    <TaskChip taskId="t-4820" status="completed" description="Synced 42 sessions." />
    <TaskChip taskId="t-4819" status="failed" description="Fetch timed out." />
  </div>
);

export const TabsExample = () => (
  <div style={{ width: 420 }}>
    <Tabs
      tabs={[
        { id: "o", label: "Overview", content: "Overview content." },
        { id: "l", label: "Logs", content: "Streaming logs…" },
        { id: "c", label: "Config", content: "Config editor." },
      ]}
    />
  </div>
);
