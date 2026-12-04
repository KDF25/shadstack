import { useCallback, useEffect, useState } from "react";

const readParam = (key: string) =>
	typeof window === "undefined"
		? null
		: new URLSearchParams(window.location.search).get(key);

/**
 * State stored in a URL search param (`?tab=reviews`) via the History API, without a router.
 * Works with Next.js App Router and plain SPAs. With React Router prefer its `useSearchParams`
 * and pass the value to controlled components instead.
 *
 * @param allowed - values outside this list fall back to `defaultValue`
 */
export function useSearchParamState<T extends string>(
	key: string,
	defaultValue: T,
	allowed?: readonly T[]
): [T, (next: T) => void] {
	const resolve = useCallback(
		(raw: string | null): T =>
			raw && (!allowed || allowed.includes(raw as T)) ? (raw as T) : defaultValue,
		[allowed, defaultValue]
	);
	const [value, setValue] = useState<T>(defaultValue);

	useEffect(() => {
		setValue(resolve(readParam(key)));
		const onPopState = () => setValue(resolve(readParam(key)));
		window.addEventListener("popstate", onPopState);
		return () => window.removeEventListener("popstate", onPopState);
	}, [key, resolve]);

	const update = useCallback(
		(next: T) => {
			const resolved = resolve(next);
			setValue(resolved);
			const url = new URL(window.location.href);
			url.searchParams.set(key, resolved);
			window.history.replaceState(window.history.state, "", url);
		},
		[key, resolve]
	);

	return [value, update];
}
