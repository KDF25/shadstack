import type { FC, ReactNode } from "react";

import type { ISmartTableInfinite } from "../model";

import { EmptyState } from "./empty-state";
import {
	DEFAULT_MIN_CARD_WIDTH,
	FallbackCardSkeleton,
	SkeletonGrid,
	VirtualGrid,
	VirtualList
} from "./infinite";

interface ISmartTableCardsProps<TData extends object> {
	data: TData[];
	item: FC<{ data: TData }>;
	skeleton?: FC;
	/** grid — card grid, list — long cards in a column */
	layout: "grid" | "list";
	/** Layout without the feed (pagination); in the feed `VirtualGrid` builds the grid */
	className: string;
	isLoading: boolean;
	showSkeleton: boolean;
	skeletonCount: number;
	emptyState?: ReactNode;
	infinite?: ISmartTableInfinite;
}

const getItemKey = (item: object, index: number) =>
	("id" in item && typeof item.id === "string" && item.id) || index;

/** SmartTable cards: skeletons, results (virtualized in the feed) or the empty state */
export const SmartTableCards = <TData extends object>({
	data,
	item: Item,
	skeleton: Skeleton = FallbackCardSkeleton,
	layout,
	className,
	isLoading,
	showSkeleton,
	skeletonCount,
	emptyState,
	infinite
}: ISmartTableCardsProps<TData>) => {
	const isVirtual = Boolean(infinite) && infinite?.virtualize !== false;
	const minItemWidth = infinite?.minCardWidth ?? DEFAULT_MIN_CARD_WIDTH;
	const renderItem = (item: TData) => <Item data={item} />;

	if (isLoading && showSkeleton) {
		// In the feed the skeleton grid uses the same columns as the cards
		return isVirtual && layout === "grid" ? (
			<SkeletonGrid
				skeleton={Skeleton}
				count={skeletonCount}
				minItemWidth={minItemWidth}
				maxColumns={infinite?.maxColumns}
			/>
		) : (
			<div className={className}>
				{Array.from({ length: skeletonCount }).map((_, index) => (
					<Skeleton key={index} />
				))}
			</div>
		);
	}

	if (!data.length) {
		// No grid wrapper: otherwise the empty state takes a single grid cell
		return <>{emptyState ?? <EmptyState />}</>;
	}

	if (isVirtual) {
		return layout === "grid" ? (
			<VirtualGrid
				items={data}
				getKey={getItemKey}
				renderItem={renderItem}
				minItemWidth={minItemWidth}
				maxColumns={infinite?.maxColumns}
				estimateRowSize={480}
			/>
		) : (
			<VirtualList
				items={data}
				getKey={getItemKey}
				renderItem={renderItem}
				estimateSize={infinite?.listItemSize ?? 240}
				gap={12}
			/>
		);
	}

	return (
		<div className={className}>
			{data.map((item, index) => (
				<Item key={getItemKey(item, index)} data={item} />
			))}
		</div>
	);
};
