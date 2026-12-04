import type { Meta, StoryObj } from "@storybook/react-vite";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "./tabs";

const meta = {
	title: "Layout/Tabs",
	component: Tabs,
	subcomponents: { TabsList, TabsTrigger, TabsContent }
} satisfies Meta<typeof Tabs>;

export default meta;

const tabs = [
	"Overview",
	"Analytics",
	"Reports",
	"Notifications",
	"Integrations",
	"Billing"
];

/** Triggers that don't fit scroll horizontally — try the Mobile viewport. */
export const Scrollable: StoryObj<typeof meta> = {
	args: { defaultValue: "Overview" },
	render: (args) => (
		<Tabs {...args}>
			<TabsList>
				{tabs.map((tab) => (
					<TabsTrigger key={tab} value={tab}>
						{tab}
					</TabsTrigger>
				))}
			</TabsList>
			{tabs.map((tab) => (
				<TabsContent key={tab} value={tab} className="rounded-lg border p-4 text-sm">
					{tab} content
				</TabsContent>
			))}
		</Tabs>
	)
};
