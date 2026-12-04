import { type RefObject, useLayoutEffect, useState } from "react";

/** Minimum feed grid card width when not set in `infinite` */
export const DEFAULT_MIN_CARD_WIDTH = 280;

interface IGridColumnsOptions {
	/** Minimum card width: as many columns as fit the container */
	minItemWidth: number;
	/** No more columns than this, even if more fit */
	maxColumns?: number;
	gap: number;
}

/**
 * Feed grid column count by container width. A single source for cards
 * and their skeletons — the loading view matches the results
 */
export const useGridColumns = (
	ref: RefObject<HTMLElement | null>,
	{ minItemWidth, maxColumns = Infinity, gap }: IGridColumnsOptions
) => {
	const [columns, setColumns] = useState(1);

	useLayoutEffect(() => {
		const node = ref.current;
		if (!node) return;

		const update = () => {
			const fits = Math.floor((node.clientWidth + gap) / (minItemWidth + gap));
			setColumns(Math.max(1, Math.min(maxColumns, fits)));
		};

		update();
		const observer = new ResizeObserver(update);
		observer.observe(node);
		return () => observer.disconnect();
	}, [ref, gap, minItemWidth, maxColumns]);

	return columns;
};

/** Feed grid column template */
export const getGridTemplate = (columns: number) => `repeat(${columns}, minmax(0, 1fr))`;
