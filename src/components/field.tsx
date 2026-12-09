import type { ComponentProps, ReactNode } from "react";

import { cn } from "../lib/cn";
import { Label } from "./label";

export type FieldOrientation = "vertical" | "horizontal" | "responsive";

/**
 * Where the hint/error goes:
 * - `inline` (default) — in the flow below the control; appearing text pushes the content down;
 * - `reserved` — the field keeps a fixed line below itself and the text is placed there,
 *   so validation does not shift the layout. Long text is truncated;
 * - `none` — no hint/error line and no space for it: for filters and toolbars whose value
 *   cannot be invalid. An error still marks the control (`aria-invalid`).
 */
export type FieldMessageLayout = "inline" | "reserved" | "none";

export type FieldProps = Omit<ComponentProps<"div">, "children"> & {
	/** Field label */
	label?: ReactNode;
	/** The label is read by screen readers but not shown: filters and toolbars */
	labelHidden?: boolean;
	/** Control id — links the label to the control */
	htmlFor?: string;
	/** Hint below the control */
	description?: ReactNode;
	/** Error text. Replaces the hint when set */
	error?: ReactNode;
	/** Asterisk next to the label */
	required?: boolean;
	/** Content to the right of the label: character counter, "Forgot password?" link */
	labelAside?: ReactNode;
	/**
	 * Label and control layout:
	 * - `vertical` — label above the control;
	 * - `horizontal` — label on the left;
	 * - `responsive` (default) — above in a narrow container, on the left from `@xl` (36rem) container width.
	 */
	orientation?: FieldOrientation;
	/** Hint/error placement. Default `inline` */
	messageLayout?: FieldMessageLayout;
	/** Id of the hint/error element — pass it to the control's `aria-describedby` */
	messageId?: string;
	/** The control: input, select, your own component */
	children: ReactNode;
};

const orientationClassName: Record<FieldOrientation, string> = {
	vertical: "flex flex-col gap-2",
	horizontal:
		"grid grid-cols-[minmax(0,12rem)_minmax(0,1fr)] items-start gap-x-6 gap-y-2",
	responsive:
		"flex flex-col gap-2 @xl/field:grid @xl/field:grid-cols-[minmax(0,12rem)_minmax(0,1fr)] @xl/field:items-start @xl/field:gap-x-6"
};

const labelColumnClassName: Record<FieldOrientation, string> = {
	vertical: "",
	horizontal: "pt-2",
	responsive: "@xl/field:pt-2"
};

const controlColumnClassName: Record<FieldOrientation, string> = {
	vertical: "",
	horizontal: "col-start-2",
	responsive: "@xl/field:col-start-2"
};

/**
 * Field wrapper: label, control, hint, error. Independent of any form library.
 * Adapts to the width of its own container (`@container`), not the window.
 */
export function Field({
	label,
	labelHidden = false,
	htmlFor,
	description,
	error,
	required,
	labelAside,
	orientation = "responsive",
	messageLayout = "inline",
	messageId,
	className,
	children,
	...props
}: FieldProps) {
	const message = messageLayout === "none" ? undefined : (error ?? description);
	const visibleLabel = labelHidden ? undefined : label;
	const hasLabelRow = Boolean(visibleLabel || labelAside);

	return (
		<div
			data-slot="field"
			className={cn(
				// Only the responsive layout queries its own width. A container loses its content
				// width, so it fills the row; any other field sizes to its control in a flex row
				orientation === "responsive" && hasLabelRow && "@container/field w-full",
				messageLayout === "reserved" && "relative mb-5",
				className
			)}
			{...props}
		>
			<div
				data-invalid={error ? true : undefined}
				className={cn("group/field", orientationClassName[orientation])}
			>
				{labelHidden && label ? (
					<Label htmlFor={htmlFor} className="sr-only">
						{label}
					</Label>
				) : null}
				{hasLabelRow ? (
					<div
						className={cn(
							"flex items-center justify-between gap-2",
							labelColumnClassName[orientation]
						)}
					>
						{visibleLabel ? (
							<Label
								htmlFor={htmlFor}
								className="group-data-[invalid=true]/field:text-destructive"
							>
								{label}
								{required ? (
									<span aria-hidden className="text-destructive">
										*
									</span>
								) : null}
							</Label>
						) : (
							<span />
						)}
						{labelAside ? (
							<div className="text-xs text-muted-foreground">{labelAside}</div>
						) : null}
					</div>
				) : null}
				<div
					className={cn(
						"flex min-w-0 flex-col gap-2",
						!visibleLabel && !labelAside && controlColumnClassName[orientation]
					)}
				>
					{children}
					{message ? (
						<p
							id={messageId}
							data-slot={error ? "field-error" : "field-description"}
							className={cn(
								"text-sm",
								messageLayout === "reserved" &&
									"absolute inset-x-1 -bottom-5 truncate leading-5",
								error ? "text-destructive" : "text-muted-foreground"
							)}
						>
							{message}
						</p>
					) : null}
				</div>
			</div>
		</div>
	);
}
