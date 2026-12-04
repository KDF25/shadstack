import type { ComponentProps } from "react";

import { cn } from "../lib/cn";

export type ScrollContainerProps = ComponentProps<"div"> & {
	/** Scroll direction. Default `vertical` */
	orientation?: "vertical" | "horizontal" | "both";
};

/**
 * Scrollable area with a thin scrollbar and contained overscroll
 * (scrolling inside does not scroll the page on mobile). Give it a height or put it in a flex column.
 */
export function ScrollContainer({
	orientation = "vertical",
	className,
	...props
}: ScrollContainerProps) {
	return (
		<div
			data-slot="scroll-container"
			className={cn(
				"scrollbar-thin min-h-0",
				orientation !== "horizontal" && "overflow-y-auto overscroll-y-contain",
				orientation !== "vertical" && "overflow-x-auto overscroll-x-contain",
				className
			)}
			{...props}
		/>
	);
}
