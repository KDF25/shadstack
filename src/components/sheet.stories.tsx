import type { Meta, StoryObj } from "@storybook/react-vite";
import { FilterIcon } from "lucide-react";

import { Button } from "./button";
import { Input } from "./input";
import { Label } from "./label";
import {
	Sheet,
	SheetBody,
	SheetContent,
	SheetDescription,
	SheetFooter,
	SheetHeader,
	SheetTitle,
	SheetTrigger
} from "./sheet";

const meta = {
	title: "Overlays/Sheet",
	component: SheetContent,
	subcomponents: { Sheet, SheetTrigger, SheetHeader, SheetBody, SheetFooter },
	args: { side: "right" },
	argTypes: {
		side: { control: "inline-radio", options: ["right", "left", "top", "bottom"] }
	},
	parameters: { docs: { story: { inline: false, iframeHeight: 420 } } }
} satisfies Meta<typeof SheetContent>;

export default meta;

/** Full width on mobile, 24rem on desktop. */
export const Filters: StoryObj<typeof meta> = {
	render: (args) => (
		<Sheet>
			<SheetTrigger render={<Button variant="outline" />}>
				<FilterIcon /> Filters
			</SheetTrigger>
			<SheetContent {...args}>
				<SheetHeader>
					<SheetTitle>Filters</SheetTitle>
					<SheetDescription>Narrow down the list.</SheetDescription>
				</SheetHeader>
				<SheetBody className="flex flex-col gap-2">
					<Label htmlFor="sheet-search">Search</Label>
					<Input id="sheet-search" placeholder="Name or email" />
				</SheetBody>
				<SheetFooter>
					<Button>Apply</Button>
				</SheetFooter>
			</SheetContent>
		</Sheet>
	)
};
