import { useUIMessages } from "../../../provider/ui-provider";

import { type Table } from "@tanstack/react-table";
import {
	ChevronFirstIcon,
	ChevronLastIcon,
	ChevronLeftIcon,
	ChevronRightIcon
} from "lucide-react";
import { type FC } from "react";

import { Button } from "../../../components/button";
import { Label } from "../../../components/label";
import { formatMessage } from "../../../lib/format-message";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue
} from "../../../components/select";
import { useDataGrid } from "../../data-grid/data-grid";

interface SmartTablePaginationProps {
	id: string;
	table?: Table<any>;
	recordCount?: number;
}

export const SmartTablePagination: FC<SmartTablePaginationProps> = ({
	id,
	table: externalTable,
	recordCount: externalRecordCount
}) => {
	const dataGridContext = useDataGrid();
	const table = externalTable ?? dataGridContext.table;
	const recordCount = externalRecordCount ?? dataGridContext.recordCount;
	const messages = useUIMessages();

	const { pageIndex, pageSize } = table.getState().pagination;

	return (
		<div className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-3 lg:grid-cols-[auto_1fr_auto] lg:gap-x-8">
			{/* Results per page */}
			<div className="flex items-center gap-3">
				<Label htmlFor={id} className="max-sm:sr-only text-muted-foreground text-sm">
					{messages.rowsPerPage}
				</Label>

				<Select
					value={pageSize.toString()}
					onValueChange={(value) => {
						table.setPageSize(Number(value));
					}}
				>
					<SelectTrigger id={id} className="h-9 w-fit whitespace-nowrap">
						<SelectValue />
					</SelectTrigger>

					<SelectContent className="[&_*[role=option]]:ps-2 [&_*[role=option]]:pe-8 [&_*[role=option]>span]:start-auto [&_*[role=option]>span]:end-2">
						{[5, 10, 25, 50, 100].map((size) => (
							<SelectItem key={size} value={size.toString()}>
								{size}
							</SelectItem>
						))}
					</SelectContent>
				</Select>
			</div>

			{/* Page number information */}
			<div className="col-span-2 row-start-2 flex justify-center text-muted-foreground text-sm whitespace-nowrap lg:col-span-1 lg:col-start-2 lg:row-start-1 lg:justify-end">
				<p aria-live="polite" className="tabular-nums">
					{formatMessage(messages.rangeOf, {
						from: recordCount === 0 ? 0 : pageIndex * pageSize + 1,
						to: Math.min((pageIndex + 1) * pageSize, recordCount),
						total: recordCount
					})}
				</p>
			</div>

			{/* Pagination buttons */}
			<div className="col-start-2 row-start-1 justify-self-end lg:col-start-3">
				<nav aria-label={messages.paginationLabel}>
					<ul className="flex items-center gap-1">
						{/* First page button */}
						<li>
							<Button
								size="icon"
								variant="outline"
								className="disabled:pointer-events-none disabled:opacity-50"
								onClick={() => table.setPageIndex(0)}
								disabled={!table.getCanPreviousPage()}
								aria-label={messages.firstPage}
							>
								<ChevronFirstIcon size={16} aria-hidden="true" />
							</Button>
						</li>

						{/* Previous page button */}
						<li>
							<Button
								size="icon"
								variant="outline"
								className="disabled:pointer-events-none disabled:opacity-50"
								onClick={() => table.previousPage()}
								disabled={!table.getCanPreviousPage()}
								aria-label={messages.previousPage}
							>
								<ChevronLeftIcon size={16} aria-hidden="true" />
							</Button>
						</li>

						{/* Next page button */}
						<li>
							<Button
								size="icon"
								variant="outline"
								className="disabled:pointer-events-none disabled:opacity-50"
								onClick={() => table.nextPage()}
								disabled={!table.getCanNextPage()}
								aria-label={messages.nextPage}
							>
								<ChevronRightIcon size={16} aria-hidden="true" />
							</Button>
						</li>

						{/* Last page button */}
						<li>
							<Button
								size="icon"
								variant="outline"
								className="disabled:pointer-events-none disabled:opacity-50"
								onClick={() => table.setPageIndex(table.getPageCount() - 1)}
								disabled={!table.getCanNextPage()}
								aria-label={messages.lastPage}
							>
								<ChevronLastIcon size={16} aria-hidden="true" />
							</Button>
						</li>
					</ul>
				</nav>
			</div>
		</div>
	);
};
