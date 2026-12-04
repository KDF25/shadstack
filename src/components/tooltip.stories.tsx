import type { Meta, StoryObj } from "@storybook/react-vite";

import { Button } from "./button";
import { Tooltip, TooltipContent, TooltipTrigger } from "./tooltip";

const meta = {
	title: "Overlays/Tooltip",
	component: TooltipContent,
	subcomponents: { Tooltip, TooltipTrigger }
} satisfies Meta<typeof TooltipContent>;

export default meta;

export const Default: StoryObj<typeof meta> = {
	render: () => (
		<Tooltip>
			<TooltipTrigger render={<Button variant="outline" />}>Hover me</TooltipTrigger>
			<TooltipContent>Tooltips need hover — keep essentials visible.</TooltipContent>
		</Tooltip>
	)
};
