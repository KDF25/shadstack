import { useCallback, useSyncExternalStore } from "react";

/**
 * Subscribes to a media query. Returns `defaultValue` on the server and during hydration,
 * so prefer CSS classes (`sm:`, `@md:`) for layout switches
 * and use the hook for logic that CSS cannot express.
 */
export function useMediaQuery(query: string, defaultValue = false): boolean {
	const subscribe = useCallback(
		(onChange: () => void) => {
			const media = window.matchMedia(query);
			media.addEventListener("change", onChange);
			return () => media.removeEventListener("change", onChange);
		},
		[query]
	);

	return useSyncExternalStore(
		subscribe,
		() => window.matchMedia(query).matches,
		() => defaultValue
	);
}

/** `true` when the window is narrower than the `md` breakpoint (768px). */
export function useIsMobile(): boolean {
	return useMediaQuery("(max-width: 767.98px)");
}
