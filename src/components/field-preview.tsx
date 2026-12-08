import type { ReactNode } from "react";

import { cn } from "../lib/cn";
import { useUIMessages } from "../provider/ui-provider";
import { type CopyableKind, CopyableValue } from "./copyable-value";
import { Skeleton } from "./skeleton";

export type FieldPreviewProps = {
	label: ReactNode;
	value?: string | number | null;
	/** Custom value node instead of `value` */
	valueNode?: ReactNode;
	/** Makes the value copyable; the kind sets the typography */
	copy?: CopyableKind;
	/**
	 * `stacked` (default) — label above the value;
	 * `inline` — "label: value" in one small line, empty value shows a dash
	 */
	layout?: "stacked" | "inline";
	className?: string;
};

/** Read-only "label: value" pair for detail pages and cards. */
export function FieldPreview({
	label,
	value,
	valueNode,
	copy,
	layout = "stacked",
	className
}: FieldPreviewProps) {
	const messages = useUIMessages();
	const isEmpty = value === null || value === undefined || value === "";

	if (layout === "inline") {
		return (
			<div
				className={cn(
					"flex max-w-full min-w-0 items-center gap-1 text-xs text-muted-foreground",
					className
				)}
			>
				<span className="shrink-0">{label}:</span>
				{valueNode ??
					(copy ? (
						<CopyableValue value={value} kind={copy} />
					) : (
						<span className="truncate">{isEmpty ? messages.emptyValue : value}</span>
					))}
			</div>
		);
	}

	return (
		<div className={cn("flex min-w-0 flex-col gap-1", className)}>
			<span className="text-xs font-semibold text-muted-foreground">{label}:</span>
			{valueNode ??
				(copy ? (
					<CopyableValue value={value} kind={copy} className="self-start font-medium" />
				) : (
					<span className="font-medium break-words whitespace-pre-wrap">
						{isEmpty ? messages.emptyValue : value}
					</span>
				))}
		</div>
	);
}

/** Skeleton with the same layout as `FieldPreview`. */
export function FieldPreviewSkeleton({
	children,
	className
}: {
	children?: ReactNode;
	className?: string;
}) {
	return (
		<div className={cn("flex flex-col gap-1", className)}>
			<Skeleton className="h-4 w-20" />
			{children ?? <Skeleton className="h-6 w-3/4" />}
		</div>
	);
}
