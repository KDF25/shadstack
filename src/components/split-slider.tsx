import { useEffect, useRef, useState } from "react";

import { Slider } from "./slider";

export type SplitSliderProps = {
	value?: number | null;
	onChange: (value: number) => void;
	min?: number;
	max?: number;
	disabled?: boolean;
	/** Label of the left share, e.g. "Men" */
	startLabel: string;
	/** Label of the right share, e.g. "Women" */
	endLabel: string;
	/** Suffix after the numbers. Default `%` */
	unit?: string;
	/**
	 * Delay of `onChange`, ms. `0` (default) — immediately. Greater — the thumb moves locally
	 * and the value goes out after a pause (catalog filters); a pending value is flushed on unmount.
	 */
	delay?: number;
};

/** One thumb that splits a whole into two shares: "Men 40% — Women 60%". */
export function SplitSlider({
	value,
	onChange,
	min = 0,
	max = 100,
	disabled,
	startLabel,
	endLabel,
	unit = "%",
	delay = 0
}: SplitSliderProps) {
	const external = typeof value === "number" && Number.isFinite(value) ? value : min;
	const [position, setPosition] = useState(external);
	const [prevExternal, setPrevExternal] = useState(external);
	const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
	const pending = useRef<number | null>(null);
	const onChangeRef = useRef(onChange);

	useEffect(() => {
		onChangeRef.current = onChange;
	}, [onChange]);

	// Changed from outside (form reset) — the thumb follows
	if (external !== prevExternal) {
		setPrevExternal(external);
		setPosition(external);
	}

	// An external value wins over a pending one
	useEffect(() => {
		clearTimeout(timer.current);
		pending.current = null;
	}, [external]);

	// Closed before the pause ended (filters sheet) — the value is not lost
	useEffect(
		() => () => {
			clearTimeout(timer.current);
			if (pending.current !== null) onChangeRef.current(pending.current);
		},
		[]
	);

	const commit = (next: number) => {
		pending.current = null;
		onChange(next);
	};

	return (
		<div className="flex flex-col gap-2">
			<div className="flex items-center justify-between text-sm tabular-nums">
				<span>
					{startLabel} {position}
					{unit}
				</span>
				<span>
					{endLabel} {max - position}
					{unit}
				</span>
			</div>
			<Slider
				min={min}
				max={max}
				step={1}
				disabled={disabled}
				value={position}
				onValueChange={(next) => {
					const nextValue = Array.isArray(next) ? (next[0] ?? min) : (next as number);
					setPosition(nextValue);
					if (!delay) return commit(nextValue);
					clearTimeout(timer.current);
					pending.current = nextValue;
					timer.current = setTimeout(() => commit(nextValue), delay);
				}}
			/>
		</div>
	);
}
