import type { ReactNode } from "react";

import { cn } from "../lib/cn";
import { DotsRing } from "./loaders";
import { EmptyState, type ErrorStateProps, ErrorState, LoadingState } from "./states";

type StateProps = Parameters<typeof EmptyState>[0];

export type DataStateProps<T> = {
	data: T | undefined | null;
	isLoading: boolean;
	isError?: boolean;
	/** `inline` (default) — a small loader inside a card, as in `ActionButton`; `block` — full `LoadingState` for a page or a section */
	variant?: "block" | "inline";
	/** Data arrived but is empty. Default: an empty array */
	isEmpty?: (data: T) => boolean;
	loadingClassName?: string;
	error?: ErrorStateProps;
	empty?: StateProps;
	children: (data: T) => ReactNode;
};

const isEmptyArray = (data: unknown) => Array.isArray(data) && data.length === 0;

/**
 * One order everywhere: loading → error → empty → data. Loading goes first so the
 * error state doesn't flash while data is still undefined.
 *
 * @example
 * <DataState data={query.data} isLoading={query.isLoading} isError={query.isError}>
 *   {(items) => <List items={items} />}
 * </DataState>
 */
export function DataState<T>({
	data,
	isLoading,
	isError,
	variant = "inline",
	isEmpty = isEmptyArray,
	loadingClassName,
	error,
	empty,
	children
}: DataStateProps<T>) {
	if (isLoading) {
		return variant === "block" ? (
			<LoadingState className={loadingClassName} />
		) : (
			<div className={cn("flex justify-center py-6", loadingClassName)}>
				<DotsRing className="size-5 text-primary" />
			</div>
		);
	}
	if (isError) return <ErrorState {...error} />;
	if (data == null || isEmpty(data)) return <EmptyState {...empty} />;
	return <>{children(data)}</>;
}
