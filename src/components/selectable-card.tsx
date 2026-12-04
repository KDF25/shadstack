import type { ComponentProps } from "react";

import { cn } from "../lib/cn";

export type SelectableCardProps = Omit<ComponentProps<"button">, "onSelect"> & {
	selected: boolean;
	onSelect: () => void;
};

/**
 * Card that can be selected: plans, delivery options, templates. Keyboard accessible,
 * announces its state via `aria-pressed`, shows a ring and a dot when selected.
 */
export function SelectableCard({
	selected,
	onSelect,
	disabled,
	className,
	children,
	...props
}: SelectableCardProps) {
	return (
		<button
			type="button"
			data-slot="selectable-card"
			aria-pressed={selected}
			data-selected={selected || undefined}
			disabled={disabled}
			onClick={onSelect}
			className={cn(
				"relative w-full cursor-pointer rounded-xl text-left outline-none transition-[box-shadow] duration-150",
				"focus-visible:ring-[3px] focus-visible:ring-ring/50",
				"data-selected:shadow-sm data-selected:shadow-primary/10 data-selected:ring-2 data-selected:ring-primary/40",
				"disabled:pointer-events-none disabled:opacity-50",
				className
			)}
			{...props}
		>
			<span
				aria-hidden
				className={cn(
					"pointer-events-none absolute top-3 right-3 z-10 size-2 rounded-full bg-primary transition-opacity",
					selected ? "opacity-100" : "opacity-0"
				)}
			/>
			{children}
		</button>
	);
}
