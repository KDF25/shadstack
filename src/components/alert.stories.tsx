import type { Meta, StoryObj } from "@storybook/react-vite";
import { CircleCheckIcon, InfoIcon, TriangleAlertIcon } from "lucide-react";

import { Alert, AlertDescription, AlertTitle } from "./alert";

const meta = {
	title: "Primitives/Alert",
	component: Alert,
	subcomponents: { AlertTitle, AlertDescription }
} satisfies Meta<typeof Alert>;

export default meta;

export const Variants: StoryObj<typeof meta> = {
	render: () => (
		<div className="flex flex-col gap-3">
			<Alert>
				<InfoIcon />
				<AlertTitle>Heads up</AlertTitle>
				<AlertDescription>You can change this later in settings.</AlertDescription>
			</Alert>
			<Alert variant="success">
				<CircleCheckIcon />
				<AlertTitle>Payment received</AlertTitle>
				<AlertDescription>A receipt has been sent to your email.</AlertDescription>
			</Alert>
			<Alert variant="warning">
				<TriangleAlertIcon />
				<AlertTitle>Trial ends in 3 days</AlertTitle>
				<AlertDescription>Add a payment method to keep access.</AlertDescription>
			</Alert>
			<Alert variant="destructive">
				<TriangleAlertIcon />
				<AlertTitle>Payment failed</AlertTitle>
				<AlertDescription>Check your card details and try again.</AlertDescription>
			</Alert>
		</div>
	)
};
