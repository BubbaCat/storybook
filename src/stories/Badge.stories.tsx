import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "../ui/atoms/Badge";

const meta: Meta<typeof Badge> = {
  title: "Atoms/Badge",
  component: Badge,
  tags: ["autodocs"],
  argTypes: {
    color: {
      control: "select",
      options: ["default", "success", "danger", "warning", "info"],
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Badge>;

export const Default: Story = {
  args: {
    color: "default",
    size: "sm",
    children: "Badge",
  },
};

export const AllColors: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
      <Badge color="default">Default</Badge>
      <Badge color="success">Success</Badge>
      <Badge color="danger">Error</Badge>
      <Badge color="warning">Warning</Badge>
      <Badge color="info">Info</Badge>
    </div>
  ),
};
