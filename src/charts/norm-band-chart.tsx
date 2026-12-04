import {
	Area,
	CartesianGrid,
	ComposedChart,
	Line,
	ReferenceLine,
	XAxis,
	YAxis
} from "recharts";

import { cn } from "../lib/cn";
import { useUIMessages } from "../provider/ui-provider";
import {
	ChartContainer,
	ChartLegend,
	ChartLegendContent,
	ChartTooltip,
	ChartTooltipContent
} from "./chart";
import { ChartTooltipRow } from "./chart-card";
import { formatChartDayLabel } from "./lib";

export type NormBandStatus = "ok" | "warning" | "alert";

export type NormBandPoint = {
	bucket: string;
	value: number;
	p10: number | null;
	p50: number | null;
	p90: number | null;
	/** Point color; null — not enough history */
	status: NormBandStatus | null;
};

export type NormBandChartProps = {
	points: NormBandPoint[];
	formatValue?: (value: number) => string;
	/** The last point is an unfinished period: dashed and without status color. Default true */
	lastIsPartial?: boolean;
	className?: string;
};

const STATUS_COLORS: Record<NormBandStatus, string> = {
	ok: "var(--success)",
	warning: "var(--warning)",
	alert: "var(--destructive)"
};
const VALUE_COLOR = "var(--series-1)";
const BAND_COLOR = "var(--series-3)";

type DotProps = {
	cx?: number | null;
	cy?: number | null;
	index?: number;
	payload?: { status: NormBandStatus | null };
};

const buildDot =
	(partialIndex: number) =>
	({ cx, cy, index, payload }: DotProps) => {
		// A missing value has cy = null: without the check the dot jumps to the top
		if (cx == null || cy == null) return <g key={index} />;
		return (
			<circle
				key={index}
				cx={cx}
				cy={cy}
				r={4}
				stroke="var(--card)"
				strokeWidth={2}
				fill={
					index === partialIndex
						? "var(--muted-foreground)"
						: payload?.status
							? STATUS_COLORS[payload.status]
							: VALUE_COLOR
				}
			/>
		);
	};

/** Metric against its normal band (p10–p90) and median, with per-point status colors. */
export function NormBandChart({
	points,
	formatValue = String,
	lastIsPartial = true,
	className
}: NormBandChartProps) {
	const messages = useUIMessages();
	const lastIndex = points.length - 1;
	const partialIndex = lastIsPartial ? lastIndex : -1;
	const median = [...points].reverse().find(({ p50 }) => p50 !== null)?.p50 ?? null;
	const data = points.map((point, index) => ({
		...point,
		band: point.p10 === null || point.p90 === null ? null : [point.p10, point.p90],
		// The solid line stops before the unfinished period
		solid: !lastIsPartial || index < lastIndex ? point.value : null,
		tail: lastIsPartial && index >= lastIndex - 1 ? point.value : null
	}));

	return (
		<ChartContainer
			className={cn("aspect-auto h-72 w-full", className)}
			config={{
				band: { label: messages.chartNormBand, color: BAND_COLOR },
				solid: { label: messages.chartValue, color: VALUE_COLOR },
				...(lastIsPartial
					? { tail: { label: messages.chartUnfinished, color: VALUE_COLOR } }
					: {})
			}}
		>
			<ComposedChart data={data}>
				<CartesianGrid vertical={false} />
				<XAxis
					dataKey="bucket"
					tickLine={false}
					axisLine={false}
					tickMargin={8}
					minTickGap={24}
					tickFormatter={(value: string) => formatChartDayLabel(value) ?? value}
				/>
				<YAxis width={64} tickLine={false} axisLine={false} />
				<ChartTooltip
					content={
						<ChartTooltipContent
							formatter={(value, name, item) =>
								name === "band" ? (
									<ChartTooltipRow
										label={messages.chartNormBand}
										color={BAND_COLOR}
										value={(value as unknown as number[]).map(formatValue).join(" – ")}
									/>
								) : (
									<ChartTooltipRow
										label={
											name === "tail" ? messages.chartUnfinished : messages.chartValue
										}
										color={item.color}
										value={formatValue(Number(value))}
									/>
								)
							}
						/>
					}
				/>
				<ChartLegend content={<ChartLegendContent className="flex-wrap gap-y-1" />} />
				<Area
					dataKey="band"
					stroke="none"
					fill={BAND_COLOR}
					fillOpacity={0.15}
					connectNulls={false}
					isAnimationActive={false}
				/>
				{median === null ? null : (
					<ReferenceLine
						y={median}
						stroke="var(--muted-foreground)"
						strokeDasharray="2 4"
					/>
				)}
				<Line
					dataKey="solid"
					type="monotone"
					stroke={VALUE_COLOR}
					strokeWidth={2}
					dot={buildDot(partialIndex)}
					isAnimationActive={false}
				/>
				{lastIsPartial ? (
					<Line
						dataKey="tail"
						type="monotone"
						stroke={VALUE_COLOR}
						strokeWidth={2}
						strokeDasharray="4 4"
						dot={buildDot(partialIndex)}
						isAnimationActive={false}
					/>
				) : null}
			</ComposedChart>
		</ChartContainer>
	);
}
