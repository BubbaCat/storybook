import type { Meta, StoryObj } from "@storybook/react-vite";
import { Card } from "../ui/organisms/Card";
import { Button } from "../ui/atoms/Button";
import { Badge } from "../ui/atoms/Badge";

const meta: Meta<typeof Card> = {
  title: "Organisms/Card",
  component: Card,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Card>;

export const Default: Story = {
  render: () => (
    <div style={{ maxWidth: 400 }}>
      <Card>
        <Card.Header>
          <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
            Project Alpha
            <Badge color="success" size="sm">Active</Badge>
          </span>
        </Card.Header>
        <Card.Body>
          A sample card organism with header, body, and footer slots.
        </Card.Body>
        <Card.Footer>
          <Button variant="secondary" size="sm">Cancel</Button>
          <Button variant="primary" size="sm">Confirm</Button>
        </Card.Footer>
      </Card>
    </div>
  ),
};

export const Simple: Story = {
  render: () => (
    <div style={{ maxWidth: 360 }}>
      <Card>
        <Card.Body>
          Just a simple card with body content only.
        </Card.Body>
      </Card>
    </div>
  ),
};
