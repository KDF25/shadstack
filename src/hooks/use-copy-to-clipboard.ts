import { useCallback, useEffect, useRef, useState } from "react";

type UseCopyToClipboardResult = {
	/** `true` for `resetAfterMs` after a successful copy */
	copied: boolean;
	copy: (value: string) => Promise<boolean>;
};

/** Copies text to the clipboard and keeps a `copied` flag for UI feedback. */
export function useCopyToClipboard(resetAfterMs = 2000): UseCopyToClipboardResult {
	const [copied, setCopied] = useState(false);
	const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

	useEffect(() => () => clearTimeout(timer.current), []);

	const copy = useCallback(
		async (value: string) => {
			try {
				await navigator.clipboard.writeText(value);
			} catch {
				return false;
			}
			setCopied(true);
			clearTimeout(timer.current);
			timer.current = setTimeout(() => setCopied(false), resetAfterMs);
			return true;
		},
		[resetAfterMs]
	);

	return { copied, copy };
}
