/** Autosave lifecycle shared by `useAutosave` (shadstack/form) and `useAutosaveToast` (shadstack/toast). */
export type TAutosaveStatus =
	"idle" | "pending" | "saving" | "saved" | "invalid" | "error";
