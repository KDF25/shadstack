import { useUIMessages } from "../../../../provider/ui-provider";

import type { Table } from "@tanstack/react-table";
import { Columns3Icon } from "lucide-react";

import { Button } from "../../../../components/button";
import {
	DropdownMenu,
	DropdownMenuCheckboxItem,
	DropdownMenuContent,
	DropdownMenuLabel,
	DropdownMenuTrigger
} from "../../../../components/dropdown-menu";

interface IVisibilityFilterProps<TData extends object> {
	table: Table<TData>;
}

export const VisibilityFilter = <TData extends object>({
	table
}: IVisibilityFilterProps<TData>) => {
	const messages = useUIMessages();
	return (
		<DropdownMenu>
			<DropdownMenuTrigger render={<Button variant="outline" />}>
				<Columns3Icon className="-ms-1 opacity-60" size={16} aria-hidden="true" />
				{messages.columns}
			</DropdownMenuTrigger>
			<DropdownMenuContent align="end">
				<DropdownMenuLabel>{messages.toggleColumns}</DropdownMenuLabel>
				{table
					.getAllColumns()
					.filter((column) => column.getCanHide())
					.map((column) => {
						const label = column.columnDef.meta?.headerTitle ?? column.id;
						return (
							<DropdownMenuCheckboxItem
								key={column.id}
								className="capitalize"
								checked={column.getIsVisible()}
								onCheckedChange={(value) => column.toggleVisibility(!!value)}
							>
								{label}
							</DropdownMenuCheckboxItem>
						);
					})}
			</DropdownMenuContent>
		</DropdownMenu>
	);
};
