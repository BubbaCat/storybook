import type { Preview } from "@storybook/react-vite";
import "../src/ui/tokens/tokens.css";
import { decorateStory } from "storybook/internal/preview-api";

const preview: Preview = {
  parameters: {
    decorateStory: {
      decorator: (storyFn, context) => {}
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: {
      default: "light",
      values: [
        { name: "light", value: "#ffffff" },
        { name: "dark", value: "#0f172a" },
      ],
    },
    a11y: {
      test: "todo",
    },
  },
};

export default preview;
