import { type ReactNode, useEffect, useMemo, useRef, useState } from "react";

import { formatMessage } from "../lib/format-message";
import { useUIMessages } from "../provider/ui-provider";
import {
	Combobox,
	ComboboxContent,
	ComboboxEmpty,
	ComboboxInput,
	ComboboxItem,
	ComboboxList,
	ComboboxStatus
} from "./combobox";
import { Skeleton } from "./skeleton";
import { Spinner } from "./spinner";

export type SearchSelectProps<T> = {
	/** Current search results */
	items: T[];
	value: T | null;
	onValueChange: (value: T | null) => void;
	getItemKey: (item: T) => string;
	getItemLabel: (item: T) => string;
	/** Called with the typed query (and with `""` when the popup opens) — fetch results here */
	onQueryChange?: (query: string) => void;
	/** Results appear only after this many characters. Default `0` */
	minQueryLength?: number;
	isLoading?: boolean;
	/** Next page is loading */
	isLoadingMore?: boolean;
	/** There are more pages — loading starts when the end of the list comes into view */
	hasMore?: boolean;
	onLoadMore?: () => void;
	/** Start loading the next page this many rows before the end. Default `3` */
	loadMoreThreshold?: number;
	renderItem?: (item: T) => ReactNode;
	/** Skeleton row while loading; default — a text-height bar */
	renderSkeleton?: () => ReactNode;
	placeholder?: string;
	emptyText?: string;
	disabled?: boolean;
	icon?: ReactNode;
	showClear?: boolean;
	id?: string;
	name?: string;
	className?: string;
	"aria-invalid"?: boolean;
	"aria-describedby"?: string;
};

const ROW_HEIGHT = 36;

function DefaultSkeleton() {
	return (
		<div className="px-2 py-1.5">
			<Skeleton className="h-5 w-full" />
		</div>
	);
}

/**
 * Select with server-side search and infinite loading of results. Generic over the item type:
 * the base of `AsyncSelect` and `LocationSelect`. The selected item stays displayed even when it is
 * not among the current results.
 */
export function SearchSelect<T>({
	items,
	value,
	onValueChange,
	getItemKey,
	getItemLabel,
	onQueryChange,
	minQueryLength = 0,
	isLoading = false,
	isLoadingMore = false,
	hasMore = false,
	onLoadMore,
	loadMoreThreshold = 3,
	renderItem,
	renderSkeleton,
	placeholder,
	emptyText,
	disabled,
	icon,
	showClear = true,
	id,
	name,
	className,
	...aria
}: SearchSelectProps<T>) {
	const messages = useUIMessages();
	const [query, setQuery] = useState("");
	const [sentinel, setSentinel] = useState<HTMLDivElement | null>(null);
	const loadLock = useRef(false);
	const latest = useRef({ onLoadMore, isLoading, isLoadingMore });
	latest.current = { onLoadMore, isLoading, isLoadingMore };

	// The selected item is kept in the list so its label is shown and it stays highlighted
	const allItems = useMemo(() => {
		if (!value || items.some((item) => getItemKey(item) === getItemKey(value)))
			return items;
		return [value, ...items];
	}, [items, value, getItemKey]);

	const queryTooShort = query.trim().length < minQueryLength;
	const visibleItems =
		queryTooShort && minQueryLength > 0 ? (value ? [value] : []) : allItems;

	// A new page (or a cached one without a loading flag) unlocks loading the next page
	useEffect(() => {
		if (!isLoadingMore) loadLock.current = false;
	}, [isLoadingMore, items.length]);

	useEffect(() => {
		if (!sentinel || !hasMore || !onLoadMore) return;
		const root = sentinel.closest("[data-slot='combobox-list']");
		const observer = new IntersectionObserver(
			(entries) => {
				const {
					onLoadMore: load,
					isLoading: loading,
					isLoadingMore: loadingMore
				} = latest.current;
				if (!entries[0]?.isIntersecting || loadLock.current || loading || loadingMore)
					return;
				loadLock.current = true;
				load?.();
			},
			{ root, rootMargin: `0px 0px ${loadMoreThreshold * ROW_HEIGHT}px 0px` }
		);
		observer.observe(sentinel);
		return () => observer.disconnect();
	}, [sentinel, hasMore, onLoadMore, loadMoreThreshold, items.length]);

	const skeleton = renderSkeleton ?? DefaultSkeleton;
	const showInitialLoading = isLoading && items.length === 0;
	const showEmpty = !isLoading && !queryTooShort && visibleItems.length === 0;

	return (
		<Combobox
			items={visibleItems}
			value={value}
			filter={null}
			disabled={disabled}
			name={name}
			itemToStringLabel={(item: T) => getItemLabel(item)}
			itemToStringValue={(item: T) => getItemKey(item)}
			isItemEqualToValue={(item: T, current: T) =>
				getItemKey(item) === getItemKey(current)
			}
			onOpenChange={(open) => {
				if (open) {
					setQuery("");
					onQueryChange?.("");
				}
			}}
			onValueChange={(next: T | null) => {
				onValueChange(next);
				setQuery("");
			}}
			onInputValueChange={(next, details) => {
				if (details.reason === "item-press") return;
				setQuery(next);
				onQueryChange?.(next);
				if (next === "" && value) onValueChange(null);
			}}
		>
			<ComboboxInput
				id={id}
				placeholder={placeholder ?? messages.search}
				icon={icon}
				showClear={showClear && Boolean(value)}
				groupClassName={className}
				autoComplete="off"
				{...aria}
			/>
			<ComboboxContent>
				<ComboboxStatus>
					{showInitialLoading ? <Spinner className="text-muted-foreground" /> : null}
					{!isLoading && queryTooShort && minQueryLength > 0 && !value
						? formatMessage(messages.typeAtLeast, { count: minQueryLength })
						: null}
				</ComboboxStatus>
				<ComboboxEmpty>
					{showEmpty ? (emptyText ?? messages.noResults) : null}
				</ComboboxEmpty>
				<ComboboxList>
					{visibleItems.map((item) => (
						<ComboboxItem key={getItemKey(item)} value={item}>
							{renderItem?.(item) ?? getItemLabel(item)}
						</ComboboxItem>
					))}
					{hasMore ? <div ref={setSentinel} aria-hidden className="h-px" /> : null}
					{isLoadingMore ? (
						<div className="flex flex-col gap-0.5">
							{Array.from({ length: 3 }, (_, index) => (
								<div key={index}>{skeleton()}</div>
							))}
						</div>
					) : null}
				</ComboboxList>
			</ComboboxContent>
		</Combobox>
	);
}
