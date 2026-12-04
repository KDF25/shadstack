import { type Table } from "@tanstack/react-table";
import { type ReactNode, useCallback, useMemo, useRef } from "react";

import type { TViewModeType } from "../model";

import { Filters } from "./filters";

interface SmartTableFiltersProps<TData extends object> {
	id: string;
	table: Table<TData>;
	showSearchFilter?: boolean;
	showStatusFilter?: boolean;
	showVisibilityFilter?: boolean;
	statusTabs?: { label: string; value: string }[];
	activeStatusTab?: string;
	onStatusTabChange?: (value: string) => void;
	showStatusTabsFilter?: boolean;
	search?: string;
	onSearchChange?: (value: string) => void;
	minSearchLength?: number;
	/** Locked search: the field is read-only and a click calls onSearchClick (e.g. a paywall/sign-in gate) */
	onSearchClick?: () => void;
	status?: string[];
	onStatusChange?: (value: string[]) => void;
	statusOptions?: { label: string; value: string }[];
	currentView?: TViewModeType;
	searchKey?: keyof TData;
	statusKey?: keyof TData;
	trailing?: ReactNode;
}

export function SmartTableFilters<TData extends object>({
	id,
	table,
	showSearchFilter,
	showStatusFilter,
	showVisibilityFilter,
	statusTabs,
	activeStatusTab,
	onStatusTabChange,
	showStatusTabsFilter,
	search,
	onSearchChange,
	minSearchLength,
	onSearchClick,
	status: controlledStatus,
	onStatusChange,
	statusOptions,
	currentView = "table",
	searchKey,
	statusKey = "status" as keyof TData,
	trailing
}: SmartTableFiltersProps<TData>) {
	const inputRef = useRef<HTMLInputElement>(null);

	// getColumn logs an error for a missing column, and the status column may not exist
	const statusColumn = table
		.getAllLeafColumns()
		.find((column) => column.id === statusKey);
	const facetedValues = statusColumn?.getFacetedUniqueValues();

	const uniqueStatusValues = useMemo(() => {
		if (!facetedValues) return [];
		return Array.from(facetedValues.keys()).sort();
	}, [facetedValues]);

	const filterValue = statusColumn?.getFilterValue() as string[];
	const selectedStatuses = useMemo(() => {
		return filterValue ?? [];
	}, [filterValue]);

	const handleStatusChange = useCallback(
		(checked: boolean, value: string) => {
			const filterValue = statusColumn?.getFilterValue() as string[];
			const newFilterValue = filterValue ? [...filterValue] : [];

			if (checked) {
				newFilterValue.push(value);
			} else {
				const index = newFilterValue.indexOf(value);
				if (index > -1) {
					newFilterValue.splice(index, 1);
				}
			}

			statusColumn?.setFilterValue(newFilterValue.length ? newFilterValue : undefined);
		},
		[statusColumn]
	);

	return (
		<Filters<TData>
			id={id}
			inputRef={inputRef}
			table={table}
			selectedStatuses={selectedStatuses}
			uniqueStatusValues={uniqueStatusValues}
			handleStatusChange={handleStatusChange}
			showSearchFilter={showSearchFilter}
			showStatusFilter={showStatusFilter}
			showVisibilityFilter={showVisibilityFilter}
			statusTabs={statusTabs}
			activeStatusTab={activeStatusTab}
			onStatusTabChange={onStatusTabChange}
			showStatusTabsFilter={showStatusTabsFilter}
			search={search}
			onSearchChange={onSearchChange}
			minSearchLength={minSearchLength}
			onSearchClick={onSearchClick}
			status={controlledStatus}
			onStatusChange={onStatusChange}
			statusOptions={statusOptions}
			currentView={currentView}
			searchKey={searchKey}
			trailing={trailing}
		/>
	);
}
