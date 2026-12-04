import type { Meta, StoryObj } from "@storybook/react-vite";
import { Trash2Icon } from "lucide-react";

import { Button } from "./button";
import { ConfirmHost, requestConfirm } from "./confirm";

const meta = {
	title: "Overlays/Confirm",
	component: ConfirmHost,
	parameters: { docs: { story: { inline: false, iframeHeight: 320 } } }
} satisfies Meta<typeof ConfirmHost>;

export default meta;

/**
 * `requestConfirm()` returns a promise — no state, no JSX at the call site.
 * `<ConfirmHost />` is mounted once in the app root (here — in the Storybook decorator).
 */
export const Destructive: StoryObj<typeof meta> = {
	render: () => (
		<Button
			variant="destructive"
			onClick={async () => {
				const confirmed = await requestConfirm({
					title: "Delete project?",
					description: "This action cannot be undone.",
					confirmLabel: "Delete",
					destructive: true
				});
				console.log("confirmed:", confirmed);
			}}
		>
			<Trash2Icon /> Delete project
		</Button>
	)
};
