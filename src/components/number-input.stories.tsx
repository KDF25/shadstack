import type { Meta, StoryObj } from "@storybook/react-vite";

import { NumberInput } from "./number-input";

const meta = {
	title: "Primitives/NumberInput",
	component: NumberInput,
	args: { defaultValue: 3, min: 0, max: 10 }
} satisfies Meta<typeof NumberInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Currency: Story = {
	args: {
		defaultValue: 1250,
		min: 0,
		max: undefined,
		step: 50,
		format: { style: "currency", currency: "USD" },
		showSteppers: false
	}
};

export const Invalid: Story = {
	args: { "aria-invalid": true, defaultValue: undefined, placeholder: "Quantity" }
};
