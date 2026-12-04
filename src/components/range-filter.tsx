import { useEffect, useState } from "react";

import { cn } from "../lib/cn";
import { useUIMessages } from "../provider/ui-provider";
import { Input } from "./input";
import { Slider } from "./slider";

export type NumberRange = { from: number; to: number };

export type RangeFilterProps = {
	min?: number;
	max?: number;
	step?: number;
	from?: number;
	to?: number;
	/** Every move — for live labels */
	onValueChange?: (value: NumberRange) => void;
	/** Slider released or input blurred — apply the filter here */
	onChange?: (value: NumberRange) => void;
	/** Formats the values under the slider (currency etc.) */
	format?: (value: number) => string;
	disabled?: boolean;
	className?: string;
};

/** Range filter for catalogs (price, area, year): a two-thumb slider plus exact inputs. */
export function RangeFilter({
	min = 0,
	max = 100,
	step = 1,
	from,
	to,
	onValueChange,
	onChange,
	format,
	disabled,
	className
}: RangeFilterProps) {
	const messages = useUIMessages();
	const [local, setLocal] = useState<NumberRange>({ from: from ?? min, to: to ?? max });

	// Values changed from outside (filter reset) — follow them
	useEffect(() => {
		setLocal((prev) => {
			const next = { from: from ?? min, to: to ?? max };
			return prev.from === next.from && prev.to === next.to ? prev : next;
		});
	}, [from, to, min, max]);

	const update = (next: NumberRange) => {
		setLocal(next);
		onValueChange?.(next);
	};

	const fromSlider = (value: number | readonly number[]) => {
		const [a = min, b = max] = Array.isArray(value) ? value : [value, value];
		return { from: a, to: b };
	};

	return (
		<div className={cn("flex flex-col gap-3", className)}>
			<Slider
				min={min}
				max={max}
				step={step}
				disabled={disabled}
				value={[local.from, local.to]}
				onValueChange={(value) => update(fromSlider(value))}
				onValueCommitted={(value) => onChange?.(fromSlider(value))}
			/>
			{format ? (
				<div className="flex justify-between text-xs text-muted-foreground tabular-nums">
					<span>{format(local.from)}</span>
					<span>{format(local.to)}</span>
				</div>
			) : null}
			<div className="flex items-center gap-2">
				{(["from", "to"] as const).map((key) => (
					<Input
						key={key}
						type="number"
						inputMode="decimal"
						aria-label={messages[key]}
						disabled={disabled}
						min={min}
						max={max}
						step={step}
						value={local[key]}
						onChange={(event) => {
							const raw = event.target.valueAsNumber;
							if (!Number.isNaN(raw)) update({ ...local, [key]: raw });
						}}
						onBlur={() => onChange?.(local)}
						className="flex-1 tabular-nums"
					/>
				))}
			</div>
		</div>
	);
}
