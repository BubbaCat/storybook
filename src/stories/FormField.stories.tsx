import type { Meta, StoryObj } from "@storybook/react-vite";
import { FormField } from "../ui/molecules/FormField";
import { Input } from "../ui/atoms/Input";

const meta: Meta<typeof FormField> = {
  title: "Molecules/FormField",
  component: FormField,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof FormField>;

export const Default: Story = {
  args: {
    label: "Username",
    htmlFor: "username",
    hint: "Must be unique",
    children: <Input id="username" placeholder="Enter username" />,
  },
};

export const WithError: Story = {
  args: {
    label: "Email",
    htmlFor: "email-err",
    children: (
      <Input
        id="email-err"
        placeholder="email@example.com"
        error
        errorMessage="Invalid email format"
      />
    ),
  },
};

export const WithoutHint: Story = {
  args: {
    label: "Password",
    htmlFor: "password",
    children: <Input id="password" type="password" placeholder="Enter password" />,
  },
};
