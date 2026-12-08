import type { Meta, StoryObj } from "@storybook/react-vite";
import {
	AlertCircleIcon,
	CheckCircle2Icon,
	InfoIcon,
	TriangleAlertIcon
} from "lucide-react";

import { Button } from "./button";
import {
	Alert,
	AlertContent,
	AlertDescription,
	AlertIcon,
	AlertTitle,
	AlertToolbar
} from "./alert";

const meta = { title: "Primitives/Alert", component: Alert } satisfies Meta<typeof Alert>;
export default meta;
type Story = StoryObj<typeof meta>;

const tones = [
	{
		variant: "info",
		icon: InfoIcon,
		title: "Heads up",
		text: "You can change this later in settings."
	},
	{
		variant: "success",
		icon: CheckCircle2Icon,
		title: "Payment received",
		text: "A receipt has been sent to your email."
	},
	{
		variant: "warning",
		icon: TriangleAlertIcon,
		title: "Trial ends in 3 days",
		text: "Add a payment method to keep access."
	},
	{
		variant: "destructive",
		icon: AlertCircleIcon,
		title: "Payment failed",
		text: "Check your card details and try again."
	}
] as const;

export const Appearances: Story = {
	render: () => (
		<div className="flex max-w-xl flex-col gap-6">
			{(["light", "outline", "solid"] as const).map((appearance) => (
				<div key={appearance} className="flex flex-col gap-2">
					<p className="text-sm text-muted-foreground">{appearance}</p>
					{tones.map(({ variant, icon: Icon, title, text }) => (
						<Alert key={variant} variant={variant} appearance={appearance}>
							<AlertIcon>
								<Icon />
							</AlertIcon>
							<AlertContent>
								<AlertTitle>{title}</AlertTitle>
								<AlertDescription>{text}</AlertDescription>
							</AlertContent>
						</Alert>
					))}
				</div>
			))}
		</div>
	)
};

export const WithActions: Story = {
	render: () => (
		<Alert
			variant="warning"
			appearance="light"
			close
			onClose={() => undefined}
			className="max-w-xl"
		>
			<AlertIcon>
				<TriangleAlertIcon />
			</AlertIcon>
			<AlertContent>
				<AlertTitle>Unsaved changes</AlertTitle>
				<AlertDescription>Save before leaving the page.</AlertDescription>
			</AlertContent>
			<AlertToolbar>
				<Button size="sm" variant="outline">
					Save
				</Button>
			</AlertToolbar>
		</Alert>
	)
};
