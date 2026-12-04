import { format as formatDate, type Locale } from "date-fns";
import { CalendarIcon, XIcon } from "lucide-react";
import { useEffect, useState } from "react";
import type { DateRange as DayPickerRange, Matcher } from "react-day-picker";

import { Button } from "../components/button";
import { Popover, PopoverContent, PopoverTrigger } from "../components/popover";
import { useIsMobile } from "../hooks/use-media-query";
import { cn } from "../lib/cn";
import { useUILocale, useUIMessages } from "../provider/ui-provider";
import { Calendar } from "./calendar";

export type DateRangeValue = { from?: Date; to?: Date };

const triggerClassName =
	"flex h-9 w-full min-w-0 cursor-pointer items-center gap-2 rounded-md border border-input bg-transparent px-3 text-start text-base shadow-xs outline-none transition-[color,box-shadow] focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 data-popup-open:border-ring md:text-sm dark:bg-input/30 pointer-coarse:h-11";

/** Trigger label formatter: date-fns when a format is given, otherwise Intl in the UI locale */
function useDateLabel(
	displayFormat: string | undefined,
	locale: Locale | undefined,
	intlOptions: Intl.DateTimeFormatOptions
) {
	const uiLocale = useUILocale();
	return (date: Date) =>
		displayFormat
			? formatDate(date, displayFormat, { locale })
			: new Intl.DateTimeFormat(uiLocale, intlOptions).format(date);
}

type BasePickerProps = {
	placeholder?: string;
	/** date-fns locale: takes over calendar names and `displayFormat`. Without it — Intl in the `UIProvider` locale */
	locale?: Locale;
	/** date-fns format of the trigger label (e.g. "dd.MM.yyyy"). Default — Intl medium date */
	displayFormat?: string;
	/** Days that can't be picked: `{ before: new Date() }`, `{ dayOfWeek: [0, 6] }` */
	disabledDays?: Matcher | Matcher[];
	disabled?: boolean;
	clearable?: boolean;
	className?: string;
	id?: string;
	name?: string;
	"aria-invalid"?: boolean | "true" | "false";
	"aria-describedby"?: string;
	onBlur?: () => void;
};

export type DatePickerProps = BasePickerProps & {
	value?: Date | null;
	onChange?: (value: Date | null) => void;
};

/** Single date in a popover calendar. Spreads from react-hook-form's `field`. */
export function DatePicker({
	value,
	onChange,
	placeholder,
	locale,
	displayFormat,
	disabledDays,
	disabled,
	clearable = false,
	className,
	onBlur,
	...aria
}: DatePickerProps) {
	const messages = useUIMessages();
	const formatLabel = useDateLabel(displayFormat, locale, { dateStyle: "medium" });
	const [open, setOpen] = useState(false);

	return (
		<Popover
			open={open}
			onOpenChange={(next) => {
				setOpen(next);
				if (!next) onBlur?.();
			}}
		>
			<div className={cn("relative w-full", className)}>
				<PopoverTrigger
					disabled={disabled}
					className={cn(triggerClassName, clearable && value && "pe-9")}
					{...aria}
				>
					<CalendarIcon className="size-4 shrink-0 opacity-50" aria-hidden />
					<span className={cn("truncate", !value && "text-muted-foreground")}>
						{value ? formatLabel(value) : (placeholder ?? messages.pickDate)}
					</span>
				</PopoverTrigger>
				{clearable && value && !disabled ? (
					<button
						type="button"
						aria-label={messages.clear}
						onClick={() => onChange?.(null)}
						className="absolute end-1 top-1/2 flex size-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-sm text-muted-foreground hover:text-foreground"
					>
						<XIcon className="size-4" />
					</button>
				) : null}
			</div>
			<PopoverContent className="w-auto p-2" align="start">
				<Calendar
					mode="single"
					autoFocus
					locale={locale}
					selected={value ?? undefined}
					defaultMonth={value ?? undefined}
					disabled={disabledDays}
					onSelect={(next) => {
						onChange?.(next ?? null);
						setOpen(false);
					}}
				/>
			</PopoverContent>
		</Popover>
	);
}

export type DateRangePickerProps = BasePickerProps & {
	value?: DateRangeValue | null;
	onChange?: (value: DateRangeValue) => void;
	/** Apply / Reset buttons: the value is committed on Apply only */
	withActions?: boolean;
	/** Months side by side from `md`; phones always get one. Default 2 */
	numberOfMonths?: number;
};

/**
 * Date range in a popover calendar: two months on desktop, one on phones.
 * `withActions` stages the selection until Apply.
 */
export function DateRangePicker({
	value,
	onChange,
	placeholder,
	locale,
	displayFormat,
	disabledDays,
	disabled,
	clearable = false,
	withActions = false,
	numberOfMonths = 2,
	className,
	onBlur,
	...aria
}: DateRangePickerProps) {
	const messages = useUIMessages();
	const formatLabel = useDateLabel(displayFormat, locale, {
		day: "numeric",
		month: "short"
	});
	const isMobile = useIsMobile();
	const [open, setOpen] = useState(false);
	const [draft, setDraft] = useState<DateRangeValue>({
		from: value?.from,
		to: value?.to
	});

	useEffect(() => {
		setDraft({ from: value?.from, to: value?.to });
	}, [value?.from, value?.to]);

	const label = (range: DateRangeValue | null | undefined) => {
		if (!range?.from) return null;
		const from = formatLabel(range.from);
		return range.to ? `${from} – ${formatLabel(range.to)}` : from;
	};
	const text = label(value);
	const hasValue = Boolean(value?.from);

	const handleSelect = (range: DayPickerRange | undefined) => {
		const next = { from: range?.from, to: range?.to };
		setDraft(next);
		if (!withActions) onChange?.(next);
	};

	return (
		<Popover
			open={open}
			onOpenChange={(next) => {
				setOpen(next);
				if (!next) {
					setDraft({ from: value?.from, to: value?.to });
					onBlur?.();
				}
			}}
		>
			<div className={cn("relative w-full", className)}>
				<PopoverTrigger
					disabled={disabled}
					className={cn(triggerClassName, clearable && hasValue && "pe-9")}
					{...aria}
				>
					<CalendarIcon className="size-4 shrink-0 opacity-50" aria-hidden />
					<span className={cn("truncate", !text && "text-muted-foreground")}>
						{text ?? placeholder ?? messages.pickDateRange}
					</span>
				</PopoverTrigger>
				{clearable && hasValue && !disabled ? (
					<button
						type="button"
						aria-label={messages.clear}
						onClick={() => onChange?.({ from: undefined, to: undefined })}
						className="absolute end-1 top-1/2 flex size-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-sm text-muted-foreground hover:text-foreground"
					>
						<XIcon className="size-4" />
					</button>
				) : null}
			</div>
			<PopoverContent className="w-auto max-w-[calc(100vw-1rem)] p-0" align="start">
				<div className="p-2">
					<Calendar
						mode="range"
						autoFocus
						locale={locale}
						defaultMonth={draft.from}
						selected={{ from: draft.from, to: draft.to }}
						disabled={disabledDays}
						onSelect={handleSelect}
						numberOfMonths={isMobile ? 1 : numberOfMonths}
					/>
				</div>
				{withActions ? (
					<div className="flex items-center justify-end gap-2 border-t p-3">
						<Button
							type="button"
							variant="outline"
							onClick={() => {
								const empty = { from: undefined, to: undefined };
								setDraft(empty);
								onChange?.(empty);
								setOpen(false);
							}}
						>
							{messages.reset}
						</Button>
						<Button
							type="button"
							onClick={() => {
								onChange?.(draft);
								setOpen(false);
							}}
						>
							{messages.apply}
						</Button>
					</div>
				) : null}
			</PopoverContent>
		</Popover>
	);
}
