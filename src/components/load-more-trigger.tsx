import { useEffect, useRef } from "react";

import { cn } from "../lib/cn";
import { useUIMessages } from "../provider/ui-provider";
import { Button } from "./button";
import { Spinner } from "./spinner";

export type LoadMoreTriggerProps = {
	onLoadMore: () => void;
	isLoading: boolean;
	/** No more pages — the trigger disappears */
	hasMore?: boolean;
	/** Overrides `messages.loadMore` */
	label?: string;
	/** Distance before the edge at which loading starts. Default `200px` */
	rootMargin?: string;
	className?: string;
};

/**
 * Infinite scroll: loads the next page when the end of the list comes into view.
 * The button stays usable without IntersectionObserver and from the keyboard.
 */
export function LoadMoreTrigger({
	onLoadMore,
	isLoading,
	hasMore = true,
	label,
	rootMargin = "200px",
	className
}: LoadMoreTriggerProps) {
	const messages = useUIMessages();
	const ref = useRef<HTMLButtonElement>(null);
	const latest = useRef({ onLoadMore, isLoading });
	latest.current = { onLoadMore, isLoading };

	useEffect(() => {
		const element = ref.current;
		if (!element || !hasMore || typeof IntersectionObserver === "undefined") return;
		const observer = new IntersectionObserver(
			(entries) => {
				if (entries.some((entry) => entry.isIntersecting) && !latest.current.isLoading) {
					latest.current.onLoadMore();
				}
			},
			{ rootMargin }
		);
		observer.observe(element);
		return () => observer.disconnect();
	}, [hasMore, rootMargin]);

	if (!hasMore) return null;

	return (
		<div className={cn("flex justify-center py-2", className)}>
			{isLoading ? <Spinner className="size-5 text-primary" /> : null}
			<Button
				ref={ref}
				type="button"
				variant="ghost"
				size="sm"
				className={cn(isLoading && "sr-only")}
				disabled={isLoading}
				onClick={onLoadMore}
			>
				{label ?? messages.loadMore}
			</Button>
		</div>
	);
}
