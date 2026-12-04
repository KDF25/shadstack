import { useIsMobile } from "../../../hooks/use-media-query";

import { type TViewModeType } from "./types";
import { useStoredViewMode } from "./use-stored-view-mode";

/**
 * View mode adjusted to the viewport. Tables read poorly on phones: if other views exist,
 * the table view is dropped on mobile and `fallback` (or the first available view) is shown.
 * The stored choice is kept, so the table comes back on desktop.
 * `mobileViewMode` — the only view on mobile (if present in `views`).
 * `forcedViewMode` — temporarily shown view (if available); the stored choice is untouched
 */
export const useResponsiveViewMode = (
	key: string,
	fallback: TViewModeType,
	views: TViewModeType[],
	mobileViewMode?: TViewModeType,
	forcedViewMode?: TViewModeType
) => {
	const isMobile = useIsMobile();
	const getMobileViews = () =>
		mobileViewMode && views.includes(mobileViewMode)
			? [mobileViewMode]
			: views.filter((view) => view !== "table");
	const viewModes = isMobile && views.length > 1 ? getMobileViews() : views;
	const [storedViewMode, setViewMode] = useStoredViewMode(
		key,
		viewModes.includes(fallback) ? fallback : (viewModes[0] ?? fallback),
		viewModes
	);
	const viewMode =
		forcedViewMode && viewModes.includes(forcedViewMode)
			? forcedViewMode
			: storedViewMode;

	return { viewMode, setViewMode, viewModes };
};
