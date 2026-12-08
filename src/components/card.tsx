import type { ComponentProps } from "react";

import { cn } from "../lib/cn";

/**
 * Card container. Adapts to its own width (container queries), not the window:
 * smaller paddings in a narrow column, footer buttons stack.
 */
export function Card({ className, ...props }: ComponentProps<"div">) {
	return (
		<div
			data-slot="card"
			className={cn(
				// The card cannot query its own container: its own gap and padding go by the viewport
				"@container/card flex flex-col gap-6 rounded-xl border bg-card py-6 text-card-foreground shadow-sm max-sm:gap-4 max-sm:py-4",
				className
			)}
			{...props}
		/>
	);
}

export function CardHeader({ className, ...props }: ComponentProps<"div">) {
	return (
		<div
			data-slot="card-header"
			className={cn(
				"grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 px-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] max-sm:px-4 [.border-b]:pb-6",
				className
			)}
			{...props}
		/>
	);
}

export function CardTitle({ className, ...props }: ComponentProps<"div">) {
	return (
		<div
			data-slot="card-title"
			className={cn("font-semibold leading-none", className)}
			{...props}
		/>
	);
}

export function CardDescription({ className, ...props }: ComponentProps<"div">) {
	return (
		<div
			data-slot="card-description"
			className={cn("text-sm text-muted-foreground", className)}
			{...props}
		/>
	);
}

/** Action in the top-right corner of the card (button, menu). */
export function CardAction({ className, ...props }: ComponentProps<"div">) {
	return (
		<div
			data-slot="card-action"
			className={cn(
				"col-start-2 row-span-2 row-start-1 self-start justify-self-end",
				className
			)}
			{...props}
		/>
	);
}

export function CardContent({ className, ...props }: ComponentProps<"div">) {
	return (
		<div
			data-slot="card-content"
			className={cn("px-6 max-sm:px-4", className)}
			{...props}
		/>
	);
}

/** Footer: stacked full width in a narrow card (primary on top), in a row on the right in a wide one. */
export function CardFooter({ className, ...props }: ComponentProps<"div">) {
	return (
		<div
			data-slot="card-footer"
			className={cn("flex items-center px-6 max-sm:px-4 [.border-t]:pt-6", className)}
			{...props}
		/>
	);
}
