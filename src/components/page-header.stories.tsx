import type { Meta, StoryObj } from "@storybook/react-vite";
import { DownloadIcon, PlusIcon } from "lucide-react";

import { Button } from "./button";
import { PageHeader } from "./page-header";

const meta = {
	title: "Layout/PageHeader",
	component: PageHeader,
	args: {
		eyebrow: "Workspace / Customers",
		title: "Customers",
		description: "Everyone who has signed up in the last 30 days.",
		actions: (
			<>
				<Button variant="outline">
					<DownloadIcon /> Export
				</Button>
				<Button>
					<PlusIcon /> Add customer
				</Button>
			</>
		)
	}
} satisfies Meta<typeof PageHeader>;

export default meta;

/** In a narrow container the actions move below the title and share the width. */
export const Default: StoryObj<typeof meta> = {};
