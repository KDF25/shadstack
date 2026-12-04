import type { Meta, StoryObj } from "@storybook/react-vite";

import { CopyButton } from "./copy-button";

const meta = {
	title: "Primitives/CopyButton",
	component: CopyButton,
	args: { value: "ord_8f2k1x9q4m" }
} satisfies Meta<typeof CopyButton>;

export default meta;

export const Inline: StoryObj<typeof meta> = {
	render: (args) => (
		<div className="flex items-center gap-1 text-sm">
			<code className="truncate rounded bg-muted px-1.5 py-0.5">{args.value}</code>
			<CopyButton {...args} />
		</div>
	)
};
