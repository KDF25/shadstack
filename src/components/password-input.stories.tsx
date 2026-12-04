import type { Meta, StoryObj } from "@storybook/react-vite";

import { PasswordInput } from "./password-input";

const meta = {
	title: "Primitives/PasswordInput",
	component: PasswordInput,
	args: { placeholder: "Password", defaultValue: "correct horse battery staple" }
} satisfies Meta<typeof PasswordInput>;

export default meta;
export const Default: StoryObj<typeof meta> = {};
