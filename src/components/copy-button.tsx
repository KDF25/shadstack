import { CheckIcon, CopyIcon } from "lucide-react";

import { useCopyToClipboard } from "../hooks/use-copy-to-clipboard";
import { cn } from "../lib/cn";
import { useUIMessages } from "../provider/ui-provider";
import { Button, type ButtonProps } from "./button";

export type CopyButtonProps = Omit<ButtonProps, "onClick" | "render" | "children"> & {
	/** Text to copy */
	value: string;
	/** Called after a successful copy */
	onCopied?: () => void;
};

/** Icon button that copies a value. Shows a check mark for 2 seconds after copying. */
export function CopyButton({
	value,
	onCopied,
	variant = "ghost",
	size = "icon-sm",
	className,
	...props
}: CopyButtonProps) {
	const messages = useUIMessages();
	const { copied, copy } = useCopyToClipboard();

	return (
		<Button
			type="button"
			variant={variant}
			size={size}
			aria-label={copied ? messages.copied : messages.copy}
			title={copied ? messages.copied : messages.copy}
			className={cn("relative", className)}
			onClick={async () => {
				if (await copy(value)) onCopied?.();
			}}
			{...props}
		>
			{copied ? <CheckIcon className="text-success" /> : <CopyIcon />}
			<span aria-live="polite" className="sr-only">
				{copied ? messages.copied : ""}
			</span>
		</Button>
	);
}
