import type { Meta, StoryObj } from "@storybook/react-vite";
import { MoreHorizontalIcon } from "lucide-react";

import { Button } from "./button";
import {
	Card,
	CardAction,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle
} from "./card";

const meta = {
	title: "Layout/Card",
	component: Card
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

function ExampleCard() {
	return (
		<Card>
			<CardHeader>
				<CardTitle>Team plan</CardTitle>
				<CardDescription>Up to 10 members, shared workspace.</CardDescription>
				<CardAction>
					<Button variant="ghost" size="icon-sm" aria-label="More">
						<MoreHorizontalIcon />
					</Button>
				</CardAction>
			</CardHeader>
			<CardContent className="text-sm text-muted-foreground">
				Billing renews on the 1st of every month.
			</CardContent>
			<CardFooter>
				<Button variant="outline">Cancel plan</Button>
				<Button>Upgrade</Button>
			</CardFooter>
		</Card>
	);
}

export const Default: Story = { render: () => <ExampleCard /> };

/**
 * The card adapts to its own width, not the window:
 * in a narrow column the footer buttons stack even on desktop.
 */
export const ContainerAware: Story = {
	render: () => (
		<div className="grid gap-4 md:grid-cols-[18rem_1fr]">
			<ExampleCard />
			<ExampleCard />
		</div>
	)
};
