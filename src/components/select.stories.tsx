import type { Meta, StoryObj } from "@storybook/react-vite";

import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectLabel,
	SelectSeparator,
	SelectTrigger,
	SelectValue
} from "./select";

const meta = {
	title: "Primitives/Select",
	component: Select,
	subcomponents: { SelectTrigger, SelectContent, SelectItem }
} satisfies Meta<typeof Select>;

export default meta;

const timezones = [
	{ value: "london", label: "London (GMT)" },
	{ value: "berlin", label: "Berlin (CET)" },
	{ value: "ny", label: "New York (EST)" },
	{ value: "la", label: "Los Angeles (PST)" }
];

/** `items` lets `SelectValue` show the label of the chosen item. */
export const Default: StoryObj<typeof meta> = {
	render: (args) => (
		<Select {...args} items={timezones}>
			<SelectTrigger className="w-full sm:w-64">
				<SelectValue placeholder="Select a timezone" />
			</SelectTrigger>
			<SelectContent>
				<SelectGroup>
					<SelectLabel>Europe</SelectLabel>
					<SelectItem value="london">London (GMT)</SelectItem>
					<SelectItem value="berlin">Berlin (CET)</SelectItem>
				</SelectGroup>
				<SelectSeparator />
				<SelectGroup>
					<SelectLabel>America</SelectLabel>
					<SelectItem value="ny">New York (EST)</SelectItem>
					<SelectItem value="la">Los Angeles (PST)</SelectItem>
				</SelectGroup>
			</SelectContent>
		</Select>
	)
};
