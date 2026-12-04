import { useEffect, useRef } from "react";

import type { ISmartTableInfinite } from "../../model";

/**
 * Sentinel at the feed end: once visible (with a margin), load the next
 * page. After loading the effect re-runs: if the sentinel is still visible,
 * loading continues
 */
export const useInfiniteSentinel = ({
	hasNextPage,
	isFetchingNextPage,
	onLoadMore
}: ISmartTableInfinite) => {
	const ref = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const node = ref.current;
		if (!node || !hasNextPage || isFetchingNextPage) return;

		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry?.isIntersecting) onLoadMore();
			},
			{ rootMargin: "600px 0px" }
		);
		observer.observe(node);
		return () => observer.disconnect();
	}, [hasNextPage, isFetchingNextPage, onLoadMore]);

	return ref;
};
