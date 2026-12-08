import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip";

import { cn } from "../lib/cn";
import { popupAnimationClassName } from "../lib/popup";

/**
 * Hint on hover/focus. Touch screens have no hover —
 * never hide essential information in a tooltip.
 */
/**
 * Shared delay for the tooltips inside: after one opens, the next opens instantly.
 * Optional — tooltips work without it.
 */
export function TooltipProvider(props: TooltipPrimitive.Provider.Props) {
	return <TooltipPrimitive.Provider {...props} />;
}

export function Tooltip(props: TooltipPrimitive.Root.Props) {
	return <TooltipPrimitive.Root data-slot="tooltip" {...props} />;
}

/** Element that shows the tooltip. `delay` in ms before opening (default `0`). */
export function TooltipTrigger({ delay = 0, ...props }: TooltipPrimitive.Trigger.Props) {
	return (
		<TooltipPrimitive.Trigger data-slot="tooltip-trigger" delay={delay} {...props} />
	);
}

export type TooltipContentProps = TooltipPrimitive.Popup.Props &
	Pick<
		TooltipPrimitive.Positioner.Props,
		"align" | "alignOffset" | "side" | "sideOffset"
	>;

export function TooltipContent({
	className,
	side = "top",
	sideOffset = 6,
	align = "center",
	alignOffset = 0,
	children,
	...props
}: TooltipContentProps) {
	return (
		<TooltipPrimitive.Portal>
			<TooltipPrimitive.Positioner
				side={side}
				sideOffset={sideOffset}
				align={align}
				alignOffset={alignOffset}
				collisionPadding={8}
				className="isolate z-50"
			>
				<TooltipPrimitive.Popup
					data-slot="tooltip-content"
					className={cn(
						"w-fit max-w-[min(20rem,calc(100vw-1rem))] origin-(--transform-origin) rounded-md bg-foreground px-3 py-1.5 text-xs text-balance text-background",
						popupAnimationClassName,
						className
					)}
					{...props}
				>
					{children}
				</TooltipPrimitive.Popup>
			</TooltipPrimitive.Positioner>
		</TooltipPrimitive.Portal>
	);
}
