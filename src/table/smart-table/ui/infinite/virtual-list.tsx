import { useWindowVirtualizer } from "@tanstack/react-virtual";
import { type ReactNode, useRef } from "react";

import { cn } from "../../../../lib/cn";

import { useWindowOffset } from "./use-window-offset";

interface IVirtualListProps<TItem> {
	items: TItem[];
	renderItem: (item: TItem, index: number) => ReactNode;
	getKey: (item: TItem, index: number) => string | number;
	/** Estimated item height before measuring, px */
	estimateSize: number;
	gap?: number;
	className?: string;
}

/** Window-scroll virtual list: only visible items in the DOM, heights are measured */
export const VirtualList = <TItem,>({
	items,
	renderItem,
	getKey,
	estimateSize,
	gap = 0,
	className
}: IVirtualListProps<TItem>) => {
	const ref = useRef<HTMLDivElement>(null);
	const scrollMargin = useWindowOffset(ref);
	const virtualizer = useWindowVirtualizer({
		count: items.length,
		estimateSize: () => estimateSize,
		overscan: 4,
		gap,
		scrollMargin,
		getItemKey: (index) => getKey(items[index]!, index)
	});

	return (
		<div
			ref={ref}
			className={cn("relative", className)}
			style={{ height: virtualizer.getTotalSize() }}
		>
			{virtualizer.getVirtualItems().map((item) => (
				<div
					key={item.key}
					data-index={item.index}
					ref={virtualizer.measureElement}
					className="absolute inset-x-0 top-0"
					style={{
						transform: `translateY(${item.start - scrollMargin}px)`
					}}
				>
					{renderItem(items[item.index]!, item.index)}
				</div>
			))}
		</div>
	);
};
