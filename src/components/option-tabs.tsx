import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import { cva, type VariantProps } from "class-variance-authority";
import { createContext, useContext, useEffect, useRef } from "react";

import { cn } from "../lib/cn";

export const optionTabVariants = cva(
	"relative inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap text-sm font-medium outline-none transition-colors focus-visible:ring-[3px] focus-visible:ring-ring/50 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
	{
		variants: {
			variant: {
				/** Segmented control with a sliding filled indicator */
				default:
					"z-1 rounded-lg px-3 py-1.5 text-muted-foreground data-active:text-primary-foreground pointer-coarse:py-2.5",
				/** "Tongue" tabs: underline with a tinted active tab */
				tongue:
					"rounded-t-lg border-b-2 border-transparent py-2 pr-3 pl-4 text-muted-foreground hover:border-primary hover:bg-accent hover:text-accent-foreground data-active:border-primary data-active:bg-accent/50 data-active:text-primary pointer-coarse:py-3",
				/** Joined outlined buttons */
				outline:
					"rounded-none border bg-background px-3 py-1.5 shadow-xs first:rounded-l-lg last:rounded-r-lg hover:bg-accent hover:text-accent-foreground data-active:border-primary data-active:bg-accent/50 data-active:text-primary dark:border-input dark:bg-input/30 dark:data-active:border-primary dark:data-active:bg-accent/50 pointer-coarse:py-2.5",
				/** Separate outlined cards */
				bigOutline:
					"rounded-lg border bg-background px-4 py-2.5 shadow-xs hover:bg-accent hover:text-accent-foreground data-active:border-primary data-active:bg-accent/50 data-active:text-primary dark:border-input dark:bg-input/30 dark:data-active:border-primary dark:data-active:bg-accent/50"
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
			className={cn("flex min-w-0 flex-col gap-2", className)}
			{...props}
		/>
	);
}

export type OptionTabsListProps = TabsPrimitive.List.Props & {
	/** Look of all triggers in the list */
	variant?: OptionTabVariant;
	/** Full width. `default` tabs are always of equal width (the widest label); other variants share the width equally */
	stretch?: boolean;
	/**
	 * Tabs don't fit (phone): the list scrolls instead of squeezing the triggers, and the active
	 * tab scrolls into view. Overrides `stretch`
	 */
	scrollable?: boolean;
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
/** Smoothly scrolls the active tab to the start of the list — horizontally only, not the page */
function useScrollActiveTab(enabled: boolean) {
	const ref = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const list = ref.current;
		if (!enabled || !list) return;
		let frame = 0;
		const scroll = () => {
			cancelAnimationFrame(frame);
			// Next frame: after the browser's own jump to the focused tab
			frame = requestAnimationFrame(() => {
				const active = list.querySelector<HTMLElement>('[role="tab"][data-active]');
				if (!active) return;
				const padding = parseFloat(getComputedStyle(list).paddingLeft) || 0;
				const offset =
					active.getBoundingClientRect().left -
					list.getBoundingClientRect().left -
					padding;
				list.scrollTo?.({ left: list.scrollLeft + offset, behavior: "smooth" });
			});
		};
		scroll();
		const observer = new MutationObserver(scroll);
		observer.observe(list, { subtree: true, attributeFilter: ["data-active"] });
		return () => {
			observer.disconnect();
			cancelAnimationFrame(frame);
		};
	}, [enabled]);

	return ref;
}

export function OptionTabsList({
	variant = "default",
	stretch,
	scrollable = false,
	className,
	children,
	...props
}: OptionTabsListProps) {
	const fullWidth = !scrollable && Boolean(stretch);
	const ref = useScrollActiveTab(scrollable);
	return (
		<VariantContext.Provider value={variant}>
			<TabsPrimitive.List
				ref={ref}
				data-slot="option-tabs-list"
				data-variant={variant}
				className={cn(
					"scrollbar-none flex max-w-full items-stretch overflow-x-auto",
					scrollable
						? "w-full justify-start *:data-[slot=option-tabs-trigger]:shrink-0"
						: variant === "default"
							? // Segmented control: tabs of equal width (the widest label), the list fits its content
								cn("grid auto-cols-fr grid-flow-col", fullWidth ? "w-full" : "w-fit")
							: fullWidth
								? "w-full *:data-[slot=option-tabs-trigger]:flex-1"
								: "w-fit",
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
