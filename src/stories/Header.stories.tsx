import type { Meta, StoryObj } from "@storybook/react-vite";
import { Header } from "../ui/organisms/Header";
import { Button } from "../ui/atoms/Button";
import { Badge } from "../ui/atoms/Badge";

const meta: Meta<typeof Header> = {
  title: "Organisms/Header",
  component: Header,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Header>;

export const Default: Story = {
  render: () => (
    <Header
      title="My App"
      actions={
        <>
          <Badge color="info">v2.0</Badge>
          <Button variant="ghost" size="sm">Settings</Button>
        </>
      }
    />
  ),
};
