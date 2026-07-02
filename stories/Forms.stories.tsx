import React from "react";
import type { Meta } from "@storybook/react";
import { Field, Input, Textarea, Select, Checkbox } from "@nocturne/react";

const meta: Meta = { title: "Components/Forms" };
export default meta;

export const AllControls = () => (
  <div style={{ display: "grid", gap: "1rem", width: 360 }}>
    <Field label="Handle" hint="Your street name." htmlFor="handle">
      <Input id="handle" placeholder="V" />
    </Field>
    <Field label="District" htmlFor="district">
      <Select id="district">
        <option>Watson</option>
        <option>Westbrook</option>
        <option>Pacifica</option>
      </Select>
    </Field>
    <Field label="Note" htmlFor="note">
      <Textarea id="note" placeholder="Leave a message for the fixer…" />
    </Field>
    <Field label="Invalid" error="This field is required." htmlFor="bad">
      <Input id="bad" invalid defaultValue="bad value" />
    </Field>
    <Checkbox id="enc" label="Encrypt uplink" defaultChecked />
  </div>
);
