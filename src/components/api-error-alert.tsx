import { AlertCircleIcon } from "lucide-react";

import { Alert, AlertContent, AlertDescription, AlertIcon } from "./alert";

export type ApiErrorAlertProps = {
	/** Server error text. Nothing is rendered when empty */
	message?: string | null;
	className?: string;
};

/** Server error under form fields. Renders nothing without a message. */
export function ApiErrorAlert({ message, className }: ApiErrorAlertProps) {
	if (!message) return null;
	return (
		<Alert variant="destructive" appearance="light" className={className}>
			<AlertIcon>
				<AlertCircleIcon />
			</AlertIcon>
			<AlertContent>
				<AlertDescription>{message}</AlertDescription>
			</AlertContent>
		</Alert>
	);
}
