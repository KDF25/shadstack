import { Toggle as TogglePrimitive } from "@base-ui/react/toggle";
import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group";
import { cva, type VariantProps } from "class-variance-authority";
import { createContext, useContext } from "react";

import { cn } from "../lib/cn";

export const toggleVariants = cva(
	"inline-flex shrink-0 cursor-pointer items-center justify-center gap-1 whitespace-nowrap rounded-md text-sm font-medium outline-none transition-[color,box-shadow] hover:bg-muted hover:text-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive data-pressed:bg-muted data-pressed:text-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
	{
		variants: {
			variant: {
				default: "bg-transparent",
				outline: "border border-input bg-transparent shadow-xs"
			},
			size: {
				// pointer-coarse: 44px touch targets
				default: "h-9 min-w-9 px-2.5 pointer-coarse:h-11 pointer-coarse:min-w-11",
				sm: "h-8 min-w-8 px-2 pointer-coarse:h-10 pointer-coarse:min-w-10",
				lg: "h-10 min-w-10 px-2.5 pointer-coarse:h-11 pointer-coarse:min-w-11"
			}
		},
		defaultVariants: { variant: "default", size: "default" }
	}
);

export type ToggleVariantProps = VariantProps<typeof toggleVariants>;
export type ToggleProps = TogglePrimitive.Props & ToggleVariantProps;

/** Two-state button (bold/italic, favorite). `pressed` / `onPressedChange`. */
export function Toggle({ className, variant, size, ...props }: ToggleProps) {
	return (
		<TogglePrimitive
			data-slot="toggle"
			className={cn(toggleVariants({ variant, size }), className)}
			{...props}
		/>
	);
}

const ToggleGroupContext = createContext<ToggleVariantProps>({});

export type ToggleGroupProps = ToggleGroupPrimitive.Props & ToggleVariantProps;

/**
 * Group of toggles with a shared `value: string[]`; `multiple` allows several pressed.
 * Wraps on narrow screens.
 */
export function ToggleGroup({
	className,
	variant,
	size,
	children,
	...props
}: ToggleGroupProps) {
	return (
		<ToggleGroupPrimitive
			data-slot="toggle-group"
			className={cn(
				"flex w-fit flex-wrap items-center gap-1 data-[orientation=vertical]:flex-col",
				className
			)}
			{...props}
		>
			<ToggleGroupContext.Provider value={{ variant, size }}>
				{children}
			</ToggleGroupContext.Provider>
		</ToggleGroupPrimitive>
	);
}

export function ToggleGroupItem({ className, variant, size, ...props }: ToggleProps) {
	const context = useContext(ToggleGroupContext);
	return (
		<TogglePrimitive
			data-slot="toggle-group-item"
			className={cn(
				toggleVariants({
					variant: context.variant ?? variant,
					size: context.size ?? size
				}),
				className
			)}
			{...props}
		/>
	);
}
