import { AlertCircleIcon } from "lucide-react";

import { Alert, AlertDescription } from "./alert";

export type ApiErrorAlertProps = {
	/** Server error text. Nothing is rendered when empty */
	message?: string | null;
	className?: string;
};

/** Server error under form fields. Renders nothing without a message. */
export function ApiErrorAlert({ message, className }: ApiErrorAlertProps) {
	if (!message) return null;
	return (
		<Alert variant="destructive" className={className}>
			<AlertCircleIcon />
			<AlertDescription>{message}</AlertDescription>
		</Alert>
	);
}
