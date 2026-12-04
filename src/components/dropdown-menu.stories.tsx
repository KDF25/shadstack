import type { Meta, StoryObj } from "@storybook/react-vite";
import { CopyIcon, MoreHorizontalIcon, PencilIcon, Trash2Icon } from "lucide-react";

import { Button } from "./button";
import {
	DropdownMenu,
	DropdownMenuCheckboxItem,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuShortcut,
	DropdownMenuTrigger
} from "./dropdown-menu";

const meta = {
	title: "Overlays/DropdownMenu",
	component: DropdownMenuContent,
	subcomponents: { DropdownMenu, DropdownMenuTrigger, DropdownMenuItem },
	parameters: { docs: { story: { inline: false, iframeHeight: 320 } } }
} satisfies Meta<typeof DropdownMenuContent>;

export default meta;

/** Items get taller and shortcuts disappear on touch screens. */
export const Actions: StoryObj<typeof meta> = {
	render: () => (
		<DropdownMenu>
			<DropdownMenuTrigger
				render={<Button variant="outline" size="icon" aria-label="Actions" />}
			>
				<MoreHorizontalIcon />
			</DropdownMenuTrigger>
			<DropdownMenuContent align="start">
				<DropdownMenuGroup>
					<DropdownMenuLabel>Actions</DropdownMenuLabel>
					<DropdownMenuItem onClick={() => console.log("edit")}>
						<PencilIcon /> Edit <DropdownMenuShortcut>⌘E</DropdownMenuShortcut>
					</DropdownMenuItem>
					<DropdownMenuItem>
						<CopyIcon /> Duplicate <DropdownMenuShortcut>⌘D</DropdownMenuShortcut>
					</DropdownMenuItem>
				</DropdownMenuGroup>
				<DropdownMenuCheckboxItem defaultChecked>Pinned</DropdownMenuCheckboxItem>
				<DropdownMenuSeparator />
				<DropdownMenuItem variant="destructive">
					<Trash2Icon /> Delete
				</DropdownMenuItem>
			</DropdownMenuContent>
		</DropdownMenu>
	)
};
