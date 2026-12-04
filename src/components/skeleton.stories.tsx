import type { Meta, StoryObj } from "@storybook/react-vite";

import { Skeleton } from "./skeleton";

const meta = {
	title: "Primitives/Skeleton",
	component: Skeleton
} satisfies Meta<typeof Skeleton>;

export default meta;

export const Card: StoryObj<typeof meta> = {
	render: () => (
		<div className="flex items-center gap-4">
			<Skeleton className="size-12 rounded-full" />
			<div className="flex flex-1 flex-col gap-2">
				<Skeleton className="h-4 w-1/2" />
				<Skeleton className="h-4 w-3/4" />
			</div>
		</div>
	)
};
