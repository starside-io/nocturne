import React from "react";
import type { Meta } from "@storybook/react";
import { Button, CommandPalette } from "@nocturne/react";

const meta: Meta = { title: "Components/CommandPalette" };
export default meta;

const commands = [
  { id: "jack-in", label: "Jack in", hint: "Ctrl+J", group: "Netrun" },
  { id: "trace-uplink", label: "Trace uplink", hint: "watson relay", group: "Netrun" },
  { id: "flatline-daemon", label: "Flatline daemon", hint: "danger", group: "Netrun" },
  { id: "gig-board", label: "Open gig board", hint: "3 new", group: "Operations" },
  { id: "call-fixer", label: "Call fixer", hint: "kabuki", group: "Operations" },
  { id: "transfer-eddies", label: "Transfer eddies", hint: "escrow", group: "Operations" },
];

const Demo = () => {
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div style={{ minHeight: 320 }}>
      <Button variant="secondary" onClick={() => setOpen(true)}>
        Open palette (Ctrl+K)
      </Button>
      <CommandPalette
        open={open}
        onClose={() => setOpen(false)}
        commands={commands.map((c) => ({
          ...c,
          onSelect: () => console.log(`[cmdk] ${c.label}`),
        }))}
      />
    </div>
  );
};

export const Launcher = () => <Demo />;
