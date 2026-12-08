import type { ReactNode } from "react";

import { Badge } from "../components/badge";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle
} from "../components/card";
import { cn } from "../lib/cn";

export type ChartCardProps = {
	title: ReactNode;
	/** How the data is computed / what can't be summed */
	hint?: ReactNode;
	badge?: ReactNode;
	/** Header controls (period tabs, selects); wrap under the title on narrow cards */
	actions?: ReactNode;
	children: ReactNode;
	className?: string;
};

/** Card frame for a chart: title, badge, hint and header actions. */
export function ChartCard({
	title,
	hint,
	badge,
	actions,
	children,
	className
}: ChartCardProps) {
	return (
		<Card data-slot="chart-card" className={cn("min-w-0", className)}>
			<CardHeader>
				{/* min-w-0: scrollable tabs in actions must not stretch the header wider than the card */}
				<div className="flex min-w-0 flex-wrap items-center justify-between gap-3">
					<div className="flex min-w-0 flex-wrap items-center gap-2">
						<CardTitle>{title}</CardTitle>
						{badge ? (
							<Badge size="sm" variant="secondary">
								{badge}
							</Badge>
						) : null}
					</div>
					{actions}
				</div>
				{hint ? <CardDescription>{hint}</CardDescription> : null}
			</CardHeader>
			<CardContent className="min-w-0">{children}</CardContent>
		</Card>
	);
}

export type ChartTooltipRowProps = {
	label: ReactNode;
	value: ReactNode;
	color?: string;
};

/** Tooltip row: label (with a color swatch) on the left, value on the right. */
export function ChartTooltipRow({ label, value, color }: ChartTooltipRowProps) {
	return (
		<div className="flex w-full items-center justify-between gap-4">
			<span className="flex items-center gap-1.5 text-muted-foreground">
				{color ? (
					<span
						aria-hidden
						className="size-2.5 shrink-0 rounded-xs"
						style={{ background: color }}
					/>
				) : null}
				{label}
			</span>
			<span className="font-medium tabular-nums text-foreground">{value}</span>
		</div>
	);
}
