import { type ReactNode, useMemo, useRef } from "react";

import { getGridTemplate, useGridColumns } from "./use-grid-columns";
import { VirtualList } from "./virtual-list";

interface IVirtualGridProps<TItem> {
	items: TItem[];
	renderItem: (item: TItem, index: number) => ReactNode;
	getKey: (item: TItem, index: number) => string | number;
	/** Minimum card width: as many columns as fit the container */
	minItemWidth: number;
	/** No more columns than this, even if more fit */
	maxColumns?: number;
	estimateRowSize: number;
	gap?: number;
}

/** Virtual grid: rows of N cards, N by container width */
export const VirtualGrid = <TItem,>({
	items,
	renderItem,
	getKey,
	minItemWidth,
	maxColumns,
	estimateRowSize,
	gap = 20
}: IVirtualGridProps<TItem>) => {
	const ref = useRef<HTMLDivElement>(null);
	const columns = useGridColumns(ref, { minItemWidth, maxColumns, gap });

	const rows = useMemo(
		() =>
			Array.from({ length: Math.ceil(items.length / columns) }, (_, row) =>
				items.slice(row * columns, (row + 1) * columns).map((item, col) => ({
					item,
					index: row * columns + col
				}))
			),
		[items, columns]
	);

	return (
		<div ref={ref}>
			<VirtualList
				items={rows}
				estimateSize={estimateRowSize}
				gap={gap}
				getKey={(row, index) => (row[0] ? getKey(row[0].item, row[0].index) : index)}
				renderItem={(row) => (
					<div
						className="grid"
						style={{
							gap,
							gridTemplateColumns: getGridTemplate(columns)
						}}
					>
						{row.map(({ item, index }) => (
							<div key={getKey(item, index)} className="flex flex-col *:flex-1">
								{renderItem(item, index)}
							</div>
						))}
					</div>
				)}
			/>
		</div>
	);
};
