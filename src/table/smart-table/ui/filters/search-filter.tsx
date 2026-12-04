import { useUIMessages } from "../../../../provider/ui-provider";

import type { Table } from "@tanstack/react-table";
import { CircleXIcon, ListFilterIcon } from "lucide-react";
import { type RefObject, useEffect, useState } from "react";

import { useDebounce } from "../../../../hooks/use-debounce";
import { cn } from "../../../../lib/cn";
import { Input } from "../../../../components/input";

interface ISearchFilterProps<TData extends object> {
	// add your props here
	id: string;
	inputRef: RefObject<HTMLInputElement | null>;
	table: Table<TData>;
	search?: string;
	onSearchChange?: (value: string) => void;
	searchKey?: keyof TData;
	minSearchLength?: number;
	/** Locked search: the field is read-only and a click opens a gate */
	onSearchClick?: () => void;
}

export const SearchFilter = <TData extends object>({
	id,
	inputRef,
	table,
	search,
	onSearchChange,
	searchKey = "name" as keyof TData,
	minSearchLength = 3,
	onSearchClick
}: ISearchFilterProps<TData>) => {
	const messages = useUIMessages();
	const isControlled = search !== undefined;
	const externalValue = isControlled
		? search
		: ((table.getColumn(searchKey as string)?.getFilterValue() ?? "") as string);

	const [localSearch, setLocalSearch] = useState(externalValue);
	const debouncedSearch = useDebounce(localSearch, 500);

	// Sync local search with external value (e.g. if filters are reset from outside)
	useEffect(() => {
		setLocalSearch(externalValue);
	}, [externalValue]);

	// Apply debounced search value to table or callback
	useEffect(() => {
		if (debouncedSearch === externalValue) return;

		const shouldApply =
			debouncedSearch.length === 0 || debouncedSearch.length >= minSearchLength;

		if (shouldApply) {
			if (onSearchChange) {
				onSearchChange(debouncedSearch);
			} else {
				table.getColumn(searchKey as string)?.setFilterValue(debouncedSearch);
			}
		}
	}, [debouncedSearch, onSearchChange, table, externalValue, searchKey, minSearchLength]);

	return (
		<div className="relative min-w-0 flex-1 basis-60 lg:max-w-sm">
			<Input
				id={`${id}-input`}
				ref={inputRef}
				className={cn("peer w-full ps-9", Boolean(localSearch) && "pe-9")}
				value={localSearch}
				onChange={(e) => {
					setLocalSearch(e.target.value);
				}}
				readOnly={Boolean(onSearchClick)}
				onClick={onSearchClick}
				onKeyDown={(e) => {
					if (onSearchClick && e.key === "Enter") onSearchClick();
				}}
				placeholder={messages.search}
				type="text"
				aria-label={messages.search}
			/>
			<div className="text-muted-foreground/80 pointer-events-none absolute inset-y-0 start-0 flex items-center justify-center ps-3 peer-disabled:opacity-50">
				<ListFilterIcon size={16} aria-hidden="true" />
			</div>
			{Boolean(localSearch) && (
				<button
					className="text-muted-foreground/80 hover:text-foreground focus-visible:border-ring focus-visible:ring-ring/50 absolute inset-y-0 end-0 flex h-full w-9 items-center justify-center rounded-e-md transition-[color,box-shadow] outline-none focus:z-10 focus-visible:ring-[3px] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50"
					aria-label={messages.clear}
					onClick={() => {
						setLocalSearch("");
						if (inputRef.current) {
							inputRef.current.focus();
						}
					}}
				>
					<CircleXIcon size={16} aria-hidden="true" />
				</button>
			)}
		</div>
	);
};
