import type { Meta, StoryObj } from "@storybook/react-vite";

import { Input } from "./input";

const meta = {
	title: "Primitives/Input",
	component: Input,
	args: { placeholder: "you@example.com", type: "email" }
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Invalid: Story = { args: { "aria-invalid": true, defaultValue: "wrong@" } };
export const Disabled: Story = { args: { disabled: true } };
export const File: Story = { args: { type: "file", placeholder: undefined } };
