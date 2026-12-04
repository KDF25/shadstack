import type { Meta, StoryObj } from "@storybook/react-vite";

import { Button } from "./button";
import {
	Drawer,
	DrawerClose,
	DrawerContent,
	DrawerDescription,
	DrawerFooter,
	DrawerHeader,
	DrawerTitle,
	DrawerTrigger
} from "./drawer";
import { Label } from "./label";
import { Switch } from "./switch";

const meta = {
	title: "Overlays/Drawer",
	component: Drawer,
	subcomponents: { DrawerTrigger, DrawerContent, DrawerHeader, DrawerFooter },
	args: { swipeDirection: "down" },
	argTypes: {
		swipeDirection: { control: "inline-radio", options: ["down", "up", "left", "right"] }
	},
	parameters: { docs: { story: { inline: false, iframeHeight: 460 } } }
} satisfies Meta<typeof Drawer>;

export default meta;

/** Swipe it down to close — try it on a touch device or with a mouse drag. */
export const BottomSheet: StoryObj<typeof meta> = {
	render: (args) => (
		<Drawer {...args}>
			<DrawerTrigger render={<Button variant="outline" />}>
				Notification settings
			</DrawerTrigger>
			<DrawerContent>
				<DrawerHeader>
					<DrawerTitle>Notifications</DrawerTitle>
					<DrawerDescription>Choose what you want to hear about.</DrawerDescription>
				</DrawerHeader>
				<div className="flex flex-col gap-4 px-4 py-2">
					{["Comments", "Mentions", "Weekly digest"].map((item) => (
						<Label key={item} className="justify-between font-normal">
							{item}
							<Switch defaultChecked={item !== "Weekly digest"} />
						</Label>
					))}
				</div>
				<DrawerFooter>
					<DrawerClose render={<Button />}>Save</DrawerClose>
					<DrawerClose render={<Button variant="outline" />}>Cancel</DrawerClose>
				</DrawerFooter>
			</DrawerContent>
		</Drawer>
	)
};
