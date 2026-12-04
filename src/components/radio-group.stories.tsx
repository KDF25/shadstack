import type { Meta, StoryObj } from "@storybook/react-vite";

import { Label } from "./label";
import { RadioGroup, RadioGroupItem } from "./radio-group";

const meta = {
	title: "Primitives/RadioGroup",
	component: RadioGroup,
	subcomponents: { RadioGroupItem }
} satisfies Meta<typeof RadioGroup>;

export default meta;

const options = ["Default", "Comfortable", "Compact"];

export const Default: StoryObj<typeof meta> = {
	args: { defaultValue: "Default" },
	render: (args) => (
		<RadioGroup {...args}>
			{options.map((option) => (
				<div key={option} className="flex items-center gap-3">
					<RadioGroupItem id={option} value={option} />
					<Label htmlFor={option}>{option}</Label>
				</div>
			))}
		</RadioGroup>
	)
};
