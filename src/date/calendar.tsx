import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import type { ComponentProps } from "react";
import { DayPicker } from "react-day-picker";

import { cn } from "../lib/cn";
import { useUILocale } from "../provider/ui-provider";
import { buttonVariants } from "../variants/button";

export type CalendarProps = ComponentProps<typeof DayPicker>;

const navButton = cn(
	buttonVariants({ variant: "ghost", size: "icon" }),
	"text-muted-foreground/80 hover:text-foreground"
);

const defaultClassNames = {
	months: "relative flex flex-col gap-4 sm:flex-row",
	month: "w-full",
	month_caption:
		"relative z-20 mx-10 mb-1 flex h-9 items-center justify-center pointer-coarse:h-11",
	caption_label: "text-sm font-medium",
	nav: "absolute top-0 z-10 flex w-full justify-between",
	button_previous: navButton,
	button_next: navButton,
	weekday:
		"size-9 p-0 text-xs font-medium text-muted-foreground/80 pointer-coarse:size-11",
	day_button:
		"relative flex size-9 cursor-pointer items-center justify-center whitespace-nowrap rounded-md p-0 text-foreground outline-none pointer-coarse:size-11 group-[[data-selected]:not(.range-middle)]:[transition-property:color,background-color,border-radius,box-shadow] group-[[data-selected]:not(.range-middle)]:duration-150 group-data-disabled:pointer-events-none focus-visible:z-10 hover:not-in-data-selected:bg-accent group-data-selected:bg-primary hover:not-in-data-selected:text-foreground group-data-selected:text-primary-foreground group-data-disabled:text-foreground/30 group-data-disabled:line-through group-data-outside:text-foreground/30 group-data-selected:group-data-outside:text-primary-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 group-[.range-start:not(.range-end)]:rounded-e-none group-[.range-end:not(.range-start)]:rounded-s-none group-[.range-middle]:rounded-none group-[.range-middle]:group-data-selected:bg-accent group-[.range-middle]:group-data-selected:text-foreground",
	day: "group size-9 px-0 py-px text-sm pointer-coarse:size-11",
	range_start: "range-start",
	range_end: "range-end",
	range_middle: "range-middle",
	today:
		"*:after:pointer-events-none *:after:absolute *:after:bottom-1 *:after:start-1/2 *:after:z-10 *:after:size-[3px] *:after:-translate-x-1/2 *:after:rounded-full *:after:bg-primary [&[data-selected]:not(.range-middle)>*]:after:bg-background [&[data-disabled]>*]:after:bg-foreground/30 *:after:transition-colors",
	outside:
		"text-muted-foreground data-selected:bg-accent/50 data-selected:text-muted-foreground",
	hidden: "invisible",
	week_number: "size-9 p-0 text-xs font-medium text-muted-foreground/80"
};

type ClassKey = keyof typeof defaultClassNames;

/**
 * Month calendar (react-day-picker v9): single, multiple and range modes.
 * Day cells grow to 44px on touch screens. Month and weekday names and the first day of the week
 * follow the `UIProvider` locale via Intl; pass a date-fns `locale` to take over completely.
 */
/** First day of the week for a locale (Intl week info), as react-day-picker's 0 = Sunday … 6 = Saturday */
const getWeekStart = (locale: string): CalendarProps["weekStartsOn"] => {
	try {
		const info = new Intl.Locale(locale) as Intl.Locale & {
			getWeekInfo?: () => { firstDay: number };
			weekInfo?: { firstDay: number };
		};
		const firstDay = (info.getWeekInfo?.() ?? info.weekInfo)?.firstDay;
		return firstDay ? ((firstDay % 7) as CalendarProps["weekStartsOn"]) : undefined;
	} catch {
		return undefined;
	}
};

export function Calendar({
	className,
	classNames,
	showOutsideDays = true,
	components,
	formatters,
	locale,
	weekStartsOn,
	...props
}: CalendarProps) {
	const uiLocale = useUILocale();
	// Without a date-fns `locale` the month and weekday names come from Intl in the UIProvider language
	const intlFormatters: CalendarProps["formatters"] = locale
		? undefined
		: {
				formatCaption: (month) =>
					new Intl.DateTimeFormat(uiLocale, { month: "long", year: "numeric" }).format(
						month
					),
				formatWeekdayName: (day) =>
					new Intl.DateTimeFormat(uiLocale, { weekday: "short" }).format(day)
			};
	const merged = Object.fromEntries(
		(Object.keys(defaultClassNames) as ClassKey[]).map((key) => [
			key,
			cn(defaultClassNames[key], classNames?.[key])
		])
	) as typeof defaultClassNames;

	return (
		<DayPicker
			data-slot="calendar"
			showOutsideDays={showOutsideDays}
			locale={locale}
			weekStartsOn={weekStartsOn ?? (locale ? undefined : getWeekStart(uiLocale))}
			formatters={{ ...intlFormatters, ...formatters }}
			className={cn("w-fit", className)}
			classNames={merged}
			components={{
				Chevron: ({ orientation, className: chevronClassName }) =>
					orientation === "left" ? (
						<ChevronLeftIcon
							className={cn("size-4 rtl:rotate-180", chevronClassName)}
							aria-hidden
						/>
					) : (
						<ChevronRightIcon
							className={cn("size-4 rtl:rotate-180", chevronClassName)}
							aria-hidden
						/>
					),
				...components
			}}
			{...props}
		/>
	);
}
