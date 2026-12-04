import { cn } from "../lib/cn";
import { useUIMessages } from "../provider/ui-provider";
import { Input } from "./input";

export type RangeValue = { from?: number; to?: number };

export type RangeInputProps = {
	value?: RangeValue | null;
	onChange: (value: RangeValue) => void;
	/** Placeholder of "from". Default `messages.from` */
	fromPlaceholder?: string;
	/** Placeholder of "to". Default `messages.to` */
	toPlaceholder?: string;
	min?: number;
	max?: number;
	step?: number;
	disabled?: boolean;
	id?: string;
	className?: string;
	onBlur?: () => void;
	"aria-invalid"?: boolean;
	"aria-describedby"?: string;
};

const toNumber = (raw: number) => (Number.isNaN(raw) ? undefined : raw);

const numberClassName =
	"[-moz-appearance:textfield] focus:z-10 [&::-webkit-inner-spin-button]:m-0 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:m-0 [&::-webkit-outer-spin-button]:appearance-none";

/** Two joined number inputs "from — to". An empty side is `undefined`; zero stays zero. */
export function RangeInput({
	value,
	onChange,
	fromPlaceholder,
	toPlaceholder,
	min,
	max,
	step,
	disabled,
	id,
	className,
	onBlur,
	...aria
}: RangeInputProps) {
	const messages = useUIMessages();
	const current = value ?? {};

	return (
		<div className={cn("flex w-full", className)} role="group">
			<Input
				id={id}
				type="number"
				inputMode="decimal"
				aria-label={messages.from}
				placeholder={fromPlaceholder ?? messages.from}
				min={min}
				max={max}
				step={step}
				disabled={disabled}
				value={current.from ?? ""}
				onBlur={onBlur}
				onChange={(event) =>
					onChange({ ...current, from: toNumber(event.target.valueAsNumber) })
				}
				className={cn("flex-1 rounded-e-none", numberClassName)}
				{...aria}
			/>
			<Input
				type="number"
				inputMode="decimal"
				aria-label={messages.to}
				placeholder={toPlaceholder ?? messages.to}
				min={min}
				max={max}
				step={step}
				disabled={disabled}
				value={current.to ?? ""}
				onBlur={onBlur}
				onChange={(event) =>
					onChange({ ...current, to: toNumber(event.target.valueAsNumber) })
				}
				className={cn("-ms-px flex-1 rounded-s-none", numberClassName)}
				{...aria}
			/>
		</div>
	);
}
