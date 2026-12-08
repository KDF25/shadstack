import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox";
import { CheckIcon, MinusIcon } from "lucide-react";

import { cn } from "../lib/cn";

/**
 * Checkbox. On touch screens the hit area grows to 44px without changing the look.
 * `id` goes to the hidden input, so `<Label htmlFor>` toggles it.
 */
export function Checkbox({ className, ...props }: CheckboxPrimitive.Root.Props) {
	return (
		<CheckboxPrimitive.Root
			data-slot="checkbox"
			className={cn(
				"peer relative flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-[4px] border border-input shadow-xs outline-none transition-shadow dark:bg-input/30",
				"pointer-coarse:after:absolute pointer-coarse:after:-inset-3.5 pointer-coarse:after:content-['']",
				"data-checked:border-primary data-checked:bg-primary data-checked:text-primary-foreground data-indeterminate:border-primary data-indeterminate:bg-primary data-indeterminate:text-primary-foreground",
				// `dark:` comes later in the CSS than `data-*`: repeat the checked fill for the dark theme
				"dark:data-checked:bg-primary dark:data-indeterminate:bg-primary",
				"focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50",
				"aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40",
				"data-disabled:cursor-not-allowed data-disabled:opacity-50",
				className
			)}
			{...props}
		>
			<CheckboxPrimitive.Indicator
				data-slot="checkbox-indicator"
				className="flex items-center justify-center text-current [&>svg]:size-3.5"
				render={(indicatorProps, state) => (
					<span {...indicatorProps}>
						{state.indeterminate ? <MinusIcon /> : <CheckIcon />}
					</span>
				)}
			/>
		</CheckboxPrimitive.Root>
	);
}
