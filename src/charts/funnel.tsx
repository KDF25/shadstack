import { useUIMessages } from "../provider/ui-provider";

export type FunnelStep = { key: string; label: string; count: number };

export type FunnelProps = {
	steps: FunnelStep[];
	formatCount?: (value: number) => string;
	formatShare?: (value: number | null) => string;
	/** Also show the loss to the previous step in units: "−80" */
	withLoss?: boolean;
	className?: string;
};

const getShare = (value: number, base: number | undefined) =>
	base ? value / base : null;
const defaultShare = (value: number | null) =>
	value === null ? "—" : `${Math.round(value * 100)}%`;

/** Conversion funnel: bars relative to the first step, share of first and previous step. */
export function Funnel({
	steps,
	formatCount = String,
	formatShare = defaultShare,
	withLoss = false,
	className
}: FunnelProps) {
	const messages = useUIMessages();
	const firstCount = steps[0]?.count;

	return (
		<ol data-slot="funnel" className={className ?? "flex flex-col gap-3"}>
			{steps.map(({ key, label, count }, index) => {
				const fromFirst = getShare(count, firstCount);
				const previous = steps[index - 1];
				return (
					<li key={key} className="flex flex-col gap-1">
						<div className="flex flex-wrap items-baseline justify-between gap-x-3 text-sm">
							<span className="min-w-0">{label}</span>
							<span className="font-medium tabular-nums">{formatCount(count)}</span>
						</div>
						<div className="h-2 overflow-hidden rounded-xs bg-muted">
							<div
								className="h-full rounded-xs bg-primary"
								style={{ width: `${(fromFirst ?? 0) * 100}%` }}
							/>
						</div>
						{previous ? (
							<p className="text-xs text-muted-foreground">
								{formatShare(fromFirst)} {messages.funnelFromFirst} ·{" "}
								{formatShare(getShare(count, previous.count))}{" "}
								{messages.funnelFromPrevious}
								{withLoss
									? ` · −${formatCount(Math.max(previous.count - count, 0))}`
									: null}
							</p>
						) : null}
					</li>
				);
			})}
		</ol>
	);
}
