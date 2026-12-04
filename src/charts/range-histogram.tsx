import {
	type ComponentType,
	type ReactNode,
	type SVGProps,
	useEffect,
	useMemo,
	useState
} from "react";
import { Bar, BarChart, Cell } from "recharts";

import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger
} from "../components/accordion";
import { RangeFilter, type NumberRange } from "../components/range-filter";
import { Skeleton } from "../components/skeleton";
import { cn } from "../lib/cn";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "./chart";

export type HistogramBucket = {
	/** Bucket bounds */
	from: number;
	to: number;
	count: number;
};

export type RangeHistogramProps = {
	min: number;
	max: number;
	step?: number;
	from?: number;
	to?: number;
	/** Distribution of items over the range: buckets inside the selection are highlighted */
	buckets?: HistogramBucket[];
	isLoading?: boolean;
	/** Tooltip label for the bucket count. Default "" */
	countLabel?: string;
	/** Live value while dragging */
	onValueChange?: (value: NumberRange) => void;
	/** Committed value (drag end / input blur) */
	onChange?: (value: NumberRange) => void;
	format?: (value: number) => string;
	className?: string;
};

function HistogramSkeleton({ count }: { count: number }) {
	// Deterministic heights: no hydration mismatch
	return (
		<div className="flex h-24 w-full items-end gap-1 px-2" aria-hidden>
			{Array.from({ length: count }, (_, index) => (
				<Skeleton
					key={index}
					className="flex-1"
					style={{ height: `${20 + ((index * 37) % 70)}%` }}
				/>
			))}
		</div>
	);
}

/** Range filter with a histogram above it (price, duration, rating distributions). */
export function RangeHistogram({
	min,
	max,
	step = 1,
	from,
	to,
	buckets = [],
	isLoading,
	countLabel = "",
	onValueChange,
	onChange,
	format,
	className
}: RangeHistogramProps) {
	const [value, setValue] = useState<NumberRange>({ from: from ?? min, to: to ?? max });

	useEffect(() => {
		setValue({ from: from ?? min, to: to ?? max });
	}, [from, to, min, max]);

	const colors = useMemo(
		() =>
			buckets.map((bucket) =>
				bucket.from >= value.from && bucket.to <= value.to
					? "var(--primary)"
					: "var(--muted)"
			),
		[buckets, value]
	);
	const data = useMemo(
		() =>
			buckets.map((bucket) => ({
				...bucket,
				label: format
					? `${format(bucket.from)} – ${format(bucket.to)}`
					: `${bucket.from} – ${bucket.to}`
			})),
		[buckets, format]
	);

	return (
		<div data-slot="range-histogram" className={cn("flex flex-col gap-4", className)}>
			{isLoading ? (
				<HistogramSkeleton count={Math.min(Math.max(buckets.length, 20), 40)} />
			) : null}
			{!isLoading && data.length > 0 ? (
				<ChartContainer
					config={{ count: { label: countLabel, color: "var(--primary)" } }}
					className="aspect-auto h-24 w-full"
				>
					<BarChart
						accessibilityLayer
						data={data}
						margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
					>
						<ChartTooltip
							cursor={false}
							content={<ChartTooltipContent labelKey="label" nameKey="count" />}
						/>
						<Bar dataKey="count" radius={4} isAnimationActive={false}>
							{data.map((bucket, index) => (
								<Cell key={`${bucket.from}-${bucket.to}`} fill={colors[index]} />
							))}
						</Bar>
					</BarChart>
				</ChartContainer>
			) : null}
			<RangeFilter
				min={min}
				max={max}
				step={step}
				from={value.from}
				to={value.to}
				format={format}
				onValueChange={(next) => {
					setValue(next);
					onValueChange?.(next);
				}}
				onChange={(next) => {
					setValue(next);
					onChange?.(next);
				}}
			/>
		</div>
	);
}

export type AccordionRangeProps = RangeHistogramProps & {
	title: ReactNode;
	icon?: ComponentType<SVGProps<SVGSVGElement>>;
	defaultOpen?: boolean;
};

/** Collapsible filter section with RangeHistogram — for catalog sidebars. */
export function AccordionRange({
	title,
	icon: Icon,
	defaultOpen = true,
	className,
	...props
}: AccordionRangeProps) {
	return (
		<Accordion
			defaultValue={defaultOpen ? ["range"] : []}
			className={cn("w-full", className)}
		>
			<AccordionItem value="range" className="border-none">
				<AccordionTrigger className="py-2 hover:no-underline">
					<span className="flex items-center gap-2 font-semibold text-foreground">
						{Icon ? <Icon className="size-5 text-primary" /> : null}
						{title}
					</span>
				</AccordionTrigger>
				<AccordionContent>
					<div className="px-1 pb-2">
						<RangeHistogram {...props} />
					</div>
				</AccordionContent>
			</AccordionItem>
		</Accordion>
	);
}
