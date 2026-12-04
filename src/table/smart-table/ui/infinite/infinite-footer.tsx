import type { FC } from "react";

import { ErrorState } from "../../../../components/states";
import { Skeleton as SkeletonBlock } from "../../../../components/skeleton";

import type { ISmartTableInfinite, TViewModeType } from "../../model";

import { SkeletonGrid } from "./skeleton-grid";
import { DEFAULT_MIN_CARD_WIDTH } from "./use-grid-columns";
import { useInfiniteSentinel } from "./use-infinite-sentinel";

interface IInfiniteFooterProps {
	infinite: ISmartTableInfinite;
	/** Current view: grid — a row of skeletons by result columns, list — cards, table — rows inside the table */
	view: TViewModeType;
	/** Card skeleton of the current view */
	skeleton?: FC;
	/** Next page skeleton count — how many items are requested per page */
	count: number;
}

/** Next page skeletons — same view as the results */
const NextPageSkeleton: FC<IInfiniteFooterProps> = ({
	infinite,
	view,
	skeleton: Skeleton,
	count
}) => {
	// The virtual table renders skeleton rows in its own body
	if (view === "table" && infinite.virtualize !== false) return null;

	if (view === "cards") {
		return (
			<SkeletonGrid
				skeleton={Skeleton}
				count={count}
				minItemWidth={infinite.minCardWidth ?? DEFAULT_MIN_CARD_WIDTH}
				maxColumns={infinite.maxColumns}
			/>
		);
	}

	return (
		<div className="flex flex-col gap-3">
			{Array.from({ length: count }).map((_, index) =>
				view === "list" && Skeleton ? (
					<Skeleton key={index} />
				) : (
					<SkeletonBlock key={index} className="h-12 w-full" />
				)
			)}
		</div>
	);
};

/**
 * Feed end: load sentinel and next page skeletons. A next-page error
 * keeps loaded items — a retry shows at the bottom and auto-loading pauses
 */
export const InfiniteFooter: FC<IInfiniteFooterProps> = ({
	infinite,
	view,
	skeleton,
	count
}) => {
	const sentinelRef = useInfiniteSentinel({
		...infinite,
		hasNextPage: infinite.hasNextPage && !infinite.isNextPageError
	});

	if (infinite.isNextPageError) {
		return <ErrorState className="min-h-0 p-4" onRetry={infinite.onLoadMore} />;
	}

	return (
		<>
			{infinite.isFetchingNextPage ? (
				<div aria-busy="true">
					<NextPageSkeleton
						infinite={infinite}
						view={view}
						skeleton={skeleton}
						count={count}
					/>
				</div>
			) : null}
			<div ref={sentinelRef} aria-hidden className="h-px" />
		</>
	);
};
