import type { Meta, StoryObj } from "@storybook/react-vite";

import { Button } from "./button";
import { EmptyState, ErrorState, LoadingState } from "./states";

const meta = {
	title: "Layout/States",
	component: EmptyState,
	subcomponents: { ErrorState, LoadingState }
} satisfies Meta<typeof EmptyState>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {
	args: {
		title: "No projects yet",
		description: "Create your first project to get started.",
		action: <Button size="sm">New project</Button>
	}
};

export const Error: Story = { render: () => <ErrorState onRetry={() => undefined} /> };

export const Loading: Story = { render: () => <LoadingState /> };
