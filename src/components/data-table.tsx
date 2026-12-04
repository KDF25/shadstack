import { ArrowDownIcon, ArrowUpDownIcon, ArrowUpIcon } from "lucide-react";
import type { KeyboardEvent, ReactNode } from "react";

import { cn } from "../lib/cn";
import { useUIMessages } from "../provider/ui-provider";
import { Skeleton } from "./skeleton";
import { EmptyState, ErrorState } from "./states";

export type DataTableSort = { id: string; direction: "asc" | "desc" };

/** How a column is shown in the card on narrow screens. */
export type DataTableMobileRole = "title" | "subtitle" | "field" | "actions" | "hidden";

export type DataTableColumn<TRow> = {
	/** Unique column id; also passed to `onSortChange` */
	id: string;
	header: ReactNode;
	cell: (row: TRow, index: number) => ReactNode;
	/**
	 * How the column looks in the card on narrow screens:
	 * `title` — card title, `subtitle` — line below it, `field` (default) — a "label: value" pair,
	 * `actions` — buttons in the card corner, `hidden` — not shown.
	 */
	mobile?: DataTableMobileRole;
	align?: "start" | "center" | "end";
	/** The column header becomes a sort button */
	sortable?: boolean;
	/** Cell and header classes on desktop */
	className?: string;
};

/** Container width from which the table is shown as a table instead of cards. */
export type DataTableBreakpoint = "lg" | "xl" | "2xl" | "3xl" | "4xl";

export type DataTableProps<TRow> = {
	columns: DataTableColumn<TRow>[];
	data: TRow[];
	getRowId: (row: TRow) => string | number;
	/** Without data — skeleton; with data — dimmed rows */
	loading?: boolean;
	/** Loading error: `true` — default text, a node — your own */
	error?: boolean | ReactNode;
	onRetry?: () => void;
	/** Custom empty state instead of the default `EmptyState` */
	empty?: ReactNode;
	/** Current sort (controlled) */
	sort?: DataTableSort | null;
	/** Header click cycles: asc → desc → unsorted */
	onSortChange?: (sort: DataTableSort | null) => void;
	onRowClick?: (row: TRow) => void;
	/** Container width from which to show the table. Default `2xl` (42rem) */
	cardBreakpoint?: DataTableBreakpoint;
	/** Table caption for screen readers */
	caption?: string;
	skeletonRows?: number;
	className?: string;
};

const tableVisibleClassName: Record<DataTableBreakpoint, string> = {
	lg: "hidden @lg/table:block",
	xl: "hidden @xl/table:block",
	"2xl": "hidden @2xl/table:block",
	"3xl": "hidden @3xl/table:block",
	"4xl": "hidden @4xl/table:block"
};

const cardsVisibleClassName: Record<DataTableBreakpoint, string> = {
	lg: "@lg/table:hidden",
	xl: "@xl/table:hidden",
	"2xl": "@2xl/table:hidden",
	"3xl": "@3xl/table:hidden",
	"4xl": "@4xl/table:hidden"
};

const alignClassName = {
	start: "text-left",
	center: "text-center",
	end: "text-right"
} as const;

function nextSort(
	current: DataTableSort | null | undefined,
	id: string
): DataTableSort | null {
	if (current?.id !== id) return { id, direction: "asc" };
	return current.direction === "asc" ? { id, direction: "desc" } : null;
}

function onActivate(handler: () => void) {
	return (event: KeyboardEvent) => {
		if (event.key === "Enter" || event.key === " ") {
			event.preventDefault();
			handler();
		}
	};
}

/**
 * Data table that turns into a list of cards in a narrow container.
 * Data, sorting and pagination live outside (props): the table knows nothing about fetching.
 */
export function DataTable<TRow>({
	columns,
	data,
	getRowId,
	loading = false,
	error,
	onRetry,
	empty,
	sort,
	onSortChange,
	onRowClick,
	cardBreakpoint = "2xl",
	caption,
	skeletonRows = 5,
	className
}: DataTableProps<TRow>) {
	const messages = useUIMessages();

	if (error) {
		return (
			<div className={cn("rounded-xl border", className)}>
				{error === true ? <ErrorState onRetry={onRetry} /> : error}
			</div>
		);
	}

	if (!loading && data.length === 0) {
		return (
			<div className={cn("rounded-xl border", className)}>{empty ?? <EmptyState />}</div>
		);
	}

	const showSkeleton = loading && data.length === 0;
	const titleColumn = columns.find((column) => column.mobile === "title");
	const subtitleColumns = columns.filter((column) => column.mobile === "subtitle");
	const actionColumns = columns.filter((column) => column.mobile === "actions");
	const fieldColumns = columns.filter((column) => (column.mobile ?? "field") === "field");

	return (
		<div
			data-slot="data-table"
			aria-busy={loading || undefined}
			className={cn(
				"@container/table w-full",
				loading && !showSkeleton && "opacity-60",
				className
			)}
		>
			{/* Table — in a wide container */}
			<div
				className={cn(
					"overflow-x-auto rounded-xl border",
					tableVisibleClassName[cardBreakpoint]
				)}
			>
				<table className="w-full caption-bottom text-sm">
					{caption ? <caption className="sr-only">{caption}</caption> : null}
					<thead className="border-b bg-muted/40">
						<tr>
							{columns.map((column) => {
								const sorted = sort?.id === column.id ? sort.direction : undefined;
								const align = alignClassName[column.align ?? "start"];
								return (
									<th
										key={column.id}
										scope="col"
										aria-sort={
											sorted === "asc"
												? "ascending"
												: sorted === "desc"
													? "descending"
													: undefined
										}
										className={cn(
											"h-10 whitespace-nowrap px-3 font-medium text-muted-foreground",
											align,
											column.className
										)}
									>
										{column.sortable && onSortChange ? (
											<button
												type="button"
												onClick={() => onSortChange(nextSort(sort, column.id))}
												aria-label={
													sorted === "asc"
														? messages.sortDescending
														: messages.sortAscending
												}
												className="-mx-2 inline-flex items-center gap-1 rounded-md px-2 py-1 outline-none hover:bg-accent hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
											>
												{column.header}
												{sorted === "asc" ? (
													<ArrowUpIcon className="size-3.5" />
												) : sorted === "desc" ? (
													<ArrowDownIcon className="size-3.5" />
												) : (
													<ArrowUpDownIcon className="size-3.5 opacity-50" />
												)}
											</button>
										) : (
											column.header
										)}
									</th>
								);
							})}
						</tr>
					</thead>
					<tbody>
						{showSkeleton
							? Array.from({ length: skeletonRows }, (_, rowIndex) => (
									<tr key={rowIndex} className="border-b last:border-0">
										{columns.map((column) => (
											<td key={column.id} className="px-3 py-3">
												<Skeleton className="h-4 w-full max-w-40" />
											</td>
										))}
									</tr>
								))
							: data.map((row, rowIndex) => (
									<tr
										key={getRowId(row)}
										onClick={onRowClick ? () => onRowClick(row) : undefined}
										onKeyDown={onRowClick ? onActivate(() => onRowClick(row)) : undefined}
										tabIndex={onRowClick ? 0 : undefined}
										className={cn(
											"border-b transition-colors last:border-0 hover:bg-muted/40",
											onRowClick &&
												"cursor-pointer outline-none focus-visible:bg-muted/60 focus-visible:ring-[3px] focus-visible:ring-inset focus-visible:ring-ring/50"
										)}
									>
										{columns.map((column) => (
											<td
												key={column.id}
												className={cn(
													"px-3 py-3 align-middle",
													alignClassName[column.align ?? "start"],
													column.className
												)}
											>
												{column.cell(row, rowIndex)}
											</td>
										))}
									</tr>
								))}
					</tbody>
				</table>
			</div>

			{/* Cards — in a narrow container */}
			<ul className={cn("flex flex-col gap-3", cardsVisibleClassName[cardBreakpoint])}>
				{showSkeleton
					? Array.from({ length: Math.min(skeletonRows, 3) }, (_, index) => (
							<li key={index} className="flex flex-col gap-3 rounded-xl border p-4">
								<Skeleton className="h-5 w-2/3" />
								<Skeleton className="h-4 w-full" />
								<Skeleton className="h-4 w-1/2" />
							</li>
						))
					: data.map((row, rowIndex) => (
							<li
								key={getRowId(row)}
								onClick={onRowClick ? () => onRowClick(row) : undefined}
								onKeyDown={onRowClick ? onActivate(() => onRowClick(row)) : undefined}
								tabIndex={onRowClick ? 0 : undefined}
								className={cn(
									"flex flex-col gap-3 rounded-xl border bg-card p-4 text-sm",
									onRowClick &&
										"cursor-pointer outline-none active:bg-muted/40 focus-visible:ring-[3px] focus-visible:ring-ring/50"
								)}
							>
								{titleColumn || actionColumns.length > 0 || subtitleColumns.length > 0 ? (
									<div className="flex items-start justify-between gap-3">
										<div className="flex min-w-0 flex-col gap-1">
											{titleColumn ? (
												<div className="font-medium">
													{titleColumn.cell(row, rowIndex)}
												</div>
											) : null}
											{subtitleColumns.map((column) => (
												<div key={column.id} className="text-muted-foreground">
													{column.cell(row, rowIndex)}
												</div>
											))}
										</div>
										{actionColumns.length > 0 ? (
											<div
												className="flex shrink-0 items-center gap-1"
												onClick={(event) => event.stopPropagation()}
												onKeyDown={(event) => event.stopPropagation()}
											>
												{actionColumns.map((column) => (
													<div key={column.id}>{column.cell(row, rowIndex)}</div>
												))}
											</div>
										) : null}
									</div>
								) : null}
								{fieldColumns.length > 0 ? (
									<dl className="flex flex-col gap-2">
										{fieldColumns.map((column) => (
											<div
												key={column.id}
												className="flex items-baseline justify-between gap-4"
											>
												<dt className="shrink-0 text-muted-foreground">
													{column.header}
												</dt>
												<dd className="min-w-0 text-right">
													{column.cell(row, rowIndex)}
												</dd>
											</div>
										))}
									</dl>
								) : null}
							</li>
						))}
			</ul>
		</div>
	);
}
