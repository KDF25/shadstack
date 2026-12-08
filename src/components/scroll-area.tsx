import { ScrollArea as ScrollAreaPrimitive } from "@base-ui/react/scroll-area";

import { cn } from "../lib/cn";

export type ScrollAreaProps = ScrollAreaPrimitive.Root.Props & {
	/** Scrollbars to render. Default `vertical` */
	orientation?: "vertical" | "horizontal" | "both";
	/** Classes of the scrolling viewport: put the height limit here (`max-h-80`) */
	viewportClassName?: string;
};

/**
 * Scrollable area with an overlay scrollbar that takes no layout space and appears
 * only when the content overflows. For a native scrollbar use `ScrollContainer`.
 */
export function ScrollArea({
	orientation = "vertical",
	viewportClassName,
	className,
	children,
	...props
}: ScrollAreaProps) {
	return (
		<ScrollAreaPrimitive.Root
			data-slot="scroll-area"
			className={cn("relative", className)}
			{...props}
		>
			<ScrollAreaPrimitive.Viewport
				data-slot="scroll-area-viewport"
				className={cn(
					"size-full rounded-[inherit] outline-none transition-[color,box-shadow] focus-visible:outline-1 focus-visible:ring-[3px] focus-visible:ring-ring/50",
					viewportClassName
				)}
			>
				{children}
			</ScrollAreaPrimitive.Viewport>
			{orientation !== "horizontal" ? <ScrollBar orientation="vertical" /> : null}
			{orientation !== "vertical" ? <ScrollBar orientation="horizontal" /> : null}
			<ScrollAreaPrimitive.Corner />
		</ScrollAreaPrimitive.Root>
	);
}

export function ScrollBar({
	className,
	orientation = "vertical",
	...props
}: ScrollAreaPrimitive.Scrollbar.Props) {
	return (
		<ScrollAreaPrimitive.Scrollbar
			data-slot="scroll-area-scrollbar"
			orientation={orientation}
			className={cn(
				"group/scrollbar flex touch-none select-none transition-colors",
				orientation === "vertical" && "h-full w-1.5",
				orientation === "horizontal" && "h-1.5 flex-col",
				className
			)}
			{...props}
		>
			<ScrollAreaPrimitive.Thumb
				data-slot="scroll-area-thumb"
				className="relative flex-1 rounded-full bg-border/60 transition-colors group-hover/scrollbar:bg-border"
			/>
		</ScrollAreaPrimitive.Scrollbar>
	);
}
