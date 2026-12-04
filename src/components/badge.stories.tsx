import type { Meta, StoryObj } from "@storybook/react-vite";

import { Badge } from "./badge";

const meta = {
	title: "Primitives/Badge",
	component: Badge,
	args: { children: "Badge" },
	argTypes: {
		variant: {
			control: "select",
			options: ["default", "secondary", "outline", "destructive", "success", "warning"]
		}
	}
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Variants: Story = {
	render: () => (
		<div className="flex flex-wrap gap-2">
			<Badge>Default</Badge>
			<Badge variant="secondary">Secondary</Badge>
			<Badge variant="outline">Outline</Badge>
			<Badge variant="success">Active</Badge>
			<Badge variant="warning">Pending</Badge>
			<Badge variant="destructive">Failed</Badge>
		</div>
	)
};
