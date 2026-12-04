import { CheckIcon, CopyIcon } from "lucide-react";
import type { ElementType, MouseEvent } from "react";

import { useCopyToClipboard } from "../hooks/use-copy-to-clipboard";
import { cn } from "../lib/cn";
import { useUIMessages } from "../provider/ui-provider";

/** What kind of value is copied — machine identifiers are set in a monospace font. */
export type CopyableKind = "id" | "number" | "email" | "phone" | "text";

const KIND_CLASS: Record<CopyableKind, string> = {
	id: "font-mono tabular-nums",
	number: "font-mono tabular-nums",
	email: "",
	phone: "tabular-nums",
	text: ""
};

export type CopyableValueProps = {
	value: string | number | null | undefined;
	/** Typography by kind: `id` and `number` are monospace. Default `text` */
	kind?: CopyableKind;
	/** The value is also a link: the text navigates, a separate icon copies */
	href?: string;
	/** Link component for `href` (e.g. Next.js `Link`). Default `a` */
	linkAs?: ElementType;
	/** Called after a successful copy — e.g. to show a toast */
	onCopied?: (value: string) => void;
	className?: string;
};

/**
 * Value copied by click. Size and color are inherited; hover shows a copy cursor and icon,
 * a check mark confirms the copy. Works inside clickable rows and cards (stops propagation).
 */
export function CopyableValue({
	value,
	kind = "text",
	href,
	linkAs: LinkComponent = "a",
	onCopied,
	className
}: CopyableValueProps) {
	const messages = useUIMessages();
	const { copied, copy } = useCopyToClipboard(1500);
	const text = value === null || value === undefined ? "" : String(value);

	if (!text) return <span className={className}>{messages.emptyValue}</span>;

	const handleCopy = async (event: MouseEvent) => {
		event.preventDefault();
		event.stopPropagation();
		if (await copy(text)) onCopied?.(text);
	};

	const Icon = copied ? CheckIcon : CopyIcon;
	const icon = (
		<Icon
			aria-hidden
			className={cn(
				"size-3.5 shrink-0 transition-opacity",
				copied
					? "text-success opacity-100"
					: "opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 pointer-coarse:opacity-60"
			)}
		/>
	);
	const label = `${copied ? messages.copied : messages.copy}: ${text}`;

	if (href) {
		return (
			<span
				className={cn(
					"group inline-flex max-w-full min-w-0 items-center gap-1.5 align-middle",
					className
				)}
			>
				<LinkComponent
					href={href}
					title={text}
					className={cn("truncate hover:underline", KIND_CLASS[kind])}
				>
					{text}
				</LinkComponent>
				<button
					type="button"
					aria-label={label}
					title={messages.copy}
					onClick={handleCopy}
					className="inline-flex shrink-0 cursor-copy rounded-sm text-muted-foreground outline-none hover:text-primary focus-visible:ring-[3px] focus-visible:ring-ring/50"
				>
					{icon}
				</button>
			</span>
		);
	}

	return (
		<button
			type="button"
			title={text}
			aria-label={label}
			onClick={handleCopy}
			className={cn(
				"group inline-flex max-w-full min-w-0 cursor-copy items-center gap-1.5 rounded-sm text-left align-middle outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
				className
			)}
		>
			<span
				className={cn(
					"truncate decoration-dotted underline-offset-4 group-hover:text-primary group-hover:underline",
					KIND_CLASS[kind]
				)}
			>
				{text}
			</span>
			{icon}
		</button>
	);
}
