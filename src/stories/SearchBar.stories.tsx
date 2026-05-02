import type { Meta, StoryObj } from "@storybook/react-vite";
import { SearchBar } from "../ui/molecules/SearchBar";

const meta: Meta<typeof SearchBar> = {
  title: "Molecules/SearchBar",
  component: SearchBar,
  tags: ["autodocs"],
  argTypes: {
    placeholder: {
      control: "text",
    },
    onSearch: {
      action: "searched",
    },
  },
};

export default meta;
//------------------------------------------------------------------
type Story = StoryObj<typeof SearchBar>;

export const Default: Story = {
  tags: ['autodocs'],
  args: {
    placeholder: "Search components...",
    onSearch: (value) => console.log("Search:", value),
    buttonText: 'asd'
  },
};
