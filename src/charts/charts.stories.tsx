import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";

import {
	BreakdownChart,
	ChartCard,
	Distribution,
	Funnel,
	getChartSeriesColor,
	Heatmap,
	KpiCard,
	LorenzChart,
	NormBandChart,
	Percentiles,
	RangeHistogram,
	SeriesChart
} from ".";

const meta = {
	title: "Charts/Analytics",
	parameters: { layout: "padded" }
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const days = Array.from({ length: 30 }, (_, index) => {
	const date = new Date(2026, 10, index + 1);
	const bucket = date.toISOString().slice(0, 10);
	return {
		bucket,
		orders: 40 + ((index * 17) % 35),
		revenue: 1200 + ((index * 131) % 900),
		refunds: (index * 7) % 6
	};
});
const money = (value: number) => `$${value.toLocaleString("en")}`;
const share = (value: number | null) =>
	value === null ? "—" : `${(value * 100).toFixed(1)}%`;

export const Kpis: Story = {
	render: function Render() {
		const [selected, setSelected] = useState("revenue");
		return (
			<div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
				<KpiCard
					label="Revenue"
					value="$48,210"
					change={{ value: 12.4, label: "+12.4%" }}
					sparkline={days.map((day) => ({
						label: day.bucket.slice(5),
						value: day.revenue
					}))}
					formatSparkline={money}
					selected={selected === "revenue"}
					onSelect={() => setSelected("revenue")}
				/>
				<KpiCard
					label="Orders"
					value="1,284"
					change={{ value: -3.1, label: "−3.1%" }}
					caption="new 812 · returning 472"
					selected={selected === "orders"}
					onSelect={() => setSelected("orders")}
				/>
				<KpiCard
					label="Refund rate"
					value="1.8%"
					change={{ value: 0.4, label: "+0.4 pp" }}
					invert
					hint="Share of refunded orders in the period"
				/>
				<KpiCard label="Active now" value="37" badges={["Live"]} />
			</div>
		);
	}
};

export const Series: Story = {
	render: () => (
		<ChartCard
			title="Orders and revenue"
			hint="Revenue on the right axis"
			badge="30 days"
		>
			<SeriesChart
				data={days}
				formatValue={(value) => value.toLocaleString("en")}
				series={[
					{ key: "orders", label: "Orders", type: "bar", color: getChartSeriesColor(0) },
					{
						key: "revenue",
						label: "Revenue",
						type: "line",
						color: getChartSeriesColor(1),
						yAxisId: "right",
						format: money
					},
					{
						key: "refunds",
						label: "Refunds",
						type: "area",
						color: getChartSeriesColor(7)
					}
				]}
			/>
		</ChartCard>
	)
};

export const Breakdown: Story = {
	render: () => (
		<div className="grid gap-4 lg:grid-cols-2">
			<ChartCard title="Traffic sources">
				<BreakdownChart
					items={[
						{ key: "search", label: "Search", value: 420 },
						{ key: "direct", label: "Direct", value: 260 },
						{ key: "social", label: "Social", value: 180 },
						{ key: "email", label: "Email", value: 90 }
					]}
				/>
			</ChartCard>
			<ChartCard title="Top cities">
				<BreakdownChart
					topN={7}
					items={Array.from({ length: 12 }, (_, index) => ({
						key: `c${index}`,
						label: `City ${index + 1}`,
						value: 300 - index * 20
					}))}
				/>
			</ChartCard>
		</div>
	)
};

export const FunnelAndPercentiles: Story = {
	render: () => (
		<div className="grid gap-4 lg:grid-cols-2">
			<ChartCard title="Checkout funnel">
				<Funnel
					withLoss
					formatShare={share}
					steps={[
						{ key: "view", label: "Viewed", count: 12000 },
						{ key: "cart", label: "Added to cart", count: 3100 },
						{ key: "checkout", label: "Checkout", count: 1400 },
						{ key: "paid", label: "Paid", count: 1020 }
					]}
				/>
			</ChartCard>
			<ChartCard title="Order value">
				<Percentiles
					data={{
						p10: 18,
						p25: 32,
						p50: 54,
						p75: 96,
						p90: 160,
						p95: 220,
						p99: 480,
						mean: 78
					}}
					formatValue={(value) => (value === null ? "—" : money(value))}
					caption="Among paid orders"
				/>
			</ChartCard>
		</div>
	)
};

export const HeatmapStory: Story = {
	name: "Heatmap",
	render: () => (
		<ChartCard title="Orders by hour">
			<Heatmap
				cells={Array.from({ length: 7 * 24 }, (_, index) => ({
					dayOfWeek: Math.floor(index / 24) + 1,
					hour: index % 24,
					count: Math.max(
						0,
						Math.round(20 * Math.sin(((index % 24) / 24) * Math.PI) + ((index * 13) % 7))
					)
				}))}
			/>
		</ChartCard>
	)
};

const lorenz = Array.from({ length: 11 }, (_, index) => ({
	entitiesShare: index / 10,
	valueShare: (index / 10) ** 2.4
}));

export const Concentration: Story = {
	render: () => (
		<div className="grid gap-4 lg:grid-cols-2">
			<ChartCard title="Lorenz curve">
				<LorenzChart
					lines={[
						{
							key: "rev",
							label: "Revenue",
							color: getChartSeriesColor(0),
							points: lorenz
						}
					]}
				/>
			</ChartCard>
			<ChartCard title="Weekly orders vs normal range">
				<NormBandChart
					points={Array.from({ length: 12 }, (_, index) => ({
						bucket: new Date(2026, 8, 1 + index * 7).toISOString().slice(0, 10),
						value: 100 + ((index * 23) % 40) - (index === 11 ? 50 : 0),
						p10: 90,
						p50: 115,
						p90: 140,
						status: index % 5 === 0 ? "warning" : index === 7 ? "alert" : "ok"
					}))}
				/>
			</ChartCard>
		</div>
	)
};

export const DistributionStory: Story = {
	name: "Distribution",
	render: () => (
		<ChartCard title="Revenue per customer">
			<Distribution
				formatValue={(value) => (value === null ? "—" : money(value))}
				formatCount={(value) => (value === null ? "—" : value.toLocaleString("en"))}
				formatShare={share}
				formatIndex={(value) => (value === null ? "—" : value.toFixed(2))}
				percentilesCaption="Among customers with orders"
				data={{
					population: { size: 4200, zeroCount: 1300, negativeCount: 0 },
					percentiles: {
						p10: 12,
						p25: 30,
						p50: 64,
						p75: 140,
						p90: 320,
						p95: 540,
						p99: 1800,
						mean: 120
					},
					ladder: [
						{
							lower: 0,
							upper: 0,
							count: 1300,
							shareOfPopulation: 0.31,
							shareOfNonzero: null,
							amount: 0,
							countAtOrAbove: 4200,
							shareAtOrAbove: 1
						},
						{
							lower: 1,
							upper: 100,
							count: 1700,
							shareOfPopulation: 0.4,
							shareOfNonzero: 0.59,
							amount: 72000,
							countAtOrAbove: 2900,
							shareAtOrAbove: 0.69
						},
						{
							lower: 100,
							upper: 500,
							count: 960,
							shareOfPopulation: 0.23,
							shareOfNonzero: 0.33,
							amount: 210000,
							countAtOrAbove: 1200,
							shareAtOrAbove: 0.29
						},
						{
							lower: 500,
							upper: null,
							count: 240,
							shareOfPopulation: 0.06,
							shareOfNonzero: 0.08,
							amount: 230000,
							countAtOrAbove: 240,
							shareAtOrAbove: 0.06
						}
					],
					concentration: {
						total: 512000,
						top1Share: 0.18,
						top5Share: 0.41,
						top10Share: 0.55,
						entitiesShareFor50: 0.08,
						entitiesShareFor80: 0.27,
						gini: 0.71,
						lorenz
					}
				}}
			/>
		</ChartCard>
	)
};

export const Histogram: Story = {
	render: () => (
		<div className="max-w-sm">
			<RangeHistogram
				min={0}
				max={2000}
				step={50}
				from={300}
				to={1400}
				format={money}
				countLabel="Items"
				buckets={Array.from({ length: 20 }, (_, index) => ({
					from: index * 100,
					to: (index + 1) * 100,
					count: Math.round(30 * Math.exp(-(((index - 7) / 4) ** 2))) + 2
				}))}
			/>
		</div>
	)
};
