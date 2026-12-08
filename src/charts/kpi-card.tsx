import { ArrowDownIcon, ArrowUpIcon, InfoIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";

import { Badge } from "../components/badge";
import { Card, CardContent } from "../components/card";
import { Tooltip, TooltipContent, TooltipTrigger } from "../components/tooltip";
import { cn } from "../lib/cn";
import { ChartContainer, ChartTooltip } from "./chart";
import { getChartSeriesColor } from "./lib";

export type KpiSparklinePoint = {
	/** Point label: day "02.11", minute "14:58" */
	label: string;
	value: number;
};

export type KpiSparklineProps = {
	points: KpiSparklinePoint[];
	/** Value format on the axis and in the tooltip */
	formatValue?: (value: number) => string;
	/** Axes and grid (chart inside a card); without — a mini line */
	withAxes?: boolean;
	color?: string;
	className?: string;
};

const AXIS_TICK = { fontSize: 10 };
const MAX_TICKS = 7;
const EDGE_PADDING = 12;
const getTickInterval = (count: number) => Math.max(Math.ceil(count / MAX_TICKS) - 1, 0);

/**
 * Metric sparkline. Hidden from screen readers: the number next to it is the summary,
 * the hover tooltip is a mouse-only extra.
 */
export function KpiSparkline({
	points,
	formatValue = String,
	withAxes = false,
	color = getChartSeriesColor(0),
	className
}: KpiSparklineProps) {
	return (
		<div
			data-slot="kpi-sparkline"
			aria-hidden="true"
			className={cn(withAxes ? "h-24 w-full" : "h-8 w-full", className)}
		>
			<ChartContainer
				config={{ value: { label: "", color } }}
				className="aspect-auto h-full w-full"
			>
				<AreaChart
					data={points}
					margin={
						withAxes
							? { top: 4, right: 4, bottom: 0, left: 0 }
							: { top: 2, right: 0, bottom: 2, left: 0 }
					}
				>
					{withAxes ? <CartesianGrid vertical={false} strokeDasharray="3 3" /> : null}
					<XAxis
						dataKey="label"
						hide={!withAxes}
						tickLine={false}
						axisLine={false}
						tick={AXIS_TICK}
						interval={getTickInterval(points.length)}
						padding={{ left: EDGE_PADDING, right: EDGE_PADDING }}
					/>
					{/* From zero: a flat series of zeros sits at the bottom, not in the middle */}
					<YAxis
						hide={!withAxes}
						domain={[0, "auto"]}
						width={40}
						tickLine={false}
						axisLine={false}
						tick={AXIS_TICK}
						tickCount={3}
						tickFormatter={formatValue}
					/>
					<ChartTooltip
						cursor={{ strokeDasharray: "3 3" }}
						content={({ active, payload }) => {
							const point = payload?.[0]?.payload as KpiSparklinePoint | undefined;
							if (!active || !point) return null;
							return (
								<div className="rounded-md border bg-background px-2 py-1 text-xs font-medium tabular-nums shadow-md">
									{formatValue(point.value)}
								</div>
							);
						}}
					/>
					<Area
						type="monotone"
						dataKey="value"
						stroke="var(--color-value)"
						strokeWidth={1.5}
						fill="var(--color-value)"
						fillOpacity={0.15}
						activeDot={{ r: 3 }}
						isAnimationActive={false}
					/>
				</AreaChart>
			</ChartContainer>
		</div>
	);
}

export type KpiCardChange = {
	/** null — no base to compare with: only the label is shown */
	value: number | null;
	label: ReactNode;
	/** Badge tooltip: "vs previous period" */
	title?: string;
};

export type KpiCardProps = {
	label: ReactNode;
	value: ReactNode;
	/** Without it — no arrow (all-time metric, snapshot, comparison off) */
	change?: KpiCardChange;
	badges?: string[];
	hint?: string;
	/** Growth is bad (e.g. cancellation rate): colors flip */
	invert?: boolean;
	/** Note under the value: "new 100 · returning 150" */
	caption?: ReactNode;
	sparkline?: KpiSparklinePoint[];
	formatSparkline?: (value: number) => string;
	/** Selected (e.g. its series is on the chart) */
	selected?: boolean;
	/** Makes the card a toggle button with aria-pressed */
	onSelect?: () => void;
	className?: string;
};

const getChangeVariant = (value: number, invert: boolean) => {
	if (value === 0) return "secondary" as const;
	return value > 0 !== invert ? ("success" as const) : ("destructive" as const);
};

function KpiChange({ change, invert }: { change: KpiCardChange; invert: boolean }) {
	if (change.value === null) {
		return (
			<span className="text-sm text-muted-foreground" title={change.title}>
				{change.label}
			</span>
		);
	}
	return (
		<Badge
			size="sm"
			variant={getChangeVariant(change.value, invert)}
			title={change.title}
		>
			{change.value > 0 ? <ArrowUpIcon /> : null}
			{change.value < 0 ? <ArrowDownIcon /> : null}
			{change.label}
		</Badge>
	);
}

/** Metric card: value, change badge, caption, optional sparkline; can act as a toggle. */
export function KpiCard({
	label,
	value,
	change,
	badges,
	hint,
	invert = false,
	caption,
	sparkline,
	formatSparkline,
	selected = false,
	onSelect,
	className
}: KpiCardProps) {
	const body = (
		<>
			<span className="min-w-0 text-sm text-muted-foreground">{label}</span>
			{/* spans only: the body may live inside a button */}
			<span className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
				<span className="text-xl font-semibold wrap-anywhere">{value}</span>
				{change ? <KpiChange change={change} invert={invert} /> : null}
			</span>
			{caption ? <span className="text-xs text-muted-foreground">{caption}</span> : null}
			{sparkline ? (
				<KpiSparkline
					points={sparkline}
					formatValue={formatSparkline}
					withAxes
					className="mt-auto"
				/>
			) : null}
			{badges?.length ? (
				<span className="mt-auto flex flex-wrap items-center gap-1.5">
					{badges.map((badge) => (
						<Badge key={badge} size="sm" variant="secondary">
							{badge}
						</Badge>
					))}
				</span>
			) : null}
		</>
	);
	const bodyClassName = "flex h-full min-w-0 flex-1 flex-col gap-2";

	return (
		<Card
			data-slot="kpi-card"
			className={cn(
				"min-w-0",
				onSelect && "transition-shadow hover:shadow-md",
				selected && "ring-2 ring-primary",
				className
			)}
		>
			<CardContent className="flex h-full items-start gap-2">
				{onSelect ? (
					<button
						type="button"
						aria-pressed={selected}
						onClick={onSelect}
						className={cn(
							bodyClassName,
							"cursor-pointer rounded-md text-left outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
						)}
					>
						{body}
					</button>
				) : (
					<div className={bodyClassName}>{body}</div>
				)}
				{hint ? (
					<Tooltip>
						<TooltipTrigger aria-label={hint} className="shrink-0 text-muted-foreground">
							<InfoIcon className="size-4" />
						</TooltipTrigger>
						<TooltipContent className="max-w-xs">{hint}</TooltipContent>
					</Tooltip>
				) : null}
			</CardContent>
		</Card>
	);
}
