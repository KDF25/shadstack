import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import { cva, type VariantProps } from "class-variance-authority";
import { createContext, useContext } from "react";

import { cn } from "../lib/cn";

export const optionTabVariants = cva(
	"relative inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap text-sm font-medium outline-none transition-colors focus-visible:ring-[3px] focus-visible:ring-ring/50 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
	{
		variants: {
			variant: {
				/** Segmented control with a sliding filled indicator */
				default:
					"z-1 rounded-md px-3 py-1.5 text-muted-foreground data-active:text-primary-foreground pointer-coarse:py-2.5",
				/** "Tongue" tabs: underline with a tinted active tab */
				tongue:
					"rounded-t-lg border-b-2 border-transparent px-4 py-2 text-muted-foreground hover:border-primary hover:bg-accent hover:text-accent-foreground data-active:border-primary data-active:bg-accent/50 data-active:text-primary pointer-coarse:py-3",
				/** Joined outlined buttons */
				outline:
					"rounded-none border bg-background px-3 py-1.5 shadow-xs first:rounded-l-lg last:rounded-r-lg hover:bg-accent hover:text-accent-foreground data-active:border-primary data-active:bg-accent/50 data-active:text-primary dark:border-input dark:bg-input/30 pointer-coarse:py-2.5",
				/** Separate outlined cards */
				bigOutline:
					"rounded-lg border bg-background px-4 py-2.5 shadow-xs hover:bg-accent hover:text-accent-foreground data-active:border-primary data-active:bg-accent/50 data-active:text-primary dark:border-input dark:bg-input/30"
			}
		},
		defaultVariants: { variant: "default" }
	}
);

export type OptionTabVariant = NonNullable<
	VariantProps<typeof optionTabVariants>["variant"]
>;

const VariantContext = createContext<OptionTabVariant>("default");

/** Styled tabs with four looks (segmented, tongue, outline, cards). Same API as `Tabs`. */
export function OptionTabs({ className, ...props }: TabsPrimitive.Root.Props) {
	return (
		<TabsPrimitive.Root
			data-slot="option-tabs"
			className={cn("flex min-w-0 flex-col gap-3", className)}
			{...props}
		/>
	);
}

export type OptionTabsListProps = TabsPrimitive.List.Props & {
	/** Look of all triggers in the list */
	variant?: OptionTabVariant;
	/** Triggers share the width equally (default for `default`); otherwise — by content with horizontal scroll */
	stretch?: boolean;
};

const listVariantClassName: Record<OptionTabVariant, string> = {
	default: "relative isolate rounded-lg bg-muted p-0.5",
	tongue: "border-b",
	outline: "",
	bigOutline: "gap-2"
};

/**
 * Tab list. Doesn't fit — scrolls horizontally. In `default` variant a filled indicator
 * slides under the active tab (follows its real size and position).
 */
export function OptionTabsList({
	variant = "default",
	stretch,
	className,
	children,
	...props
}: OptionTabsListProps) {
	const equal = stretch ?? variant === "default";
	return (
		<VariantContext.Provider value={variant}>
			<TabsPrimitive.List
				data-slot="option-tabs-list"
				data-variant={variant}
				className={cn(
					"scrollbar-none flex max-w-full items-stretch overflow-x-auto",
					equal ? "w-full *:data-[slot=option-tabs-trigger]:flex-1" : "w-fit",
					listVariantClassName[variant],
					className
				)}
				{...props}
			>
				{variant === "default" ? (
					<TabsPrimitive.Indicator
						data-slot="option-tabs-indicator"
						className="pointer-events-none absolute top-0.5 left-0 z-0 h-[calc(100%-0.25rem)] w-(--active-tab-width) translate-x-(--active-tab-left) rounded-md bg-primary shadow-xs transition-[translate,width] duration-250 ease-out"
					/>
				) : null}
				{children}
			</TabsPrimitive.List>
		</VariantContext.Provider>
	);
}

export type OptionTabsTriggerProps = Omit<TabsPrimitive.Tab.Props, "className"> & {
	/** Defaults to the variant of the list */
	variant?: OptionTabVariant;
	className?: string;
};

export function OptionTabsTrigger({
	variant,
	className,
	...props
}: OptionTabsTriggerProps) {
	const listVariant = useContext(VariantContext);
	return (
		<TabsPrimitive.Tab
			data-slot="option-tabs-trigger"
			className={cn(optionTabVariants({ variant: variant ?? listVariant }), className)}
			{...props}
		/>
	);
}

export function OptionTabsContent({ className, ...props }: TabsPrimitive.Panel.Props) {
	return (
		<TabsPrimitive.Panel
			data-slot="option-tabs-content"
			className={cn("min-w-0 outline-none", className)}
			{...props}
		/>
	);
}
