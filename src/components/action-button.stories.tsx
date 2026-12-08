import type { Meta, StoryObj } from "@storybook/react-vite";
import { ArrowRightIcon, SaveIcon, Trash2Icon } from "lucide-react";
import { useState } from "react";

import { ActionButton } from "./action-button";
import { DotsRing, TextDots } from "./loaders";

const meta = {
	title: "Primitives/ActionButton",
	component: ActionButton,
	args: { children: "Save", loading: false },
	argTypes: {
		variant: {
			control: "select",
			options: [
				"default",
				"secondary",
				"outline",
				"outlineActive",
				"ghost",
				"destructive",
				"destructiveOutline",
				"glass",
				"glassActive",
				"link",
				"dim"
			]
		},
		size: {
			control: "select",
			options: ["sm", "default", "lg", "xl", "icon", "icon-sm"]
		},
		shape: { control: "select", options: ["default", "pill"] },
		indicator: { control: "select", options: ["dots", "spinner"] }
	}
} satisfies Meta<typeof ActionButton>;

export default meta;
type Story = StoryObj<typeof meta>;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const Playground: Story = {};

export const Loading: Story = {
	render: () => (
		<div className="flex flex-wrap items-center gap-2">
			<ActionButton loading icon={<SaveIcon />}>
				Save
			</ActionButton>
			<ActionButton loading loadingText="Saving">
				Save
			</ActionButton>
			<ActionButton loading variant="outline" indicator="spinner">
				Spinner
			</ActionButton>
			<ActionButton loading size="icon" aria-label="Delete" icon={<Trash2Icon />} />
		</div>
	)
};

export const WithRequest: Story = {
	render: function Render() {
		const [count, setCount] = useState(0);
		const [saving, setSaving] = useState(false);
		return (
			<div className="flex flex-wrap items-center gap-3">
				<ActionButton
					icon={<SaveIcon />}
					loading={saving}
					loadingText="Saving"
					onClick={async () => {
						setSaving(true);
						await wait(1500);
						setSaving(false);
						setCount((value) => value + 1);
					}}
				>
					Save
				</ActionButton>
				<span className="text-sm text-muted-foreground">Saved {count} times</span>
			</div>
		);
	}
};

export const Variants: Story = {
	render: () => (
		<div className="flex flex-wrap items-center gap-2">
			<ActionButton>Default</ActionButton>
			<ActionButton variant="secondary">Secondary</ActionButton>
			<ActionButton variant="outline">Outline</ActionButton>
			<ActionButton variant="outlineActive">Outline active</ActionButton>
			<ActionButton variant="destructive" icon={<Trash2Icon />}>
				Destructive
			</ActionButton>
			<ActionButton variant="destructiveOutline">Destructive outline</ActionButton>
			<ActionButton variant="ghost">Ghost</ActionButton>
			<ActionButton variant="link">Link</ActionButton>
		</div>
	)
};

export const Glass: Story = {
	render: () => (
		<div className="flex flex-wrap gap-2 rounded-xl bg-[linear-gradient(135deg,var(--series-1),var(--series-7))] p-8">
			<ActionButton variant="glass">Glass</ActionButton>
			<ActionButton variant="glassActive">Glass active</ActionButton>
		</div>
	)
};

export const SizesAndShape: Story = {
	render: () => (
		<div className="flex flex-wrap items-center gap-2">
			<ActionButton size="sm">Small</ActionButton>
			<ActionButton>Default</ActionButton>
			<ActionButton size="lg">Large</ActionButton>
			<ActionButton size="xl" icon={<ArrowRightIcon />} iconPosition="end">
				Place order
			</ActionButton>
			<ActionButton shape="pill" variant="outline">
				Pill
			</ActionButton>
			<ActionButton fullWidth="mobile">Full width on mobile</ActionButton>
		</div>
	)
};

export const Indicators: Story = {
	render: () => (
		<div className="flex items-center gap-6 text-primary">
			<DotsRing />
			<DotsRing className="size-8" dots={12} />
			<TextDots className="text-foreground">Loading</TextDots>
		</div>
	)
};
