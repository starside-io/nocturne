import type { Preview } from "@storybook/react";
// Load the whole framework-agnostic system so every story is styled.
import "../packages/css/dist/nocturne.css";
import "./fonts.css";

const preview: Preview = {
  parameters: {
    layout: "centered",
    backgrounds: {
      default: "nocturne",
      values: [{ name: "nocturne", value: "#07070b" }],
    },
    controls: { matchers: { color: /(background|color)$/i } },
  },
  decorators: [
    (Story) => {
      document.documentElement.classList.add("noct");
      document.body.classList.add("noct-root");
      return Story();
    },
  ],
};

export default preview;
