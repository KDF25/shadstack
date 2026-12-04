import { useEffect, useRef } from "react";
import { toast } from "sonner";

import type { TAutosaveStatus } from "../lib/autosave-status";
import { useUIMessages } from "../provider/ui-provider";

const AUTOSAVE_TOAST_ID = "shadstack-autosave";
const SAVED_DURATION_MS = 1500;

/**
 * One autosave toast updated in place (fixed id): never stacks, never shifts the layout.
 * Typing shows nothing; a request shows "Saving…", then "Saved" briefly, or the problem.
 * Feed it `status` from `useAutosave` (shadstack/form) or `useImageAutosave` (shadstack/upload).
 */
export function useAutosaveToast(status: TAutosaveStatus, errorMessage?: string) {
	const messages = useUIMessages();
	const previous = useRef<TAutosaveStatus>(status);

	useEffect(() => {
		const from = previous.current;
		previous.current = status;
		if (from === status) return;
		const options = { id: AUTOSAVE_TOAST_ID };
		switch (status) {
			case "saving":
				toast.loading(messages.autosaveSaving, options);
				break;
			case "saved":
				toast.success(messages.autosaveSaved, {
					...options,
					duration: SAVED_DURATION_MS
				});
				break;
			case "invalid":
				toast.warning(messages.autosaveInvalid, options);
				break;
			case "error":
				toast.error(errorMessage ?? messages.autosaveError, options);
				break;
			default:
				// A loading toast must not outlive the save it reported
				if (from === "saving") toast.dismiss(AUTOSAVE_TOAST_ID);
		}
	}, [status, errorMessage, messages]);

	// Leaving the page: no stale "Saving…" over the next one
	useEffect(() => () => void toast.dismiss(AUTOSAVE_TOAST_ID), []);
}
