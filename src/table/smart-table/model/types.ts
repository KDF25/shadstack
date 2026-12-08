import {
	type ColumnDef,
	type OnChangeFn,
	type PaginationState,
	type SortingState
} from "@tanstack/react-table";
import { type FC, type ReactNode } from "react";

import { type DataGridProps } from "../../data-grid/data-grid";

/** list — long cards; available only when listCard is passed */
export type TViewModeType = "table" | "cards" | "list";

export interface IViewModeBase {
	useViewMode?: boolean;
	defaultViewMode?: TViewModeType;
	/** localStorage key for the view; without it the view is shared by all keyless tables */
	viewModeKey?: string;
	/** Only this view on mobile, without a switcher; the desktop choice is kept */
	mobileViewMode?: TViewModeType;
	/** Temporarily show this view (if available); the stored choice is untouched */
	forcedViewMode?: TViewModeType;
	cardSkeleton?: FC;
}

export interface IViewModeEnabled<TData extends object> extends IViewModeBase {
	useViewMode: true;
	card: FC<{ data: TData }>;
	CardsClassName?: string;
	/** Long card — the third "list" view; without it the view doesn't exist */
	listCard?: FC<{ data: TData }>;
	listCardSkeleton?: FC;
	ListClassName?: string;
}

export interface IViewModeDisabled extends IViewModeBase {
	useViewMode?: false;
	card?: never;
	CardsClassName?: never;
	listCard?: never;
	listCardSkeleton?: never;
	ListClassName?: never;
}

export type TViewMode<TData extends object> = IViewModeEnabled<TData> | IViewModeDisabled;

export interface ISmartTableFilters {
	showTopFilters?: boolean;
	showSearchFilter?: boolean;
	showStatusFilter?: boolean;
	showVisibilityFilter?: boolean;
	search?: string;
	onSearchChange?: (value: string) => void;
	minSearchLength?: number;
	/** Locked search: the field is read-only and a click calls onSearchClick (e.g. a paywall/sign-in gate) */
	onSearchClick?: () => void;
	status?: string[];
	onStatusChange?: (value: string[]) => void;
	statusOptions?: { label: string; value: string }[];
}

/** Infinite feed instead of pagination */
export interface ISmartTableInfinite {
	hasNextPage: boolean;
	isFetchingNextPage: boolean;
	/** Next page failed: loading pauses, a retry replaces the skeletons at the bottom */
	isNextPageError?: boolean;
	onLoadMore: () => void;
	/** Virtualize all views; true by default */
	virtualize?: boolean;
	/** Minimum grid card width, px; 280 by default */
	minCardWidth?: number;
	/** Maximum grid columns; fewer if cards don't fit */
	maxColumns?: number;
	/** Estimated list card height before measuring, px; 240 by default */
	listItemSize?: number;
}

export interface ISmartTableProps<TData extends object> extends Omit<
	DataGridProps<TData>,
	"children" | "recordCount"
> {
	columns: ColumnDef<TData, unknown>[];
	data: TData[];
	recordCount?: number;
	/** Table container classes — e.g. a translucent surface over the page background */
	TableClassName?: string;
	actions?: ReactNode;
	topChildren?: ReactNode;
	/** Custom empty state instead of the default one */
	emptyState?: ReactNode;
	statusTabs?: { label: string; value: string }[];
	activeStatusTab?: string;
	onStatusTabChange?: (value: string) => void;
	showStatusTabsFilter?: boolean;
	showPagination?: boolean;
	pagination?: PaginationState;
	defaultPageSize?: number;
	onPaginationChange?: OnChangeFn<PaginationState>;
	/** Server-side sorting: state lives outside, rows arrive already ordered */
	sorting?: SortingState;
	onSortingChange?: OnChangeFn<SortingState>;
	/** Stable row id: cell state doesn't jump to another row when a refetch reorders data */
	getRowId?: (row: TData) => string;
	getSubRows?: (row: TData) => TData[] | undefined;
	getRowCanExpand?: (row: { original: TData }) => boolean;
	onRowsReorder?: (oldIndex: number, newIndex: number) => void;
	searchKey?: keyof TData;
	statusKey?: keyof TData;
	defaultExpanded?: boolean;
	/** Infinite scroll feed; without it — regular pagination */
	infinite?: ISmartTableInfinite;
}

export type TSmartTableProps<TData extends object> = ISmartTableProps<TData> &
	ISmartTableFilters &
	TViewMode<TData>;

export interface IStatusTabs {
	label: string;
	value: string;
}
