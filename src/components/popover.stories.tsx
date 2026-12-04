import type { Meta, StoryObj } from "@storybook/react-vite";

import { Button } from "./button";
import { Input } from "./input";
import { Label } from "./label";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";

const meta = {
	title: "Overlays/Popover",
	component: PopoverContent,
	subcomponents: { Popover, PopoverTrigger },
	parameters: { docs: { story: { inline: false, iframeHeight: 300 } } }
} satisfies Meta<typeof PopoverContent>;

export default meta;

export const Default: StoryObj<typeof meta> = {
	render: () => (
		<Popover>
			<PopoverTrigger render={<Button variant="outline" />}>Set width</PopoverTrigger>
			<PopoverContent className="flex flex-col gap-2">
				<Label htmlFor="popover-width">Width</Label>
				<Input id="popover-width" defaultValue="100%" />
			</PopoverContent>
		</Popover>
	)
};
