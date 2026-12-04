import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";

import { cn } from "../lib/cn";
import { formatMessage } from "../lib/format-message";
import { useUIMessages } from "../provider/ui-provider";
import { Button } from "./button";

export type PaginationProps = {
	/** Current page, 1-based */
	page: number;
	pageCount: number;
	onPageChange: (page: number) => void;
	/** How many page numbers to show on each side of the current one. Default 1 */
	siblingCount?: number;
	className?: string;
};

type PageItem = number | "ellipsis-start" | "ellipsis-end";

function range(from: number, to: number): number[] {
	return Array.from({ length: to - from + 1 }, (_, index) => from + index);
}

/** Page numbers with ellipses and a stable count of slots: 1 2 3 4 5 … 20, 1 … 9 10 11 … 20 */
export function getPageItems(
	page: number,
	pageCount: number,
	siblingCount = 1
): PageItem[] {
	const totalSlots = siblingCount * 2 + 5;
	if (pageCount <= totalSlots) return range(1, pageCount);

	const start = Math.max(
		Math.min(page - siblingCount, pageCount - siblingCount * 2 - 2),
		3
	);
	const end = Math.min(
		Math.max(page + siblingCount, siblingCount * 2 + 3),
		pageCount - 2
	);

	return [
		1,
		start > 3 ? "ellipsis-start" : 2,
		...range(start, end),
		end < pageCount - 2 ? "ellipsis-end" : pageCount - 1,
		pageCount
	];
}

/**
 * Pagination. In a narrow container: "‹ Page 3 of 20 ›"; from `@lg` (32rem): page numbers.
 * Fetches nothing: the page comes in and goes out through props.
 */
export function Pagination({
	page,
	pageCount,
	onPageChange,
	siblingCount = 1,
	className
}: PaginationProps) {
	const messages = useUIMessages();
	if (pageCount <= 1) return null;

	const items = getPageItems(page, pageCount, siblingCount);

	return (
		<nav
			data-slot="pagination"
			aria-label={messages.paginationLabel}
			className={cn("@container/pagination w-full", className)}
		>
			<div className="flex items-center justify-between gap-2 @lg/pagination:justify-center">
				<Button
					variant="outline"
					size="icon"
					aria-label={messages.previousPage}
					disabled={page <= 1}
					onClick={() => onPageChange(page - 1)}
				>
					<ChevronLeftIcon />
				</Button>

				<span
					className="text-sm text-muted-foreground @lg/pagination:hidden"
					aria-live="polite"
				>
					{formatMessage(messages.pageOf, { page, pageCount })}
				</span>

				<ul className="hidden items-center gap-1 @lg/pagination:flex">
					{items.map((item) =>
						typeof item === "number" ? (
							<li key={item}>
								<Button
									variant={item === page ? "outline" : "ghost"}
									size="icon"
									aria-current={item === page ? "page" : undefined}
									onClick={() => onPageChange(item)}
								>
									{item}
								</Button>
							</li>
						) : (
							<li
								key={item}
								aria-hidden
								className="flex size-9 items-center justify-center text-muted-foreground"
							>
								…
							</li>
						)
					)}
				</ul>

				<Button
					variant="outline"
					size="icon"
					aria-label={messages.nextPage}
					disabled={page >= pageCount}
					onClick={() => onPageChange(page + 1)}
				>
					<ChevronRightIcon />
				</Button>
			</div>
		</nav>
	);
}
