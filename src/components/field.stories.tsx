import type { Meta, StoryObj } from "@storybook/react-vite";

import { Field } from "./field";
import { Input } from "./input";

const meta = {
	title: "Forms/Field",
	component: Field,
	args: {
		label: "Workspace URL",
		htmlFor: "field-url",
		description: "Lowercase letters, numbers and dashes.",
		orientation: "responsive",
		children: <Input id="field-url" placeholder="my-team" />
	},
	argTypes: {
		orientation: {
			control: "inline-radio",
			options: ["responsive", "vertical", "horizontal"]
		}
	}
} satisfies Meta<typeof Field>;

export default meta;
type Story = StoryObj<typeof meta>;

/** `responsive`: label above the control in a narrow container, on the left in a wide one. Resize the window. */
export const Responsive: Story = {};

export const WithError: Story = {
	args: { error: "This URL is already taken.", required: true }
};

export const NarrowVsWide: Story = {
	render: (args) => (
		<div className="grid gap-6 lg:grid-cols-[20rem_1fr]">
			<div className="rounded-lg border p-4">
				<Field
					{...args}
					htmlFor="narrow"
					children={<Input id="narrow" placeholder="narrow" />}
				/>
			</div>
			<div className="rounded-lg border p-4">
				<Field
					{...args}
					htmlFor="wide"
					children={<Input id="wide" placeholder="wide" />}
				/>
			</div>
		</div>
	)
};
