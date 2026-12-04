import { Area, Bar, CartesianGrid, ComposedChart, Line, XAxis, YAxis } from "recharts";

import { cn } from "../lib/cn";
import { useUILocale } from "../provider/ui-provider";
import {
	ChartContainer,
	ChartLegend,
	ChartLegendContent,
	ChartTooltip,
	ChartTooltipContent
} from "./chart";
import { ChartTooltipRow } from "./chart-card";
import { formatChartDayLabel, formatCompactNumber } from "./lib";

export type ChartSeries = {
	key: string;
	label: string;
	type: "area" | "bar" | "line";
	color: string;
	stackId?: string;
	yAxisId?: "left" | "right";
	dashed?: boolean;
	/** Line without stroke: dots only at non-empty values (e.g. anomalies) */
	marker?: boolean;
	format?: (value: number) => string;
};

export type SeriesChartProps<TRow extends object> = {
	/** Rows as is: series keys are row fields */
	data: TRow[];
	series: ChartSeries[];
	formatValue?: (value: number) => string;
	/** Left axis labels; compact number by default */
	formatAxis?: (value: number) => string;
	/** X field. Default "bucket" */
	xKey?: keyof TRow & string;
	formatX?: (value: string) => string;
	/** Labelled X values (e.g. the first hour of each day); otherwise thinned automatically */
	xTicks?: string[];
	/** "sign" — positive values up, negative down */
	stackOffset?: "sign";
	/** Compact axis numbers language (BCP 47). Default — `UIProvider` locale */
	locale?: string;
	className?: string;
};

const BAR_MAX_WIDTH = 40;
const AXIS_WIDTH = 64;
const BUCKET_KEY = "bucket";
const CATEGORY_LABEL_LENGTH = 16;
/** More series — the legend wraps on phones: the chart needs more height */
const WRAPPED_LEGEND_SERIES = 4;

/** Bars first: lines and areas are drawn on top */
const byDrawOrder = (a: ChartSeries, b: ChartSeries) =>
	Number(b.type === "bar") - Number(a.type === "bar");
const formatLabel = (value: string) => formatChartDayLabel(value) ?? value;
const formatCategory = (value: string) => {
	const label = formatLabel(value);
	return label.length > CATEGORY_LABEL_LENGTH
		? `${label.slice(0, CATEGORY_LABEL_LENGTH)}…`
		: label;
};

/**
 * Time series / category chart: any mix of area, bar and line series, stacks, a right axis,
 * dashed lines and marker-only series. Date axes are thinned, categories are truncated.
 */
export function SeriesChart<TRow extends object>({
	data,
	series,
	formatValue = String,
	formatAxis,
	xKey = BUCKET_KEY as keyof TRow & string,
	formatX,
	xTicks,
	stackOffset,
	locale: localeProp,
	className
}: SeriesChartProps<TRow>) {
	const uiLocale = useUILocale();
	const hasRightAxis = series.some(({ yAxisId }) => yAxisId === "right");
	const first = data[0];
	const isTimeAxis =
		xKey === BUCKET_KEY ||
		(first !== undefined && formatChartDayLabel(String(first[xKey])) !== null);
	const locale = localeProp ?? uiLocale;
	const formatTick = (value: number) => formatCompactNumber(value, locale);

	return (
		<ChartContainer
			className={cn(
				"aspect-auto h-72 w-full",
				series.length > WRAPPED_LEGEND_SERIES && "h-96 md:h-72",
				className
			)}
			config={Object.fromEntries(
				series.map(({ key, label, color }) => [key, { label, color }])
			)}
		>
			<ComposedChart data={data} stackOffset={stackOffset}>
				<CartesianGrid vertical={false} />
				<XAxis
					dataKey={xKey}
					tickLine={false}
					axisLine={false}
					tickMargin={8}
					ticks={xTicks}
					// Dates can be thinned, a category without a label is unreadable
					interval={isTimeAxis ? "preserveEnd" : 0}
					minTickGap={isTimeAxis ? 24 : 0}
					tickFormatter={formatX ?? (isTimeAxis ? formatLabel : formatCategory)}
				/>
				<YAxis
					yAxisId="left"
					width={AXIS_WIDTH}
					tickLine={false}
					axisLine={false}
					tickFormatter={formatAxis ?? formatTick}
				/>
				{hasRightAxis ? (
					<YAxis
						yAxisId="right"
						orientation="right"
						width={AXIS_WIDTH}
						tickLine={false}
						axisLine={false}
						tickFormatter={formatTick}
					/>
				) : null}
				<ChartTooltip
					content={
						<ChartTooltipContent
							labelFormatter={(label) =>
								label == null || label === ""
									? null
									: (formatChartDayLabel(String(label)) ??
										(formatX ?? formatLabel)(String(label)))
							}
							formatter={(value, name, item) => {
								const current = series.find(({ key }) => key === name);
								return (
									<ChartTooltipRow
										label={current?.label ?? String(name)}
										color={item.color}
										value={(current?.format ?? formatValue)(Number(value))}
									/>
								);
							}}
						/>
					}
				/>
				{series.length > 1 ? (
					<ChartLegend content={<ChartLegendContent className="flex-wrap gap-y-1" />} />
				) : null}
				{[...series]
					.sort(byDrawOrder)
					.map(({ key, type, color, stackId, yAxisId = "left", dashed, marker }) => {
						if (type === "bar") {
							return (
								<Bar
									key={key}
									dataKey={key}
									yAxisId={yAxisId}
									stackId={stackId}
									fill={color}
									radius={stackId ? 0 : [4, 4, 0, 0]}
									maxBarSize={BAR_MAX_WIDTH}
									isAnimationActive={false}
								/>
							);
						}
						if (type === "area") {
							return (
								<Area
									key={key}
									type="monotone"
									dataKey={key}
									yAxisId={yAxisId}
									stackId={stackId}
									stroke={color}
									strokeWidth={2}
									fill={color}
									fillOpacity={0.15}
									isAnimationActive={false}
								/>
							);
						}
						return (
							<Line
								key={key}
								type="monotone"
								dataKey={key}
								yAxisId={yAxisId}
								stroke={marker ? "none" : color}
								strokeWidth={2}
								strokeDasharray={dashed ? "4 4" : undefined}
								dot={marker ? { r: 4, fill: color, stroke: color } : false}
								isAnimationActive={false}
							/>
						);
					})}
			</ComposedChart>
		</ChartContainer>
	);
}
