import type { ComponentProps, CSSProperties } from "react";

import { cn } from "../lib/cn";

export type AutoGridProps = ComponentProps<"div"> & {
	/**
	 * Minimum item width (any CSS length). As many columns as fit;
	 * a single column on narrow screens, items never overflow. Default `16rem`.
	 */
	minItemWidth?: string;
	/**
	 * `false` (default) — `auto-fill`: items keep their size, empty tracks stay at the end of the row.
	 * `true` — `auto-fit`: items stretch to fill the row (good for a handful of stat cards).
	 */
	stretch?: boolean;
};

/**
 * Adaptive grid without breakpoints: the column count follows the available width.
 * For cards, tiles, product lists. Spacing via a `gap-*` class (default `gap-4`).
 */
export function AutoGrid({
	minItemWidth = "16rem",
	stretch = false,
	className,
	style,
	...props
}: AutoGridProps) {
	return (
		<div
			data-slot="auto-grid"
			className={cn(
				"grid gap-4",
				stretch
					? "grid-cols-[repeat(auto-fit,minmax(min(var(--auto-grid-min),100%),1fr))]"
					: "grid-cols-[repeat(auto-fill,minmax(min(var(--auto-grid-min),100%),1fr))]",
				className
			)}
			style={{ "--auto-grid-min": minItemWidth, ...style } as CSSProperties}
			{...props}
		/>
	);
}
