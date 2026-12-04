import { ChevronRightIcon, ChevronsLeftIcon } from "lucide-react";

import { cn } from "../lib/cn";
import { useUIMessages } from "../provider/ui-provider";
import { Button } from "./button";

export type CursorPaginationProps = {
	/** The first page is open — "First page" is disabled */
	isFirst: boolean;
	/** Next page cursor from the response; `null` — this is the last page */
	nextCursor: string | null;
	onFirst: () => void;
	onNext: (cursor: string) => void;
	/** Overrides `messages.firstPage` */
	firstLabel?: string;
	/** Overrides `messages.nextPage` */
	nextLabel?: string;
	className?: string;
};

/** Cursor-based pagination without a total count: "first page" and "next". */
export function CursorPagination({
	isFirst,
	nextCursor,
	onFirst,
	onNext,
	firstLabel,
	nextLabel,
	className
}: CursorPaginationProps) {
	const messages = useUIMessages();
	return (
		<div className={cn("flex justify-end gap-2 *:max-sm:flex-1", className)}>
			<Button
				type="button"
				variant="outline"
				size="sm"
				disabled={isFirst}
				onClick={onFirst}
			>
				<ChevronsLeftIcon /> {firstLabel ?? messages.firstPage}
			</Button>
			<Button
				type="button"
				variant="outline"
				size="sm"
				disabled={!nextCursor}
				onClick={() => {
					if (nextCursor) onNext(nextCursor);
				}}
			>
				{nextLabel ?? messages.nextPage} <ChevronRightIcon />
			</Button>
		</div>
	);
}
