import type { Meta, StoryObj } from "@storybook/react-vite";

import { Avatar, AvatarFallback, AvatarImage } from "./avatar";

const meta = {
	title: "Primitives/Avatar",
	component: Avatar,
	subcomponents: { AvatarImage, AvatarFallback }
} satisfies Meta<typeof Avatar>;

export default meta;

export const WithFallback: StoryObj<typeof meta> = {
	render: () => (
		<div className="flex items-center gap-3">
			<Avatar>
				<AvatarImage src="https://invalid.example/avatar.png" alt="" />
				<AvatarFallback>JD</AvatarFallback>
			</Avatar>
			<Avatar className="size-12">
				<AvatarFallback>AB</AvatarFallback>
			</Avatar>
		</div>
	)
};
