import { useCallback, useSyncExternalStore } from "react";

import { storage } from "../../../lib/storage";

import { type TViewModeType } from "./types";

/** View modes of all tables in one object: `{ default: "cards", products: "list" }` */
const VIEW_MODE_STORAGE_KEY = "smart-table-view";

type TStoredViewModes = Partial<Record<string, TViewModeType>>;

const listeners = new Set<() => void>();

// storage event — view changed in another tab
const subscribe = (listener: () => void) => {
	listeners.add(listener);
	window.addEventListener("storage", listener);
	return () => {
		listeners.delete(listener);
		window.removeEventListener("storage", listener);
	};
};

const readViewModes = () => storage.get<TStoredViewModes>(VIEW_MODE_STORAGE_KEY, {});

const getServerSnapshot = () => null;

/**
 * Table view mode from localStorage by key. Until a view is stored, and on the server/during
 * hydration — `fallback`; a stored view the table doesn't offer is replaced with it too
 */
export const useStoredViewMode = (
	key: string,
	fallback: TViewModeType,
	available: TViewModeType[]
) => {
	// Snapshot is a string, not an object: a new object per call would loop the render
	const stored = useSyncExternalStore(
		subscribe,
		() => readViewModes()[key] ?? null,
		getServerSnapshot
	);

	const viewMode = stored && available.includes(stored) ? stored : fallback;

	const setViewMode = useCallback(
		(next: TViewModeType) => {
			storage.set(VIEW_MODE_STORAGE_KEY, {
				...readViewModes(),
				[key]: next
			});
			listeners.forEach((listener) => listener());
		},
		[key]
	);

	return [viewMode, setViewMode] as const;
};
