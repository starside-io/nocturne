import React from "react";
import type { Meta } from "@storybook/react";
import { Toast, ToastStack, Button } from "@nocturne/react";

const meta: Meta = { title: "Components/Toast" };
export default meta;

export const Tones = () => (
  <div style={{ display: "grid", gap: "0.5rem", width: 380 }}>
    <Toast tone="info" title="Netrunner online">
      Uplink to the Watson subnet is live.
    </Toast>
    <Toast tone="success" title="Transfer complete">
      2,500 eddies landed in your account.
    </Toast>
    <Toast tone="warning" title="ICE detected">
      Black ICE two nodes ahead. Route around it.
    </Toast>
    <Toast tone="danger" title="Connection flatlined">
      The fixer cut the line. Job is burned.
    </Toast>
  </div>
);

export const Dismissible = () => {
  const [visible, setVisible] = React.useState(true);
  return (
    <div style={{ display: "grid", gap: "0.5rem", width: 380 }}>
      {visible ? (
        <Toast tone="success" title="Chrome installed" onDismiss={() => setVisible(false)}>
          Ripperdoc finished the install. You are preem to go.
        </Toast>
      ) : (
        <Button variant="secondary" onClick={() => setVisible(true)}>
          Reset toast
        </Button>
      )}
    </div>
  );
};

export const AutoDismissStack = () => {
  const [toasts, setToasts] = React.useState<number[]>([]);
  const push = () => setToasts((t) => [...t, Date.now()]);
  const remove = (id: number) => setToasts((t) => t.filter((x) => x !== id));
  return (
    <div>
      <Button onClick={push}>Ping the net</Button>
      <ToastStack position="bottom-right">
        {toasts.map((id) => (
          <Toast
            key={id}
            tone="info"
            title="Ping sent"
            duration={4000}
            onDismiss={() => remove(id)}
          >
            Subnet echo received. Auto-clears in 4s.
          </Toast>
        ))}
      </ToastStack>
    </div>
  );
};
