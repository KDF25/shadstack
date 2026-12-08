/**
 * Shared classes for modals (Dialog, AlertDialog).
 * Narrow screen — full-width bottom sheet; from `sm` — centered window.
 * Adaptivity is pure CSS, no JS: no markup mismatch with SSR.
 */
export const overlayClassName =
	"fixed inset-0 z-50 bg-overlay data-open:animate-in data-closed:animate-out data-closed:fade-out-0 data-open:fade-in-0";

export const modalContentClassName = [
	"fixed z-50 grid w-full gap-4 bg-background shadow-lg outline-none duration-200",
	"data-open:animate-in data-closed:animate-out data-closed:fade-out-0 data-open:fade-in-0",
	// padding without breakpoint prefix: `p-0` / `p-4` from className overrides it everywhere
	"p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]",
	// mobile: bottom sheet
	"inset-x-0 bottom-0 max-h-[90dvh] overflow-y-auto rounded-t-2xl border-t",
	"data-open:slide-in-from-bottom data-closed:slide-out-to-bottom",
	// desktop: centered window
	"sm:inset-x-auto sm:bottom-auto sm:left-1/2 sm:top-1/2 sm:max-h-[85dvh] sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-lg sm:border",
	"sm:data-open:slide-in-from-bottom-0 sm:data-closed:slide-out-to-bottom-0 sm:data-open:zoom-in-95 sm:data-closed:zoom-out-95"
].join(" ");

export const modalSizeClassName = {
	sm: "sm:max-w-sm",
	md: "sm:max-w-lg",
	lg: "sm:max-w-2xl",
	xl: "sm:max-w-4xl",
	full: "sm:max-w-[calc(100vw-2rem)]"
} as const;

export type ModalSize = keyof typeof modalSizeClassName;

/** Grab handle on top of the sheet: narrow screens only, purely visual. */
export const modalHandleClassName =
	"mx-auto -mt-1 mb-1 h-1.5 w-10 shrink-0 rounded-full bg-muted sm:hidden";
