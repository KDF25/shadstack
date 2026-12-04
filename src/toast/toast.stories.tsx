import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";

import { Button, type TAutosaveStatus } from "..";
import { toast, Toaster, useAutosaveToast } from ".";

const meta = { title: "Feedback/Toast", parameters: { layout: "padded" } } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Toasts: Story = {
	render: function Render() {
		const [status, setStatus] = useState<TAutosaveStatus>("idle");
		useAutosaveToast(status);
		const simulate = (result: TAutosaveStatus) => {
			setStatus("saving");
			setTimeout(() => setStatus(result), 800);
		};
		return (
			<div className="flex flex-wrap gap-2">
				<Toaster />
				<Button onClick={() => toast.success("Saved")}>Success</Button>
				<Button variant="outline" onClick={() => toast.error("Something failed")}>
					Error
				</Button>
				<Button
					variant="outline"
					onClick={() => toast("Event created", { description: "Monday, 9:00" })}
				>
					Default
				</Button>
				<Button variant="secondary" onClick={() => simulate("saved")}>
					Autosave → saved
				</Button>
				<Button variant="secondary" onClick={() => simulate("error")}>
					Autosave → error
				</Button>
			</div>
		);
	}
};
