import { Settings2 } from "lucide-react";

import { cn } from "../../lib/cn";

import { Button } from "../../components/button";
import { useDataGrid } from "./data-grid";
import {
	DropdownMenu,
	DropdownMenuCheckboxItem,
	DropdownMenuContent,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger
} from "../../components/dropdown-menu";

interface DataGridColumnVisibilityProps {
	className?: string;
	title?: string;
}

/** Menu to show / hide DataGrid columns. */
function DataGridColumnVisibility({
	className,
	title = "View"
}: DataGridColumnVisibilityProps) {
	const { table } = useDataGrid();

	return (
		<DropdownMenu>
			<DropdownMenuTrigger
				render={
					<Button
						variant="outline"
						size="sm"
						className={cn("ms-auto hidden h-8 lg:flex", className)}
					/>
				}
			>
				<Settings2 className="me-2 h-4 w-4" />
				{title}
			</DropdownMenuTrigger>
			<DropdownMenuContent align="end" className="w-[150px]">
				<DropdownMenuLabel>Toggle columns</DropdownMenuLabel>
				<DropdownMenuSeparator />
				{table
					.getAllColumns()
					.filter(
						(column) => typeof column.accessorFn !== "undefined" && column.getCanHide()
					)
					.map((column) => {
						return (
							<DropdownMenuCheckboxItem
								key={column.id}
								className="capitalize"
								checked={column.getIsVisible()}
								onCheckedChange={(value) => column.toggleVisibility(!!value)}
							>
								{column.columnDef.meta?.headerTitle || column.id}
							</DropdownMenuCheckboxItem>
						);
					})}
			</DropdownMenuContent>
		</DropdownMenu>
	);
}

export { DataGridColumnVisibility };
