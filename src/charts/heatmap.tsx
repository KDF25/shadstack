import { Tooltip, TooltipContent, TooltipTrigger } from "../components/tooltip";
import { cn } from "../lib/cn";
import { useUILocale } from "../provider/ui-provider";
import { getChartShareBackground } from "./lib";

export type HeatmapCell = {
	/** 1 — Monday … 7 — Sunday */
	dayOfWeek: number;
	hour: number;
	count: number;
};

export type HeatmapProps = {
	cells: HeatmapCell[];
	formatCount?: (value: number) => string;
	/** Override weekday labels (Monday first); default — short names in the `UIProvider` locale */
	dayLabels?: string[];
	className?: string;
};

/** Monday-first short weekday names via Intl (2024-01-01 is a Monday) */
const getWeekdayNames = (locale: string) => {
	const format = new Intl.DateTimeFormat(locale, { weekday: "short", timeZone: "UTC" });
	return Array.from({ length: 7 }, (_, index) =>
		format.format(new Date(Date.UTC(2024, 0, 1 + index)))
	);
};

const HOURS = Array.from({ length: 24 }, (_, hour) => hour);

/** Weekday × hour heatmap. Scrolls horizontally on narrow screens. */
export function Heatmap({
	cells,
	formatCount = String,
	dayLabels,
	className
}: HeatmapProps) {
	const locale = useUILocale();
	const days = dayLabels ?? getWeekdayNames(locale);
	const counts = new Map(
		cells.map(({ dayOfWeek, hour, count }) => [`${dayOfWeek}-${hour}`, count])
	);
	const max = Math.max(1, ...cells.map(({ count }) => count));

	return (
		<div data-slot="heatmap" className={cn("scrollbar-thin overflow-x-auto", className)}>
			<div className="grid min-w-2xl grid-cols-[2rem_repeat(24,minmax(0,1fr))] gap-0.5 text-xs">
				<span />
				{HOURS.map((hour) => (
					<span key={hour} className="text-center text-muted-foreground">
						{hour}
					</span>
				))}
				{days.map((day, dayIndex) => (
					<div key={day} className="contents">
						<span className="text-muted-foreground">{day}</span>
						{HOURS.map((hour) => {
							const count = counts.get(`${dayIndex + 1}-${hour}`) ?? 0;
							const label = `${day}, ${hour}:00 — ${formatCount(count)}`;
							return (
								<Tooltip key={hour}>
									<TooltipTrigger
										aria-label={label}
										className="aspect-square rounded-xs bg-muted"
										style={{
											background: getChartShareBackground(count / max, "var(--muted)", 90)
										}}
									/>
									<TooltipContent>{label}</TooltipContent>
								</Tooltip>
							);
						})}
					</div>
				))}
			</div>
		</div>
	);
}
