import React from "react";
import type { Meta } from "@storybook/react";
import { Tag } from "@nocturne/react";

const meta: Meta = { title: "Components/Tag" };
export default meta;

export const AllTones = () => (
  <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
    <Tag>solo</Tag>
    <Tag tone="primary">netrunner</Tag>
    <Tag tone="cyan">techie</Tag>
    <Tag tone="violet">nomad</Tag>
    <Tag tone="danger">cyberpsycho</Tag>
    <Tag tone="success">verified fixer</Tag>
  </div>
);

export const Removable = () => {
  const [tags, setTags] = React.useState(["Watson", "Kabuki", "Arasaka Waterfront", "Northside"]);
  return (
    <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
      {tags.map((tag) => (
        <Tag key={tag} tone="cyan" onRemove={() => setTags(tags.filter((t) => t !== tag))}>
          {tag}
        </Tag>
      ))}
    </div>
  );
};
