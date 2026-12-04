import { type FC, useRef } from "react";

import { getGridTemplate, useGridColumns } from "./use-grid-columns";

interface ISkeletonGridProps {
	skeleton?: FC;
	/** Skeleton count; ignored when `rows` is set */
	count?: number;
	/** This many full rows at the current column count */
	rows?: number;
	minItemWidth: number;
	maxColumns?: number;
	gap?: number;
}

/** Default card skeleton */
export const FallbackCardSkeleton: FC = () => (
	<div className="h-64 rounded-xl bg-muted animate-pulse" />
);

/** Feed grid skeletons: columns computed the same way as `VirtualGrid` */
export const SkeletonGrid: FC<ISkeletonGridProps> = ({
	skeleton: Skeleton = FallbackCardSkeleton,
	count = 0,
	rows,
	minItemWidth,
	maxColumns,
	gap = 20
}) => {
	const ref = useRef<HTMLDivElement>(null);
	const columns = useGridColumns(ref, { minItemWidth, maxColumns, gap });
	const length = rows ? rows * columns : count;

	return (
		<div
			ref={ref}
			className="grid"
			style={{ gap, gridTemplateColumns: getGridTemplate(columns) }}
		>
			{Array.from({ length }).map((_, index) => (
				<Skeleton key={index} />
			))}
		</div>
	);
};
