import { type Row, flexRender } from "@tanstack/react-table";
import { useWindowVirtualizer } from "@tanstack/react-virtual";
import { useRef } from "react";

import { useDataGrid } from "../../../data-grid/data-grid";
import {
	DataGridTableBase,
	DataGridTableBody,
	DataGridTableBodyRow,
	DataGridTableBodyRowCell,
	DataGridTableBodyRowSkeleton,
	DataGridTableBodyRowSkeletonCell,
	DataGridTableEmpty,
	DataGridTableHead,
	DataGridTableHeadRow,
	DataGridTableHeadRowCell,
	DataGridTableHeadRowCellResize,
	DataGridTableRowSpacer
} from "../../../data-grid/data-grid-table";

import { useWindowOffset } from "./use-window-offset";

/** Estimated table row height, px — rows share one height, no measuring needed */
const ROW_HEIGHT = 56;

interface IDataGridTableVirtualProps {
	/** Skeleton rows at the end of the body — next page loading */
	skeletonRows?: number;
}

/**
 * Feed table: header as in DataGridTable, only visible rows in the body,
 * spacers above and below for hidden ones. Row expansion isn't supported
 */
export const DataGridTableVirtual = <TData,>({
	skeletonRows = 0
}: IDataGridTableVirtualProps) => {
	const { table, props } = useDataGrid();
	const ref = useRef<HTMLDivElement>(null);
	const scrollMargin = useWindowOffset(ref);
	const rows = table.getRowModel().rows as Row<TData>[];
	const columnsCount = table.getVisibleFlatColumns().length;

	const virtualizer = useWindowVirtualizer({
		count: rows.length,
		estimateSize: () => ROW_HEIGHT,
		overscan: 8,
		scrollMargin
	});
	const items = virtualizer.getVirtualItems();
	const paddingTop = items.length ? items[0]!.start - scrollMargin : 0;
	const paddingBottom = items.length
		? virtualizer.getTotalSize() - (items[items.length - 1]!.end - scrollMargin)
		: 0;

	return (
		<div ref={ref}>
			<DataGridTableBase>
				{props.tableLayout?.showHeader !== false && (
					<DataGridTableHead>
						{table.getHeaderGroups().map((headerGroup) => (
							<DataGridTableHeadRow key={headerGroup.id} headerGroup={headerGroup}>
								{headerGroup.headers.map((header) => (
									<DataGridTableHeadRowCell key={header.id} header={header}>
										{header.isPlaceholder
											? null
											: flexRender(header.column.columnDef.header, header.getContext())}
										{props.tableLayout?.columnsResizable &&
											header.column.getCanResize() && (
												<DataGridTableHeadRowCellResize header={header} />
											)}
									</DataGridTableHeadRowCell>
								))}
							</DataGridTableHeadRow>
						))}
					</DataGridTableHead>
				)}

				{(props.tableLayout?.stripped || !props.tableLayout?.rowBorder) && (
					<DataGridTableRowSpacer />
				)}

				<DataGridTableBody>
					{rows.length ? (
						<>
							{paddingTop > 0 && (
								<tr aria-hidden>
									<td
										colSpan={columnsCount}
										style={{
											height: paddingTop,
											padding: 0
										}}
									/>
								</tr>
							)}
							{items.map((item) => {
								const row = rows[item.index]!;
								return (
									<DataGridTableBodyRow key={row.id} row={row}>
										{row.getVisibleCells().map((cell) => (
											<DataGridTableBodyRowCell key={cell.id} cell={cell}>
												{flexRender(cell.column.columnDef.cell, cell.getContext())}
											</DataGridTableBodyRowCell>
										))}
									</DataGridTableBodyRow>
								);
							})}
							{paddingBottom > 0 && (
								<tr aria-hidden>
									<td
										colSpan={columnsCount}
										style={{
											height: paddingBottom,
											padding: 0
										}}
									/>
								</tr>
							)}
							{/* Skeleton rows — as on DataGridTable's first load */}
							{Array.from({ length: skeletonRows }).map((_, rowIndex) => (
								<DataGridTableBodyRowSkeleton key={`skeleton-${rowIndex}`}>
									{table.getVisibleFlatColumns().map((column) => (
										<DataGridTableBodyRowSkeletonCell key={column.id} column={column}>
											{column.columnDef.meta?.skeleton}
										</DataGridTableBodyRowSkeletonCell>
									))}
								</DataGridTableBodyRowSkeleton>
							))}
						</>
					) : (
						<DataGridTableEmpty />
					)}
				</DataGridTableBody>
			</DataGridTableBase>
		</div>
	);
};
