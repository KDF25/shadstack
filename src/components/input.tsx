import type { ComponentProps } from "react";

import { cn } from "../lib/cn";

/**
 * Single-line input. 16px font on mobile (iOS does not zoom on focus),
 * taller on touch screens.
 */
export function Input({ className, type, ...props }: ComponentProps<"input">) {
	return (
		<input
			type={type}
			data-slot="input"
			className={cn(
				"flex h-9 w-full min-w-0 rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-xs outline-none transition-[color,box-shadow] pointer-coarse:h-11 md:text-sm",
				"placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30",
				"file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground",
				"disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
				"focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50",
				"aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40",
				className
			)}
			{...props}
		/>
	);
}
