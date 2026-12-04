import { Loader2Icon } from "lucide-react";
import type { ComponentProps } from "react";

import { cn } from "../lib/cn";
import { useUIMessages } from "../provider/ui-provider";

/** Loading indicator. Announced by screen readers as "Loading" (string from `UIProvider`). */
export function Spinner({ className, ...props }: ComponentProps<"svg">) {
	const messages = useUIMessages();

	return (
		<Loader2Icon
			role="status"
			aria-label={messages.loading}
			className={cn("size-4 animate-spin", className)}
			{...props}
		/>
	);
}
