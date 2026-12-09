import { getLocalTimeZone, today } from "@internationalized/date";
import { CalendarIcon, ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import type { ComponentProps, ReactNode, Ref } from "react";
import {
	Button as AriaButton,
	Calendar as AriaCalendarPrimitive,
	CalendarCell,
	CalendarGrid,
	CalendarGridBody,
	CalendarGridHeader,
	CalendarHeaderCell,
	composeRenderProps,
	DateField as AriaDateField,
	type DateFieldProps,
	DateInput as AriaDateInput,
	type DateInputProps as AriaDateInputProps,
	DatePicker as AriaDatePicker,
	type DatePickerProps as AriaDatePickerProps,
	DateSegment as AriaDateSegment,
	type DateSegmentProps,
	type DateValue,
	Dialog as AriaDialog,
	Group,
	Heading,
	I18nProvider,
	Label,
	Popover as AriaPopover,
	RangeCalendar as AriaRangeCalendarPrimitive,
	TimeField as AriaTimeField,
	type TimeFieldProps,
	type TimeValue
} from "react-aria-components";

import { cn } from "../lib/cn";
import { useUILocale, useUIMessages } from "../provider/ui-provider";

/** react-aria formats segments, month and weekday names in the UIProvider language */
function AriaLocale({ children }: { children: ReactNode }) {
	return <I18nProvider locale={useUILocale()}>{children}</I18nProvider>;
}

/*
 * Keyboard-typed dates and times (react-aria-components): segments per part, locale-aware order,
 * values from @internationalized/date (CalendarDate, Time, ZonedDateTime).
 */

const navClassName =
	"flex size-9 items-center justify-center rounded-md text-muted-foreground/80 outline-none transition-[color,box-shadow] hover:bg-accent hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 pointer-coarse:size-11";

function AriaCalendarHeader() {
	const messages = useUIMessages();
	return (
		<header className="flex w-full items-center gap-1 pb-1">
			<AriaButton
				slot="previous"
				aria-label={messages.previousMonth}
				className={navClassName}
			>
				<ChevronLeftIcon className="size-4 rtl:rotate-180" />
			</AriaButton>
			<Heading className="grow text-center text-sm font-medium" />
			<AriaButton slot="next" aria-label={messages.nextMonth} className={navClassName}>
				<ChevronRightIcon className="size-4 rtl:rotate-180" />
			</AriaButton>
		</header>
	);
}

function AriaCalendarGrid({ isRange = false }: { isRange?: boolean }) {
	const now = today(getLocalTimeZone());
	return (
		<CalendarGrid>
			<CalendarGridHeader>
				{(day) => (
					<CalendarHeaderCell className="size-9 rounded-md p-0 text-xs font-medium text-muted-foreground/80 pointer-coarse:size-11">
						{day}
					</CalendarHeaderCell>
				)}
			</CalendarGridHeader>
			<CalendarGridBody className="[&_td]:px-0 [&_td]:py-px">
				{(date) => (
					<CalendarCell
						date={date}
						className={cn(
							"relative flex size-9 items-center justify-center whitespace-nowrap rounded-md p-0 text-sm font-normal text-foreground outline-none [transition-property:color,background-color,border-radius,box-shadow] duration-150 data-disabled:pointer-events-none data-disabled:opacity-30 data-focus-visible:z-10 data-focus-visible:ring-[3px] data-focus-visible:ring-ring/50 data-hovered:bg-accent data-hovered:text-foreground data-selected:bg-primary data-selected:text-primary-foreground data-unavailable:pointer-events-none data-unavailable:line-through data-unavailable:opacity-30 pointer-coarse:size-11",
							isRange &&
								"data-invalid:bg-destructive/10 data-selected:rounded-none data-selected:bg-accent data-selected:text-foreground data-selection-end:rounded-e-md data-selection-end:bg-primary data-selection-end:text-primary-foreground data-selection-start:rounded-s-md data-selection-start:bg-primary data-selection-start:text-primary-foreground data-invalid:data-selection-end:bg-destructive data-invalid:data-selection-end:text-white data-invalid:data-selection-start:bg-destructive data-invalid:data-selection-start:text-white",
							date.compare(now) === 0 &&
								cn(
									"after:pointer-events-none after:absolute after:start-1/2 after:bottom-1 after:z-10 after:size-[3px] after:-translate-x-1/2 after:rounded-full after:bg-primary",
									isRange
										? "data-selection-end:after:bg-background data-selection-start:after:bg-background"
										: "data-selected:after:bg-background"
								)
						)}
					/>
				)}
			</CalendarGridBody>
		</CalendarGrid>
	);
}

export type AriaCalendarProps = ComponentProps<typeof AriaCalendarPrimitive>;
export type AriaRangeCalendarProps = ComponentProps<typeof AriaRangeCalendarPrimitive>;

/** Calendar on react-aria (values: CalendarDate). */
export function AriaCalendar({ className, ...props }: AriaCalendarProps) {
	return (
		<AriaLocale>
			<AriaCalendarPrimitive
				{...props}
				className={composeRenderProps(className, (value) => cn("w-fit", value))}
			>
				<AriaCalendarHeader />
				<AriaCalendarGrid />
			</AriaCalendarPrimitive>
		</AriaLocale>
	);
}

/** Range calendar on react-aria (values: { start, end }). */
export function AriaRangeCalendar({ className, ...props }: AriaRangeCalendarProps) {
	return (
		<AriaLocale>
			<AriaRangeCalendarPrimitive
				{...props}
				className={composeRenderProps(className, (value) => cn("w-fit", value))}
			>
				<AriaCalendarHeader />
				<AriaCalendarGrid isRange />
			</AriaRangeCalendarPrimitive>
		</AriaLocale>
	);
}

export function DateField<T extends DateValue>({
	className,
	children,
	...props
}: DateFieldProps<T>) {
	return (
		<AriaLocale>
			<AriaDateField
				className={composeRenderProps(className, (value) => cn(value))}
				{...props}
			>
				{children}
			</AriaDateField>
		</AriaLocale>
	);
}

export function TimeField<T extends TimeValue>({
	className,
	children,
	...props
}: TimeFieldProps<T>) {
	return (
		<AriaLocale>
			<AriaTimeField
				className={composeRenderProps(className, (value) => cn(value))}
				{...props}
			>
				{children}
			</AriaTimeField>
		</AriaLocale>
	);
}

export function DateSegment({ className, ...props }: DateSegmentProps) {
	return (
		<AriaDateSegment
			className={composeRenderProps(className, (value) =>
				cn(
					"inline rounded p-0.5 text-foreground caret-transparent outline-hidden data-disabled:cursor-not-allowed data-disabled:opacity-50 data-focused:bg-accent data-focused:text-foreground data-invalid:text-destructive data-invalid:data-focused:bg-destructive data-invalid:data-focused:text-white data-placeholder:text-muted-foreground/70 data-focused:data-placeholder:text-foreground data-invalid:data-placeholder:text-destructive data-invalid:data-focused:data-placeholder:text-white data-[type=literal]:px-0 data-[type=literal]:text-muted-foreground/70",
					value
				)
			)}
			{...props}
		/>
	);
}

export const dateInputClassName =
	"relative inline-flex h-9 w-full items-center overflow-hidden whitespace-nowrap rounded-md border border-input bg-card px-3 py-2 text-base shadow-xs outline-none transition-[color,box-shadow] data-focus-within:border-ring data-focus-within:ring-[3px] data-focus-within:ring-ring/50 data-invalid:border-destructive data-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:data-invalid:ring-destructive/40 pointer-coarse:h-11";

export type DateInputProps = Omit<AriaDateInputProps, "children"> & {
	className?: string;
	unstyled?: boolean;
};

export function DateInput({ className, unstyled = false, ...props }: DateInputProps) {
	return (
		<AriaDateInput
			className={composeRenderProps(className, (value) =>
				cn(!unstyled && dateInputClassName, value)
			)}
			{...props}
		>
			{(segment) => <DateSegment segment={segment} />}
		</AriaDateInput>
	);
}

type InvalidProp = {
	"aria-invalid"?: boolean | "true" | "false";
	ref?: Ref<HTMLDivElement>;
};

export type DatePickerInputProps = AriaDatePickerProps<DateValue> & InvalidProp;

/** Typed date (segments) + popover calendar. `value` is a CalendarDate (or null). */
export function DatePickerInput({
	"aria-label": ariaLabel,
	value,
	"aria-invalid": ariaInvalid,
	isInvalid,
	ref,
	...props
}: DatePickerInputProps) {
	const messages = useUIMessages();
	return (
		<AriaLocale>
			<AriaDatePicker
				{...props}
				ref={ref}
				value={value ?? null}
				isInvalid={isInvalid || ariaInvalid === true || ariaInvalid === "true"}
			>
				<Label className="sr-only">{ariaLabel ?? messages.date}</Label>
				<div className="flex">
					<Group className="w-full">
						<DateInput className="pe-9" />
					</Group>
					<AriaButton
						aria-label={messages.openCalendar}
						className="z-10 -ms-9 -me-px flex w-9 cursor-pointer items-center justify-center rounded-e-md text-muted-foreground/80 outline-none transition-[color,box-shadow] hover:text-foreground data-focus-visible:ring-[3px] data-focus-visible:ring-ring/50 pointer-coarse:w-11 pointer-coarse:-ms-11"
					>
						<CalendarIcon className="size-4" />
					</AriaButton>
				</div>
				<AriaPopover
					placement="bottom end"
					offset={4}
					className="z-50 rounded-lg border bg-popover text-popover-foreground shadow-lg outline-hidden data-entering:animate-in data-entering:fade-in-0 data-entering:zoom-in-95 data-exiting:animate-out data-exiting:fade-out-0 data-exiting:zoom-out-95"
				>
					<AriaDialog className="max-h-[inherit] overflow-auto p-2">
						<AriaCalendar />
					</AriaDialog>
				</AriaPopover>
			</AriaDatePicker>
		</AriaLocale>
	);
}

export type TimePickerInputProps = TimeFieldProps<TimeValue> & InvalidProp;

/** Typed time (hh:mm segments, 12/24h by locale). `value` is a Time (or null). */
export function TimePickerInput({
	"aria-label": ariaLabel,
	value,
	"aria-invalid": ariaInvalid,
	isInvalid,
	ref,
	...props
}: TimePickerInputProps) {
	const messages = useUIMessages();
	return (
		<AriaLocale>
			<AriaTimeField
				ref={ref}
				{...props}
				value={value ?? null}
				isInvalid={isInvalid || ariaInvalid === true || ariaInvalid === "true"}
			>
				<Label className="sr-only">{ariaLabel ?? messages.time}</Label>
				<DateInput />
			</AriaTimeField>
		</AriaLocale>
	);
}
