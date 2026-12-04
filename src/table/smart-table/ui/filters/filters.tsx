import type { Table } from "@tanstack/react-table";
import { type ReactNode, type RefObject } from "react";

import { SearchFilter } from "./search-filter";
import { StatusFilter } from "./status-filter";
import { StatusTabsFilter } from "./status-tabs-filter";
import { VisibilityFilter } from "./visibility-filter";

interface IFiltersProps<TData extends object> extends IShowFilters {
	id: string;
	inputRef: RefObject<HTMLInputElement | null>;
	table: Table<TData>;
	selectedStatuses: string[];
	uniqueStatusValues: string[];
	handleStatusChange: (checked: boolean, value: string) => void;
	currentView?: "table" | "cards" | "list";
	searchKey?: keyof TData;
	/** Elements at the end of the controls group (actions, view switcher) */
	trailing?: ReactNode;
}

export interface IShowFilters {
	showSearchFilter?: boolean;
	showStatusFilter?: boolean;
	showVisibilityFilter?: boolean;
	statusTabs?: { label: string; value: string }[];
	activeStatusTab?: string;
	showStatusTabsFilter?: boolean;
	onStatusTabChange?: (value: string) => void;
	search?: string;
	onSearchChange?: (value: string) => void;
	minSearchLength?: number;
	/** Locked search: the field is read-only and a click calls onSearchClick (e.g. a paywall/sign-in gate) */
	onSearchClick?: () => void;
	status?: string[];
	onStatusChange?: (value: string[]) => void;
	statusOptions?: { label: string; value: string }[];
}

export const Filters = <TData extends object>({
	id,
	inputRef,
	table,
	selectedStatuses,
	uniqueStatusValues,
	handleStatusChange,
	showSearchFilter = true,
	showStatusFilter = true,
	showVisibilityFilter = false,
	statusTabs,
	activeStatusTab,
	showStatusTabsFilter = false,
	onStatusTabChange,
	search,
	onSearchChange,
	minSearchLength,
	onSearchClick,
	status: controlledStatus,
	onStatusChange,
	statusOptions,
	currentView = "table",
	searchKey,
	trailing
}: IFiltersProps<TData>) => {
	const showTabs =
		(currentView === "cards" || currentView === "list" || showStatusTabsFilter) &&
		Boolean(statusTabs?.length);
	const showStatus = currentView === "table" && !showStatusTabsFilter && showStatusFilter;
	const showVisibility = currentView === "table" && showVisibilityFilter;
	const hasControls =
		showSearchFilter || showStatus || showVisibility || Boolean(trailing);

	// Fragment: tabs and controls are direct children of the SmartTable flex-wrap toolbar.
	// If they don't fit together, controls (with trailing) move to a new line.
	return (
		<>
			{/* Status tabs filter — cards mode only */}
			{showTabs && statusTabs && (
				<StatusTabsFilter
					statusTabs={statusTabs}
					activeStatusTab={activeStatusTab}
					onStatusTabChange={onStatusTabChange}
				/>
			)}
			{hasControls && (
				<div className="flex min-w-0 grow flex-wrap items-center justify-end gap-3">
					{/* Filter by name or email */}
					{showSearchFilter && (
						<SearchFilter<TData>
							id={id}
							inputRef={inputRef}
							table={table}
							search={search}
							onSearchChange={onSearchChange}
							minSearchLength={minSearchLength}
							onSearchClick={onSearchClick}
							searchKey={searchKey}
						/>
					)}
					{/* Filter by status — table mode only */}
					{showStatus && (
						<StatusFilter
							id={id}
							selectedStatuses={controlledStatus ?? selectedStatuses}
							uniqueStatusValues={uniqueStatusValues}
							handleStatusChange={
								onStatusChange
									? (checked: boolean, value: string) => {
											const current = controlledStatus ?? [];
											const next = checked
												? [...current, value]
												: current.filter((s: string) => s !== value);
											onStatusChange(next);
										}
									: handleStatusChange
							}
							statusOptions={statusOptions}
						/>
					)}
					{/* Toggle columns visibility */}
					{showVisibility && <VisibilityFilter<TData> table={table} />}
					{/* Actions and the view switcher wrap together with filters */}
					{trailing}
				</div>
			)}
		</>
	);
};
