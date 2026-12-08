import { Combobox as ComboboxPrimitive } from "@base-ui/react/combobox";
import { CheckIcon, ChevronDownIcon, XIcon } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

import { cn } from "../lib/cn";
import { popupAnimationClassName } from "../lib/popup";
import { useUIMessages } from "../provider/ui-provider";
import { type BadgeVariantProps, badgeVariants } from "../variants/badge";

/**
 * Combobox building blocks (Base UI): an input with a filtered list. Ready-made selects —
 * `Autocomplete`, `AsyncSelect`, `LocationSelect`, `MultiSelect` — are built from these parts.
 */
export const Combobox = ComboboxPrimitive.Root;

export const comboboxFieldClassName =
	"relative flex min-h-9 w-full items-center rounded-md border border-input bg-transparent shadow-xs transition-[color,box-shadow] pointer-coarse:min-h-11 dark:bg-input/30 focus-within:border-ring focus-within:ring-[3px] focus-within:ring-ring/50 has-aria-invalid:border-destructive has-aria-invalid:ring-destructive/20 has-disabled:opacity-50";

export type ComboboxInputProps = ComboboxPrimitive.Input.Props & {
	/** Icon at the start of the input */
	icon?: ReactNode;
	/** Chevron button that opens the list. Default `true` */
	showTrigger?: boolean;
	/** Button that clears the value. Default `false` */
	showClear?: boolean;
	groupClassName?: string;
};

/** Input with optional icon, clear and open buttons. The popup is anchored to this group. */
export function ComboboxInput({
	icon,
	showTrigger = true,
	showClear = false,
	className,
	groupClassName,
	...props
}: ComboboxInputProps) {
	const messages = useUIMessages();
	return (
		<ComboboxPrimitive.InputGroup
			data-slot="combobox-input-group"
			className={cn(comboboxFieldClassName, groupClassName)}
		>
			{icon ? (
				<span className="pointer-events-none flex shrink-0 items-center pl-3 text-muted-foreground [&_svg]:size-4">
					{icon}
				</span>
			) : null}
			<ComboboxPrimitive.Input
				data-slot="combobox-input"
				className={cn(
					"h-full min-w-0 flex-1 bg-transparent px-3 py-1 text-base outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed md:text-sm",
					icon && "pl-2",
					className
				)}
				{...props}
			/>
			<span className="flex shrink-0 items-center pr-1">
				{showClear ? (
					<ComboboxPrimitive.Clear
						aria-label={messages.clear}
						className="flex size-7 cursor-pointer items-center justify-center rounded-sm text-muted-foreground outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 [&_svg]:size-4"
					>
						<XIcon />
					</ComboboxPrimitive.Clear>
				) : null}
				{showTrigger ? (
					<ComboboxPrimitive.Trigger className="flex size-7 cursor-pointer items-center justify-center rounded-sm text-muted-foreground outline-none hover:text-foreground [&_svg]:size-4">
						<ChevronDownIcon />
					</ComboboxPrimitive.Trigger>
				) : null}
			</span>
		</ComboboxPrimitive.InputGroup>
	);
}

export type ComboboxContentProps = ComboboxPrimitive.Popup.Props &
	Pick<
		ComboboxPrimitive.Positioner.Props,
		"side" | "align" | "sideOffset" | "alignOffset" | "anchor"
	>;

export function ComboboxContent({
	className,
	side = "bottom",
	sideOffset = 4,
	align = "start",
	alignOffset = 0,
	anchor,
	...props
}: ComboboxContentProps) {
	return (
		<ComboboxPrimitive.Portal>
			<ComboboxPrimitive.Positioner
				side={side}
				sideOffset={sideOffset}
				align={align}
				alignOffset={alignOffset}
				anchor={anchor}
				collisionPadding={8}
				className="isolate z-50 outline-none"
			>
				<ComboboxPrimitive.Popup
					data-slot="combobox-content"
					className={cn(
						"group/combobox-content flex max-h-(--available-height) w-(--anchor-width) max-w-[calc(100vw-1rem)] origin-(--transform-origin) flex-col overflow-hidden rounded-md border bg-popover text-popover-foreground shadow-md outline-none",
						popupAnimationClassName,
						className
					)}
					{...props}
				/>
			</ComboboxPrimitive.Positioner>
		</ComboboxPrimitive.Portal>
	);
}

export function ComboboxList({ className, ...props }: ComboboxPrimitive.List.Props) {
	return (
		<ComboboxPrimitive.List
			data-slot="combobox-list"
			className={cn(
				"scrollbar-thin max-h-[min(18rem,var(--available-height))] scroll-py-1 overflow-y-auto overscroll-contain p-1 data-empty:p-0",
				className
			)}
			{...props}
		/>
	);
}

export function ComboboxItem({
	className,
	children,
	...props
}: ComboboxPrimitive.Item.Props) {
	return (
		<ComboboxPrimitive.Item
			data-slot="combobox-item"
			className={cn(
				"relative flex w-full cursor-pointer select-none items-center gap-2 rounded-sm py-1.5 pr-8 pl-2 text-sm outline-none pointer-coarse:py-2.5",
				"data-highlighted:bg-accent data-highlighted:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50",
				"[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
				className
			)}
			{...props}
		>
			{children}
			<ComboboxPrimitive.ItemIndicator className="absolute right-2 flex size-4 items-center justify-center">
				<CheckIcon className="size-4" />
			</ComboboxPrimitive.ItemIndicator>
		</ComboboxPrimitive.Item>
	);
}

export function ComboboxEmpty({ className, ...props }: ComboboxPrimitive.Empty.Props) {
	return (
		<ComboboxPrimitive.Empty
			data-slot="combobox-empty"
			className={cn(
				"px-2 py-6 text-center text-sm text-muted-foreground empty:hidden",
				className
			)}
			{...props}
		/>
	);
}

/** Status line inside the popup (loading, hints). Announced to screen readers. */
export function ComboboxStatus({ className, ...props }: ComboboxPrimitive.Status.Props) {
	return (
		<ComboboxPrimitive.Status
			data-slot="combobox-status"
			className={cn(
				"flex items-center justify-center gap-2 px-2 py-4 text-sm text-muted-foreground empty:hidden",
				className
			)}
			{...props}
		/>
	);
}

export function ComboboxGroup({ className, ...props }: ComboboxPrimitive.Group.Props) {
	return (
		<ComboboxPrimitive.Group
			data-slot="combobox-group"
			className={className}
			{...props}
		/>
	);
}

export function ComboboxGroupLabel({
	className,
	...props
}: ComboboxPrimitive.GroupLabel.Props) {
	return (
		<ComboboxPrimitive.GroupLabel
			data-slot="combobox-group-label"
			className={cn("px-2 py-1.5 text-xs text-muted-foreground", className)}
			{...props}
		/>
	);
}

export const ComboboxCollection = ComboboxPrimitive.Collection;
/** Group that anchors the popup: wrap custom input layouts (chips) in it. */
export const ComboboxInputGroup = ComboboxPrimitive.InputGroup;
export const ComboboxValue = ComboboxPrimitive.Value;

/** Container for selected chips and the input in multiple mode. */
export function ComboboxChips({
	className,
	...props
}: ComponentProps<typeof ComboboxPrimitive.Chips>) {
	return (
		<ComboboxPrimitive.Chips
			data-slot="combobox-chips"
			className={cn(
				"flex min-w-0 flex-1 flex-wrap items-center gap-1 px-1.5 py-1",
				className
			)}
			{...props}
		/>
	);
}

export type ComboboxChipProps = ComboboxPrimitive.Chip.Props & {
	/** Remove button on the right. Default `true` */
	removable?: boolean;
	/** Badge color, as in `Badge`. Default `secondary` */
	variant?: BadgeVariantProps["variant"];
	/** Badge size, as in `Badge` */
	size?: BadgeVariantProps["size"];
};

/** Selected value as a badge; the remove button sits on its right edge. */
export function ComboboxChip({
	className,
	children,
	removable = true,
	variant = "secondary",
	size,
	...props
}: ComboboxChipProps) {
	const messages = useUIMessages();
	return (
		<ComboboxPrimitive.Chip
			data-slot="combobox-chip"
			className={cn(
				badgeVariants({ variant, size }),
				"relative max-w-full pl-3 text-sm outline-none focus-within:ring-2 focus-within:ring-ring/50",
				removable ? "pr-8" : "pr-3",
				className
			)}
			{...props}
		>
			<span className="truncate">{children}</span>
			{removable ? (
				<ComboboxPrimitive.ChipRemove
					aria-label={messages.remove}
					className="absolute end-0 top-1/2 flex -translate-y-1/2 cursor-pointer items-center justify-center rounded-full p-2 text-current opacity-70 transition-opacity hover:opacity-100 [&_svg]:size-3"
				>
					<XIcon />
				</ComboboxPrimitive.ChipRemove>
			) : null}
		</ComboboxPrimitive.Chip>
	);
}

export function ComboboxChipsInput({
	className,
	...props
}: ComboboxPrimitive.Input.Props) {
	return (
		<ComboboxPrimitive.Input
			data-slot="combobox-chips-input"
			className={cn(
				"h-6 min-w-16 flex-1 bg-transparent px-2 text-base outline-none placeholder:text-muted-foreground md:text-sm",
				className
			)}
			{...props}
		/>
	);
}

export const useComboboxFilter = ComboboxPrimitive.useFilter;
