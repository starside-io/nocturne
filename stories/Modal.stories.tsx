import React from "react";
import type { Meta } from "@storybook/react";
import { Modal, Button } from "@nocturne/react";

const meta: Meta = { title: "Components/Modal" };
export default meta;

export const Basic = () => {
  const [open, setOpen] = React.useState(false);
  return (
    <div>
      <Button onClick={() => setOpen(true)}>Open uplink</Button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Uplink request"
        footer={
          <>
            <Button variant="ghost" onClick={() => setOpen(false)}>
              Abort
            </Button>
            <Button onClick={() => setOpen(false)}>Jack in</Button>
          </>
        }
      >
        A fixer in Watson wants a direct uplink to your deck. Payment is 4,000 eddies on
        completion, half up front. Accept the handshake?
      </Modal>
    </div>
  );
};

export const Danger = () => {
  const [open, setOpen] = React.useState(false);
  return (
    <div>
      <Button variant="danger" onClick={() => setOpen(true)}>
        Flatline construct
      </Button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        tone="danger"
        title="Confirm wipe"
        footer={
          <>
            <Button variant="ghost" onClick={() => setOpen(false)}>
              Keep it
            </Button>
            <Button variant="danger" onClick={() => setOpen(false)}>
              Wipe it
            </Button>
          </>
        }
      >
        This will flatline the engram construct permanently. No backups, no ripperdoc can bring
        it back. The ICE around this decision is one-way.
      </Modal>
    </div>
  );
};
