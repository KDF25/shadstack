import type { Meta, StoryObj } from "@storybook/react-vite";

import { AutoGrid } from "./auto-grid";
import { Card, CardDescription, CardHeader, CardTitle } from "./card";

const meta = {
	title: "Layout/AutoGrid",
	component: AutoGrid,
	args: { minItemWidth: "14rem" }
} satisfies Meta<typeof AutoGrid>;

export default meta;

/** No breakpoints: the number of columns follows the available width. */
export const Cards: StoryObj<typeof meta> = {
	render: (args) => (
		<AutoGrid {...args}>
			{["Starter", "Team", "Business", "Enterprise", "Custom"].map((name) => (
				<Card key={name}>
					<CardHeader>
						<CardTitle>{name}</CardTitle>
						<CardDescription>Columns fit the available width.</CardDescription>
					</CardHeader>
				</Card>
			))}
		</AutoGrid>
	)
};
