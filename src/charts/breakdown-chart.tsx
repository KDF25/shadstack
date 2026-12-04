import {
	Bar,
	BarChart,
	CartesianGrid,
	Cell,
	Pie,
	PieChart,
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
import { getChartSeriesColor } from "./lib";

export type BreakdownItem = { key: string; label: string; value: number };

export type BreakdownChartProps = {
	items: BreakdownItem[];
	formatValue?: (value: number) => string;
	/** Show the first N, sum the rest into "Other" */
	topN?: number;
	/** Up to this many parts — donut, more — horizontal bars. Default 6 */
	donutMaxParts?: number;
	className?: string;
};

const OTHER_KEY = "__other";
const OTHER_COLOR = "var(--muted-foreground)";
const BAR_COLOR = "var(--series-1)";

const collapseTail = (
	items: BreakdownItem[],
	topN: number | undefined,
	otherLabel: string
) => {
	if (!topN || items.length <= topN) return items;
	const sorted = [...items].sort((a, b) => b.value - a.value);
	const tail = sorted.slice(topN);
	return [
		...sorted.slice(0, topN),
		{
			key: OTHER_KEY,
			label: otherLabel,
			value: tail.reduce((sum, { value }) => sum + value, 0)
		}
	];
};

/** Share breakdown: a donut for a few parts, horizontal bars for many. */
export function BreakdownChart({
	items,
	formatValue = String,
	topN,
	donutMaxParts = 6,
	className
}: BreakdownChartProps) {
	const messages = useUIMessages();
	const collapsed = collapseTail(items, topN, messages.chartOther);
	const isDonut = collapsed.length <= donutMaxParts;
	// Bars are labelled on the axis: only "Other" and donut slices need distinct colors
	const parts = collapsed.map((item) => ({
		...item,
		fill:
			item.key === OTHER_KEY
				? OTHER_COLOR
				: isDonut
					? getChartSeriesColor(items.findIndex(({ key }) => key === item.key))
					: BAR_COLOR
	}));
	const config = Object.fromEntries(
		parts.map(({ key, label, fill }) => [key, { label, color: fill }])
	);

	if (isDonut) {
		return (
			<ChartContainer
				className={cn("aspect-auto h-72 w-full", className)}
				config={config}
			>
				<PieChart>
					<ChartTooltip
						content={
							<ChartTooltipContent
								hideLabel
								nameKey="key"
								formatter={(value, _name, item) => (
									<ChartTooltipRow
										label={String(item.payload.label)}
										color={item.payload.fill}
										value={formatValue(Number(value))}
									/>
								)}
							/>
						}
					/>
					<Pie
						data={parts}
						dataKey="value"
						nameKey="key"
						innerRadius="60%"
						outerRadius="85%"
						paddingAngle={1}
						stroke="var(--card)"
						strokeWidth={2}
						isAnimationActive={false}
					/>
					<ChartLegend
						content={<ChartLegendContent nameKey="key" className="flex-wrap gap-y-1" />}
					/>
				</PieChart>
			</ChartContainer>
		);
	}

	return (
		<ChartContainer
			className={cn("aspect-auto w-full", className)}
			style={{ height: `${Math.max(parts.length * 32, 160)}px` }}
			config={config}
		>
			<BarChart data={parts} layout="vertical" margin={{ left: 8, right: 16 }}>
				<CartesianGrid horizontal={false} />
				<XAxis type="number" tickLine={false} axisLine={false} />
				<YAxis
					type="category"
					dataKey="label"
					width={160}
					tickLine={false}
					axisLine={false}
				/>
				<ChartTooltip
					content={
						<ChartTooltipContent
							hideLabel
							formatter={(value, _name, item) => (
								<ChartTooltipRow
									label={String(item.payload.label)}
									value={formatValue(Number(value))}
								/>
							)}
						/>
					}
				/>
				<Bar dataKey="value" radius={[0, 4, 4, 0]} isAnimationActive={false}>
					{parts.map(({ key, fill }) => (
						<Cell key={key} fill={fill} />
					))}
				</Bar>
			</BarChart>
		</ChartContainer>
	);
}
