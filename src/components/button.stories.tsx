import type { Meta, StoryObj } from "@storybook/react-vite";
import { PlusIcon, Trash2Icon } from "lucide-react";

import { buttonVariants } from "../variants/button";
import { Button } from "./button";

const meta = {
	title: "Primitives/Button",
	component: Button,
	args: { children: "Button" },
	argTypes: {
		variant: {
			control: "select",
			options: ["default", "secondary", "outline", "ghost", "destructive", "link"]
		},
		size: { control: "select", options: ["sm", "default", "lg", "icon", "icon-sm"] },
		fullWidth: { control: "select", options: [false, true, "mobile"] }
	}
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Variants: Story = {
	render: () => (
		<div className="flex flex-wrap gap-2">
			<Button>Default</Button>
			<Button variant="secondary">Secondary</Button>
			<Button variant="outline">Outline</Button>
			<Button variant="ghost">Ghost</Button>
			<Button variant="destructive">Destructive</Button>
			<Button variant="link">Link</Button>
		</div>
	)
};

export const Sizes: Story = {
	render: () => (
		<div className="flex flex-wrap items-center gap-2">
			<Button size="sm">Small</Button>
			<Button>Default</Button>
			<Button size="lg">Large</Button>
			<Button size="icon" aria-label="Add">
				<PlusIcon />
			</Button>
		</div>
	)
};

export const WithIcon: Story = {
	render: () => (
		<div className="flex flex-wrap gap-2">
			<Button>
				<PlusIcon /> Create
			</Button>
			<Button variant="destructive">
				<Trash2Icon /> Delete
			</Button>
		</div>
	)
};

export const Loading: Story = { args: { loading: true, children: "Saving" } };

/** Full width on narrow screens — switch the viewport to Mobile. */
export const FullWidthOnMobile: Story = {
	args: { fullWidth: "mobile", children: "Continue" }
};

/** Links keep link semantics: style them with `buttonVariants` instead of rendering a Button. */
export const AsLink: Story = {
	render: () => (
		<a href="#docs" className={buttonVariants({ variant: "outline" })}>
			Open docs
		</a>
	)
};

/** Compose with another element through `render`. */
export const Render: Story = {
	render: () => (
		<Button render={<div />} nativeButton={false}>
			Div with button semantics
		</Button>
	)
};
