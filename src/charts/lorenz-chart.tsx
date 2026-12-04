import { CartesianGrid, Line, LineChart, ReferenceLine, XAxis, YAxis } from "recharts";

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

export type LorenzPoint = { entitiesShare: number; valueShare: number };
export type LorenzLine = {
	key: string;
	label: string;
	color: string;
	points: LorenzPoint[];
};

export type LorenzChartProps = {
	lines: LorenzLine[];
	/** X axis title; defaults to `messages.lorenzEntities` */
	xLabel?: string;
	className?: string;
};

const formatShare = (value: number) => `${Math.round(value * 100)}%`;

/** Lorenz curve(s) against the equality diagonal: how concentrated a value is. */
export function LorenzChart({ lines, xLabel, className }: LorenzChartProps) {
	const messages = useUIMessages();

	return (
		<ChartContainer
			className={cn("aspect-auto h-80 w-full", className)}
			// All lines share one dataKey: the legend looks labels up by line name
			config={Object.fromEntries(
				lines.map(({ label, color }) => [label, { label, color }])
			)}
		>
			<LineChart>
				<CartesianGrid />
				<XAxis
					type="number"
					dataKey="entitiesShare"
					domain={[0, 1]}
					tickFormatter={formatShare}
					tickLine={false}
					axisLine={false}
					tickMargin={8}
					label={{
						value: xLabel ?? messages.lorenzEntities,
						position: "insideBottom",
						offset: -4
					}}
					height={44}
				/>
				<YAxis
					type="number"
					domain={[0, 1]}
					tickFormatter={formatShare}
					tickLine={false}
					axisLine={false}
					width={48}
				/>
				<ReferenceLine
					segment={[
						{ x: 0, y: 0 },
						{ x: 1, y: 1 }
					]}
					stroke="var(--muted-foreground)"
					strokeDasharray="4 4"
				/>
				<ChartTooltip
					content={
						<ChartTooltipContent
							hideLabel
							formatter={(value, name, item) => (
								<ChartTooltipRow
									label={String(name)}
									color={item.color}
									value={formatShare(Number(value))}
								/>
							)}
						/>
					}
				/>
				{lines.length > 1 ? (
					<ChartLegend
						content={<ChartLegendContent nameKey="value" className="flex-wrap gap-y-1" />}
					/>
				) : null}
				{lines.map(({ key, label, color, points }) => (
					<Line
						key={key}
						data={points}
						name={label}
						dataKey="valueShare"
						stroke={color}
						strokeWidth={2}
						dot={false}
						isAnimationActive={false}
					/>
				))}
			</LineChart>
		</ChartContainer>
	);
}
