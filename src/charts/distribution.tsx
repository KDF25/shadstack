import { useState } from "react";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";

import {
	OptionTabs,
	OptionTabsContent,
	OptionTabsList,
	OptionTabsTrigger
} from "../components/option-tabs";
import { useUIMessages } from "../provider/ui-provider";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "./chart";
import { ChartTooltipRow } from "./chart-card";
import { LorenzChart, type LorenzPoint } from "./lorenz-chart";
import { Percentiles, type PercentilesData } from "./percentiles";

export type DistributionStep = {
	/** null — the "below zero" bucket */
	lower: number | null;
	/** null — open upper bound */
	upper: number | null;
	count: number;
	shareOfPopulation: number | null;
	shareOfNonzero: number | null;
	amount: number;
	countAtOrAbove: number;
	shareAtOrAbove: number | null;
};

export type DistributionConcentration = {
	total: number;
	top1Share: number | null;
	top5Share: number | null;
	top10Share: number | null;
	entitiesShareFor50: number | null;
	entitiesShareFor80: number | null;
	gini: number | null;
	lorenz: LorenzPoint[];
};

export type DistributionData = {
	population: { size: number; zeroCount: number; negativeCount: number };
	percentiles: PercentilesData;
	ladder: DistributionStep[];
	concentration: DistributionConcentration;
};

export type DistributionFormatters = {
	/** Measure value: money or units */
	formatValue: (value: number | null) => string;
	formatCount: (value: number | null) => string;
	formatShare: (value: number | null) => string;
	/** Gini index */
	formatIndex: (value: number | null) => string;
};

export type DistributionProps = DistributionFormatters & {
	data: DistributionData;
	/** Percentiles base: "whole population", "non-zero only" */
	percentilesCaption?: string;
	defaultTab?: "ladder" | "percentiles" | "concentration";
};

type StatProps = { label: string; value: string };

function Stat({ label, value }: StatProps) {
	return (
		<div className="min-w-0">
			<dt className="text-xs text-muted-foreground">{label}</dt>
			<dd className="truncate font-medium tabular-nums">{value}</dd>
		</div>
	);
}

/**
 * Value distribution report in three tabs: bucket ladder (chart + table), percentiles,
 * concentration (Gini, top shares, Lorenz curve).
 */
export function Distribution({
	data,
	percentilesCaption,
	defaultTab = "ladder",
	...formatters
}: DistributionProps) {
	const messages = useUIMessages();
	const [tab, setTab] = useState<string>(defaultTab);
	const { population, percentiles, ladder, concentration } = data;
	const { formatValue, formatCount, formatShare, formatIndex } = formatters;

	const getStepLabel = ({ lower, upper }: DistributionStep) => {
		if (lower === null) return messages.distributionBelow;
		if (lower === 0 && upper === 0) return messages.distributionZero;
		return upper === null
			? `≥ ${formatValue(lower)}`
			: `${formatValue(lower)} – ${formatValue(upper)}`;
	};
	const rows = ladder.map((step) => ({ ...step, label: getStepLabel(step) }));

	const tabs = [
		{ value: "ladder", label: messages.distributionLadder },
		{ value: "percentiles", label: messages.distributionPercentiles },
		{ value: "concentration", label: messages.distributionConcentration }
	];
	const columns: { label: string; render: (row: (typeof rows)[number]) => string }[] = [
		{ label: messages.distributionStep, render: (row) => row.label },
		{ label: messages.distributionCount, render: (row) => formatCount(row.count) },
		{
			label: messages.distributionShareOfPopulation,
			render: (row) => formatShare(row.shareOfPopulation)
		},
		{
			label: messages.distributionShareOfNonzero,
			render: (row) => formatShare(row.shareOfNonzero)
		},
		{
			label: messages.distributionAtOrAbove,
			render: (row) => formatShare(row.shareAtOrAbove)
		},
		{ label: messages.distributionAmount, render: (row) => formatValue(row.amount) }
	];

	return (
		<OptionTabs value={tab} onValueChange={(value) => setTab(String(value))}>
			<div data-slot="distribution" className="flex flex-col gap-4">
				<OptionTabsList stretch>
					{tabs.map(({ value, label }) => (
						<OptionTabsTrigger key={value} value={value}>
							{label}
						</OptionTabsTrigger>
					))}
				</OptionTabsList>

				<dl className="flex flex-wrap gap-x-6 gap-y-1 text-sm">
					<div className="flex gap-1.5">
						<dt className="text-muted-foreground">{messages.distributionPopulation}:</dt>
						<dd className="font-medium">{formatCount(population.size)}</dd>
					</div>
					<div className="flex gap-1.5">
						<dt className="text-muted-foreground">{messages.distributionZeroCount}:</dt>
						<dd className="font-medium">{formatCount(population.zeroCount)}</dd>
					</div>
					{population.negativeCount > 0 ? (
						<div className="flex gap-1.5">
							<dt className="text-muted-foreground">
								{messages.distributionNegativeCount}:
							</dt>
							<dd className="font-medium">{formatCount(population.negativeCount)}</dd>
						</div>
					) : null}
				</dl>

				<OptionTabsContent value="ladder">
					<div className="flex flex-col gap-4">
						<ChartContainer
							className="aspect-auto h-64 w-full"
							config={{
								count: { label: messages.distributionCount, color: "var(--series-1)" }
							}}
						>
							<BarChart data={rows} layout="vertical" margin={{ left: 8, right: 16 }}>
								<CartesianGrid horizontal={false} />
								<XAxis type="number" tickLine={false} axisLine={false} />
								<YAxis
									type="category"
									dataKey="label"
									width={140}
									tickLine={false}
									axisLine={false}
								/>
								<ChartTooltip
									content={
										<ChartTooltipContent
											formatter={(value) => (
												<ChartTooltipRow
													label={messages.distributionCount}
													value={formatCount(Number(value))}
												/>
											)}
										/>
									}
								/>
								<Bar
									dataKey="count"
									fill="var(--series-1)"
									radius={[0, 4, 4, 0]}
									isAnimationActive={false}
								/>
							</BarChart>
						</ChartContainer>
						<div className="scrollbar-thin overflow-x-auto rounded-lg border">
							<table className="w-full min-w-xl text-sm">
								<thead className="bg-muted/40 text-left text-muted-foreground">
									<tr>
										{columns.map(({ label }) => (
											<th key={label} className="px-3 py-2 font-medium">
												{label}
											</th>
										))}
									</tr>
								</thead>
								<tbody>
									{rows.map((row) => (
										<tr key={row.label} className="border-t">
											{columns.map(({ label, render }) => (
												<td key={label} className="px-3 py-2 tabular-nums">
													{render(row)}
												</td>
											))}
										</tr>
									))}
								</tbody>
							</table>
						</div>
					</div>
				</OptionTabsContent>

				<OptionTabsContent value="percentiles">
					<Percentiles
						data={percentiles}
						formatValue={formatValue}
						caption={percentilesCaption}
					/>
				</OptionTabsContent>

				<OptionTabsContent value="concentration">
					<div className="@container/concentration flex flex-col gap-4">
						<dl className="grid grid-cols-2 gap-3 @sm/concentration:grid-cols-4 @3xl/concentration:grid-cols-7">
							<Stat
								label={messages.distributionGini}
								value={formatIndex(concentration.gini)}
							/>
							<Stat
								label={messages.distributionTop1}
								value={formatShare(concentration.top1Share)}
							/>
							<Stat
								label={messages.distributionTop5}
								value={formatShare(concentration.top5Share)}
							/>
							<Stat
								label={messages.distributionTop10}
								value={formatShare(concentration.top10Share)}
							/>
							<Stat
								label={messages.distributionFor50}
								value={formatShare(concentration.entitiesShareFor50)}
							/>
							<Stat
								label={messages.distributionFor80}
								value={formatShare(concentration.entitiesShareFor80)}
							/>
							<Stat
								label={messages.distributionTotal}
								value={formatValue(concentration.total)}
							/>
						</dl>
						<LorenzChart
							lines={[
								{
									key: "lorenz",
									label: messages.distributionConcentration,
									color: "var(--series-1)",
									points: concentration.lorenz
								}
							]}
						/>
						{population.negativeCount > 0 ? (
							<p className="text-xs text-muted-foreground">
								{messages.distributionNegativeNote}
							</p>
						) : null}
					</div>
				</OptionTabsContent>
			</div>
		</OptionTabs>
	);
}
