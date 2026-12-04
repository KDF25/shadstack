import type { Meta, StoryObj } from "@storybook/react-vite";

import { Button } from "./button";
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger
} from "./dialog";
import { Input } from "./input";
import { Label } from "./label";

const meta = {
	title: "Overlays/Dialog",
	component: DialogContent,
	subcomponents: { Dialog, DialogTrigger, DialogHeader, DialogFooter, DialogTitle },
	args: { size: "md" },
	argTypes: {
		size: { control: "inline-radio", options: ["sm", "md", "lg", "xl", "full"] }
	},
	parameters: { docs: { story: { inline: false, iframeHeight: 420 } } }
} satisfies Meta<typeof DialogContent>;

export default meta;

/** Opens as a bottom sheet on the Mobile viewport and as a centered window on desktop. */
export const Responsive: StoryObj<typeof meta> = {
	render: (args) => (
		<Dialog>
			<DialogTrigger render={<Button variant="outline" />}>Edit profile</DialogTrigger>
			<DialogContent {...args}>
				<DialogHeader>
					<DialogTitle>Edit profile</DialogTitle>
					<DialogDescription>Changes are saved when you press Save.</DialogDescription>
				</DialogHeader>
				<div className="flex flex-col gap-2">
					<Label htmlFor="dialog-name">Name</Label>
					<Input id="dialog-name" defaultValue="Jane Doe" />
				</div>
				<DialogFooter>
					<DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
					<Button>Save</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	)
};
