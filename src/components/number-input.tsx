import { NumberField as NumberFieldPrimitive } from "@base-ui/react/number-field";
import { MinusIcon, PlusIcon } from "lucide-react";

import { cn } from "../lib/cn";

export type NumberInputProps = NumberFieldPrimitive.Root.Props & {
	/** Show − / + buttons. Default `true` */
	showSteppers?: boolean;
	placeholder?: string;
	/** `aria-invalid` for the input */
	"aria-invalid"?: boolean;
	"aria-describedby"?: string;
};

const stepperClassName =
	"flex w-9 shrink-0 cursor-pointer items-center justify-center text-muted-foreground outline-none transition-colors hover:bg-accent hover:text-foreground focus-visible:bg-accent data-disabled:pointer-events-none data-disabled:opacity-50 pointer-coarse:w-11 [&_svg]:size-4";

/**
 * Numeric input: value is `number | null` (never `NaN`), locale-aware formatting via `format`,
 * `min` / `max` / `step`, keyboard and wheel stepping, − / + buttons sized for touch.
 */
export function NumberInput({
	className,
	showSteppers = true,
	placeholder,
	"aria-invalid": ariaInvalid,
	"aria-describedby": ariaDescribedBy,
	...props
}: NumberInputProps) {
	return (
		<NumberFieldPrimitive.Root
			data-slot="number-input"
			className={cn("w-full", className)}
			{...props}
		>
			<NumberFieldPrimitive.Group
				aria-invalid={ariaInvalid}
				className={cn(
					"flex h-9 w-full overflow-hidden rounded-md border border-input bg-transparent shadow-xs transition-[color,box-shadow] pointer-coarse:h-11 dark:bg-input/30",
					"has-[input:focus-visible]:border-ring has-[input:focus-visible]:ring-[3px] has-[input:focus-visible]:ring-ring/50",
					"aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40",
					"data-disabled:opacity-50"
				)}
			>
				{showSteppers ? (
					<NumberFieldPrimitive.Decrement className={cn(stepperClassName, "border-r")}>
						<MinusIcon />
					</NumberFieldPrimitive.Decrement>
				) : null}
				<NumberFieldPrimitive.Input
					placeholder={placeholder}
					aria-invalid={ariaInvalid}
					aria-describedby={ariaDescribedBy}
					className={cn(
						"min-w-0 flex-1 bg-transparent px-3 text-base tabular-nums outline-none placeholder:text-muted-foreground md:text-sm",
						showSteppers && "text-center"
					)}
				/>
				{showSteppers ? (
					<NumberFieldPrimitive.Increment className={cn(stepperClassName, "border-l")}>
						<PlusIcon />
					</NumberFieldPrimitive.Increment>
				) : null}
			</NumberFieldPrimitive.Group>
		</NumberFieldPrimitive.Root>
	);
}
