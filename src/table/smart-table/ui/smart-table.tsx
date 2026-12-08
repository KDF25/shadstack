import {
	type ColumnFiltersState,
	type PaginationState,
	type SortingState,
	type VisibilityState,
	getCoreRowModel,
	getExpandedRowModel,
	getFacetedUniqueValues,
	getFilteredRowModel,
	getPaginationRowModel,
	getSortedRowModel,
	useReactTable
} from "@tanstack/react-table";
import { LayoutGridIcon, LayoutListIcon, StretchHorizontalIcon } from "lucide-react";
import { memo, useCallback, useEffect, useId, useState } from "react";

import { cn } from "../../../lib/cn";
import {
	OptionTabs,
	OptionTabsContent,
	OptionTabsList,
	OptionTabsTrigger
} from "../../../components/option-tabs";
import { DataGrid, DataGridContainer } from "../../data-grid/data-grid";
import { DataGridTable } from "../../data-grid/data-grid-table";
import { DataGridTableDnD } from "../../data-grid/data-grid-table-dnd";

import {
	type TSmartTableProps,
	type TViewModeType,
	useResponsiveViewMode
} from "../model";

import { EmptyState } from "./empty-state";
import { DataGridTableVirtual, InfiniteFooter } from "./infinite";
import { SmartTableCards } from "./smart-table-cards";
import { SmartTableFilters } from "./smart-table-filters";
import { SmartTablePagination } from "./smart-table-pagination";

/** View switcher width by tab count — full class names so Tailwind can see them */
const VIEW_TABS_WIDTH: Record<number, string> = {
	2: "w-24",
	3: "w-36"
};

/**
 * Mobile hiding uses a px threshold like useIsMobile. `max-md` is in rem: with a large browser font
 * CSS would hide the switcher before JS drops the table, leaving no way out of it
 */
const MOBILE_HIDDEN = "max-[768px]:hidden";

function SmartTableInner<TData extends object>({
	columns,
	data,
	actions,
	defaultExpanded = false,
	showPagination = true,
	showSearchFilter = true,
	showStatusFilter = true,
	showVisibilityFilter = false,
	showTopFilters = true,
	topChildren,
	emptyState,
	useViewMode = false,
	defaultViewMode = "table",
	viewModeKey = "default",
	mobileViewMode,
	forcedViewMode,
	card: Card,
	cardSkeleton: CardSkeleton,
	CardsClassName,
	listCard: ListCard,
	listCardSkeleton: ListCardSkeleton,
	ListClassName,
	TableClassName,
	statusTabs,
	activeStatusTab,
	onStatusTabChange,
	showStatusTabsFilter = false,
	recordCount,
	isLoading = false,
	loadingMode = "skeleton",
	tableLayout,
	pagination: externalPagination,
	defaultPageSize = 10,
	onPaginationChange: externalOnPaginationChange,
	sorting: externalSorting,
	onSortingChange: externalOnSortingChange,
	getRowId,
	search,
	onSearchChange,
	minSearchLength,
	onSearchClick,
	status,
	onStatusChange,
	statusOptions,
	getSubRows,
	getRowCanExpand,
	searchKey,
	statusKey,
	infinite,
	...props
}: TSmartTableProps<TData>) {
	const id = useId();
	// Infinite feed: all loaded rows without pagination, virtualized by default
	const isVirtual = Boolean(infinite) && infinite?.virtualize !== false;
	const isPaginated = !infinite;
	const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
	const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
	const [internalPagination, setInternalPagination] = useState<PaginationState>({
		pageIndex: 0,
		pageSize: defaultPageSize
	});
	const pagination = externalPagination ?? internalPagination;
	const onPaginationChange = externalOnPaginationChange ?? setInternalPagination;

	const [internalSorting, setInternalSorting] = useState<SortingState>([]);
	const sorting = externalSorting ?? internalSorting;
	const onSortingChange = externalOnSortingChange ?? setInternalSorting;
	const getColumnIds = useCallback(
		(cols: typeof columns) =>
			cols
				.map((column) => {
					if ("id" in column && column.id) return column.id as string;
					if ("accessorKey" in column && column.accessorKey)
						return column.accessorKey as string;
					return "";
				})
				.filter(Boolean),
		[]
	);

	const [columnOrder, setColumnOrder] = useState<string[]>(getColumnIds(columns));

	// Sync columnOrder when columns change
	useEffect(() => {
		setColumnOrder(getColumnIds(columns));
	}, [columns, getColumnIds]);

	const table = useReactTable({
		data,
		columns,
		state: {
			sorting,
			pagination,
			columnFilters,
			columnVisibility,
			columnOrder
		},
		initialState: {
			expanded: defaultExpanded || {}
		},
		onSortingChange,
		manualSorting: externalSorting !== undefined,
		onPaginationChange,
		onColumnFiltersChange: setColumnFilters,
		onColumnVisibilityChange: setColumnVisibility,
		onColumnOrderChange: setColumnOrder,
		getCoreRowModel: getCoreRowModel(),
		getSortedRowModel: getSortedRowModel(),
		...(isPaginated &&
		(showPagination || recordCount !== undefined || Boolean(getSubRows))
			? { getPaginationRowModel: getPaginationRowModel() }
			: {}),
		getFilteredRowModel: getFilteredRowModel(),
		getFacetedUniqueValues: getFacetedUniqueValues(),
		getExpandedRowModel: getExpandedRowModel(),
		// Keep expanded children on the same page as their parent
		paginateExpandedRows: false,
		getRowCanExpand: getRowCanExpand as any,
		getSubRows,
		getRowId,
		columnResizeMode: "onChange",
		enableSortingRemoval: false,
		autoResetPageIndex: false,
		manualPagination: isPaginated && recordCount !== undefined,
		pageCount:
			isPaginated && recordCount !== undefined
				? Math.ceil(recordCount / pagination.pageSize)
				: -1
	});

	// If the current page is empty (e.g. after a delete) and it isn't the first page,
	// go to the previous page.
	useEffect(() => {
		if (
			isPaginated &&
			!isLoading &&
			pagination.pageIndex > 0 &&
			data.length === 0 &&
			recordCount !== undefined &&
			recordCount > 0
		) {
			table.setPageIndex(pagination.pageIndex - 1);
		}
	}, [isPaginated, data.length, isLoading, recordCount, pagination.pageIndex, table]);

	// Props shared by cards and list cards
	// Cards follow the table's row model: client-side search, status filter, sorting and pagination
	// apply to every view (server-driven data passes through unchanged)
	const cardsData = table
		.getRowModel()
		.rows.filter((row) => row.depth === 0)
		.map((row) => row.original);
	const cardsProps = {
		data: cardsData,
		isLoading,
		showSkeleton: loadingMode === "skeleton",
		skeletonCount: pagination.pageSize,
		emptyState,
		infinite
	};

	const VIEW_CONFIG = [
		...(useViewMode && Card
			? [
					{
						type: "cards" as const,
						component: (
							<SmartTableCards
								{...cardsProps}
								item={Card}
								skeleton={CardSkeleton}
								layout="grid"
								className={cn(
									"grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4",
									CardsClassName
								)}
							/>
						),
						icon: <LayoutGridIcon className="w-3 h-3" />
					}
				]
			: []),
		...(useViewMode && ListCard
			? [
					{
						type: "list" as const,
						component: (
							<SmartTableCards
								{...cardsProps}
								item={ListCard}
								skeleton={ListCardSkeleton}
								layout="list"
								className={cn("flex flex-col gap-3", ListClassName)}
							/>
						),
						icon: <LayoutListIcon className="w-3 h-3" />
					}
				]
			: []),
		{
			type: "table" as const,
			component: (
				// contain:inline-size — the table width doesn't stretch its parent (a 1fr grid/flex column),
				// a wide table scrolls inside the container
				<DataGridContainer
					className={cn("custom-scrollbar [contain:inline-size]", TableClassName)}
				>
					{tableLayout?.columnsDraggable || tableLayout?.rowsDraggable ? (
						<DataGridTableDnD />
					) : isVirtual && !isLoading ? (
						<DataGridTableVirtual
							skeletonRows={infinite?.isFetchingNextPage ? pagination.pageSize : 0}
						/>
					) : (
						<DataGridTable />
					)}
				</DataGridContainer>
			),
			icon: <StretchHorizontalIcon className="w-3 h-3" />
		}
	];

	// No table on mobile: of three views, two stay in the switcher
	const {
		viewMode: currentView,
		setViewMode: setCurrentView,
		viewModes
	} = useResponsiveViewMode(
		viewModeKey,
		defaultViewMode,
		VIEW_CONFIG.map((item) => item.type),
		mobileViewMode,
		forcedViewMode
	);

	// With two views (or mobileViewMode) only one remains on mobile — no switcher needed.
	// Hidden via CSS, not useIsMobile, so the filter row doesn't jump after hydration
	const isSwitcherHiddenOnMobile =
		VIEW_CONFIG.length === 2 || VIEW_CONFIG.some((item) => item.type === mobileViewMode);
	// On mobile the view isn't a table, and status/column filters exist only for the table (filters.tsx):
	// if nothing but the switcher remains, the whole row is hidden, without an empty gap
	const isToolbarHiddenOnMobile =
		isSwitcherHiddenOnMobile &&
		!topChildren &&
		!actions &&
		!(showTopFilters && (showSearchFilter || Boolean(statusTabs?.length)));

	// Actions and the view switcher go last in the controls group,
	// so they wrap together with search and filters
	const trailing =
		actions || useViewMode ? (
			<>
				{actions}
				{useViewMode && (
					<OptionTabsList
						className={cn(
							"h-9 shrink-0",
							VIEW_TABS_WIDTH[viewModes.length] ?? "w-24",
							isSwitcherHiddenOnMobile && MOBILE_HIDDEN
						)}
					>
						{VIEW_CONFIG.filter((item) => viewModes.includes(item.type)).map((item) => (
							<OptionTabsTrigger
								key={item.type}
								value={item.type}
								// View switcher — no focus ring, the active tab is visible anyway
								className="focus-visible:border-transparent focus-visible:ring-0"
							>
								{item.icon}
							</OptionTabsTrigger>
						))}
					</OptionTabsList>
				)}
			</>
		) : null;

	return (
		<DataGrid
			table={table}
			recordCount={recordCount ?? data.length}
			isLoading={isLoading}
			loadingMode={loadingMode}
			tableLayout={tableLayout}
			emptyMessage={emptyState ?? <EmptyState />}
			{...props}
		>
			<OptionTabs
				value={currentView}
				onValueChange={(val) => setCurrentView(val as TViewModeType)}
			>
				<div className="space-y-4">
					{(topChildren || showTopFilters || actions || useViewMode) && (
						// Flat flex-wrap: if tabs and controls don't fit on one line,
						// controls (with actions and the view switcher) wrap,
						// and tabs scroll horizontally when short on width
						<div
							className={cn(
								"flex flex-wrap items-center gap-3",
								isToolbarHiddenOnMobile && MOBILE_HIDDEN
							)}
						>
							{topChildren}
							{showTopFilters ? (
								<SmartTableFilters
									id={id}
									table={table}
									showSearchFilter={showSearchFilter}
									showStatusFilter={showStatusFilter}
									showVisibilityFilter={showVisibilityFilter}
									showStatusTabsFilter={showStatusTabsFilter}
									statusTabs={statusTabs}
									activeStatusTab={activeStatusTab}
									onStatusTabChange={onStatusTabChange}
									search={search}
									onSearchChange={onSearchChange}
									minSearchLength={minSearchLength}
									onSearchClick={onSearchClick}
									status={status}
									onStatusChange={onStatusChange}
									statusOptions={statusOptions}
									currentView={currentView}
									searchKey={searchKey}
									statusKey={statusKey}
									trailing={trailing}
								/>
							) : (
								trailing && (
									<div className="ml-auto flex shrink-0 items-center gap-3">
										{trailing}
									</div>
								)
							)}
						</div>
					)}

					{VIEW_CONFIG.map((item) => (
						<OptionTabsContent key={item.type} value={item.type}>
							{item.component}
						</OptionTabsContent>
					))}

					{infinite ? (
						<InfiniteFooter
							infinite={infinite}
							view={currentView}
							count={pagination.pageSize}
							skeleton={
								currentView === "cards"
									? CardSkeleton
									: currentView === "list"
										? ListCardSkeleton
										: undefined
							}
						/>
					) : (
						showPagination && <SmartTablePagination id={id} />
					)}
				</div>
			</OptionTabs>
		</DataGrid>
	);
}

/**
 * Data table with everything a list page needs: search, status filter/tabs, column visibility,
 * pagination or an infinite feed with virtualization, row expansion, row/column drag & drop,
 * and table / cards / list views (the table view drops on phones). Client-side or server-driven
 * (`recordCount` + `pagination` + `onPaginationChange`).
 */
export const SmartTable = memo(SmartTableInner) as typeof SmartTableInner;
