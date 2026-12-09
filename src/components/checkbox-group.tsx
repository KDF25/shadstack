import type { ComponentType, ReactNode } from "react";
import { useId } from "react";

import { cn } from "../lib/cn";
import { Checkbox } from "./checkbox";
import { Label } from "./label";

export type CheckboxGroupOption<V extends string = string> = {
	value: V;
	label: ReactNode;
	description?: ReactNode;
	icon?: ComponentType<{ className?: string }>;
	/** Extra content of a card (counter, price) */
	extra?: ReactNode;
	disabled?: boolean;
};

export type CheckboxGroupProps<V extends string = string> = {
	options: CheckboxGroupOption<V>[];
	value: V[];
	onChange: (value: V[]) => void;
	/** Custom toggle logic (mutually exclusive options etc.). Default — plain toggle */
	toggle?: (value: V[], option: V) => V[];
	/**
	 * - `pill` — compact chips in a row;
	 * - `card` — cards with icon and description in an adaptive grid;
	 * - `inline` — plain checkboxes with labels in a row;
	 * - `list` — plain checkboxes with labels one under another.
	 */
	appearance?: "pill" | "card" | "inline" | "list";
	disabled?: boolean;
	className?: string;
	"aria-invalid"?: boolean;
	"aria-describedby"?: string;
};

const appearanceClassName: Record<
	NonNullable<CheckboxGroupProps["appearance"]>,
	string
> = {
	pill: "flex flex-wrap gap-2",
	card: "grid grid-cols-[repeat(auto-fill,minmax(min(12rem,100%),1fr))] gap-3",
	inline: "flex flex-wrap gap-x-3 gap-y-2",
	list: "flex flex-col gap-2"
};

const defaultToggle = <V extends string>(value: V[], option: V): V[] =>
	value.includes(option) ? value.filter((item) => item !== option) : [...value, option];

/** Group of checkboxes shown as chips or cards. Cards line up in as many columns as fit. */
export function CheckboxGroup<V extends string = string>({
	options,
	value,
	onChange,
	toggle = defaultToggle,
	appearance = "pill",
	disabled,
	className,
	...aria
}: CheckboxGroupProps<V>) {
	const groupId = useId();
	const isCard = appearance === "card";

	return (
		<div
			role="group"
			{...aria}
			className={cn(appearanceClassName[appearance], className)}
		>
			{options.map(
				({
					value: option,
					label,
					description,
					icon: Icon,
					extra,
					disabled: optionDisabled
				}) => {
					const checked = value.includes(option);
					const id = `${groupId}-${option}`;
					const checkbox = (
						<Checkbox
							id={id}
							checked={checked}
							disabled={disabled || optionDisabled}
							onCheckedChange={() => onChange(toggle(value, option))}
						/>
					);

					if (appearance === "inline" || appearance === "list") {
						return (
							<div key={option} className="flex items-center gap-2">
								{checkbox}
								<Label htmlFor={id} className="cursor-pointer font-normal">
									{label}
								</Label>
							</div>
						);
					}

					if (!isCard) {
						return (
							<Label
								key={option}
								htmlFor={id}
								className={cn(
									"cursor-pointer rounded-md border px-3 py-2 font-normal transition-colors pointer-coarse:py-3",
									checked
										? "border-primary bg-accent font-medium text-accent-foreground"
										: "hover:bg-accent/50"
								)}
							>
								{checkbox}
								{label}
							</Label>
						);
					}

					return (
						<Label
							key={option}
							htmlFor={id}
							className={cn(
								"flex h-full cursor-pointer flex-col items-start gap-2 rounded-xl border bg-card p-4 font-normal leading-normal shadow-sm transition-colors",
								checked ? "border-primary" : "hover:border-ring/50"
							)}
						>
							<span className="flex w-full items-start justify-between gap-2">
								{Icon ? <Icon className="size-5 text-muted-foreground" /> : <span />}
								{checkbox}
							</span>
							<span className="font-semibold">{label}</span>
							{description ? (
								<span className="text-sm text-muted-foreground">{description}</span>
							) : null}
							{extra ? <span className="mt-auto">{extra}</span> : null}
						</Label>
					);
				}
			)}
		</div>
	);
}
