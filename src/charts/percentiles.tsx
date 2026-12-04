import { useUIMessages } from "../provider/ui-provider";

export type PercentilesData = {
	p10: number | null;
	p25: number | null;
	p50: number | null;
	p75: number | null;
	p90: number | null;
	p95: number | null;
	p99: number | null;
	mean: number | null;
};

export type PercentilesProps = {
	data: PercentilesData;
	formatValue?: (value: number | null) => string;
	/** What base it's computed on: "among paying users" */
	caption?: string;
};

const KEYS = ["p10", "p25", "p50", "p75", "p90", "p95", "p99"] as const;
const defaultFormat = (value: number | null) => (value === null ? "—" : String(value));

/** Percentile strip p10…p99 + mean. 2 → 4 → 8 columns by width. */
export function Percentiles({
	data,
	formatValue = defaultFormat,
	caption
}: PercentilesProps) {
	const messages = useUIMessages();

	return (
		<div data-slot="percentiles" className="@container/percentiles flex flex-col gap-3">
			<dl className="grid grid-cols-2 gap-3 @sm/percentiles:grid-cols-4 @2xl/percentiles:grid-cols-8">
				{KEYS.map((key) => (
					<div key={key} className="min-w-0">
						<dt className="text-xs text-muted-foreground uppercase">{key}</dt>
						<dd className="truncate font-medium tabular-nums">
							{formatValue(data[key])}
						</dd>
					</div>
				))}
				<div className="min-w-0">
					<dt className="text-xs text-muted-foreground">{messages.mean}</dt>
					<dd className="truncate font-medium tabular-nums">{formatValue(data.mean)}</dd>
				</div>
			</dl>
			{caption ? <p className="text-xs text-muted-foreground">{caption}</p> : null}
		</div>
	);
}
