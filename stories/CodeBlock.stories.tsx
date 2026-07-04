import React from "react";
import type { Meta } from "@storybook/react";
import { CodeBlock } from "@nocturne/react";

const meta: Meta = { title: "Components/CodeBlock" };
export default meta;

const daemon = `async function uploadDaemon(target: Ice) {
  const breach = await jackIn(target, { ram: 6 });
  breach.queue("ping", "short_circuit");
  return breach.execute();
}`;

export const Default = () => (
  <div style={{ maxWidth: 560 }}>
    <CodeBlock title="daemon.ts" language="ts" code={daemon} />
  </div>
);

export const WithLineNumbers = () => (
  <div style={{ maxWidth: 560 }}>
    <CodeBlock title="breach-protocol.ts" language="ts" code={daemon} showLineNumbers />
  </div>
);

export const ShellSnippet = () => (
  <div style={{ maxWidth: 560 }}>
    <CodeBlock
      language="sh"
      code={"netrunner --target arasaka.corp --daemon ping\nnetrunner --collect eddies"}
      showLineNumbers
    />
  </div>
);
