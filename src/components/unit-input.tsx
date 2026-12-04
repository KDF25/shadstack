import { cn } from "../lib/cn";
import type { SelectOption } from "./autocomplete";
import { Input } from "./input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./select";

export type UnitValue = { value?: number; unit: string };

export type UnitInputProps = {
	value?: UnitValue | null;
	onChange: (value: UnitValue) => void;
	/** Units for the select (%, $, kg, days…) */
	units: SelectOption[];
	/** Unit used when the value is empty. Default — the first unit */
	defaultUnit?: string;
	placeholder?: string;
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

/** Number with a unit select glued to it: discount `10 %` / `500 $`, duration `3 days`. */
export function UnitInput({
	value,
	onChange,
	units,
	defaultUnit,
	placeholder,
	min,
	max,
	step,
	disabled,
	id,
	className,
	onBlur,
	...aria
}: UnitInputProps) {
	const unit = value?.unit ?? defaultUnit ?? units[0]?.value ?? "";
	const current: UnitValue = { value: value?.value, unit };

	return (
		<div className={cn("flex w-full", className)} role="group">
			<Input
				id={id}
				type="number"
				inputMode="decimal"
				placeholder={placeholder}
				min={min}
				max={max}
				step={step}
				disabled={disabled}
				value={current.value ?? ""}
				onBlur={onBlur}
				onChange={(event) => {
					const raw = event.target.valueAsNumber;
					onChange({ ...current, value: Number.isNaN(raw) ? undefined : raw });
				}}
				className="flex-1 rounded-e-none focus:z-10"
				{...aria}
			/>
			<Select
				items={units}
				value={unit}
				disabled={disabled}
				onValueChange={(next) => onChange({ ...current, unit: String(next) })}
			>
				<SelectTrigger
					className="-ms-px w-auto min-w-18 shrink-0 rounded-s-none focus:z-10"
					aria-invalid={aria["aria-invalid"]}
				>
					<SelectValue />
				</SelectTrigger>
				<SelectContent align="end">
					{units.map((option) => (
						<SelectItem
							key={option.value}
							value={option.value}
							disabled={option.disabled}
						>
							{option.label}
						</SelectItem>
					))}
				</SelectContent>
			</Select>
		</div>
	);
}
