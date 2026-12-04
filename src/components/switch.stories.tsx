import type { Meta, StoryObj } from "@storybook/react-vite";

import { Label } from "./label";
import { Switch } from "./switch";

const meta = {
	title: "Primitives/Switch",
	component: Switch
} satisfies Meta<typeof Switch>;

export default meta;

export const Default: StoryObj<typeof meta> = {
	args: { defaultChecked: true },
	render: (args) => (
		<div className="flex items-center gap-3">
			<Switch id="airplane" {...args} />
			<Label htmlFor="airplane">Airplane mode</Label>
		</div>
	)
};
