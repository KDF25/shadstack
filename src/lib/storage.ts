/** Safe `localStorage` JSON helpers: no throws in private mode, SSR or with corrupted values. */
export const storage = {
	get<T>(key: string, fallback: T): T {
		try {
			const raw = typeof window === "undefined" ? null : window.localStorage.getItem(key);
			return raw === null ? fallback : (JSON.parse(raw) as T);
		} catch {
			return fallback;
		}
	},
	set(key: string, value: unknown): void {
		try {
			window.localStorage.setItem(key, JSON.stringify(value));
		} catch {
			// storage is unavailable or full — nothing to persist
		}
	}
};
