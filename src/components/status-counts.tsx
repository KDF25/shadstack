import type { ReactNode } from "react";

import { cn } from "../lib/cn";
import { useUILocale } from "../provider/ui-provider";
import type { BadgeVariantProps } from "../variants/badge";
import { Badge } from "./badge";

export type StatusCountItem = {
	value: string;
	label: ReactNode;
	count?: number;
	variant?: BadgeVariantProps["variant"];
};

export type StatusCountsProps = {
	items: StatusCountItem[];
	/** Number formatting language (BCP 47). Default — `UIProvider` locale */
	locale?: string;
	/** Makes badges clickable filters */
	onSelect?: (value: string) => void;
	/** Highlighted (active filter) value */
	selected?: string;
	className?: string;
};

/** Status badges with counts, usually above a table. Wraps on narrow screens. */
export function StatusCounts({
	items,
	locale: localeProp,
	onSelect,
	selected,
	className
}: StatusCountsProps) {
	const uiLocale = useUILocale();
	const locale = localeProp ?? uiLocale;
	return (
		<ul className={cn("flex flex-wrap gap-2", className)}>
			{items.map((item) => {
				const content = (
					<>
						{item.label}
						<span className="min-w-7 rounded-sm bg-background/80 px-1.5 py-0.5 text-center text-xs font-semibold text-foreground tabular-nums">
							{(item.count ?? 0).toLocaleString(locale)}
						</span>
					</>
				);
				const badgeClassName = cn(
					"gap-2 py-1 pr-1 text-sm",
					selected === item.value && "ring-2 ring-ring/50"
				);
				return (
					<li key={item.value}>
						{onSelect ? (
							<Badge
								variant={item.variant ?? "secondary"}
								className={cn(badgeClassName, "cursor-pointer")}
								render={
									<button
										type="button"
										aria-pressed={selected === item.value}
										onClick={() => onSelect(item.value)}
									/>
								}
							>
								{content}
							</Badge>
						) : (
							<Badge variant={item.variant ?? "secondary"} className={badgeClassName}>
								{content}
							</Badge>
						)}
					</li>
				);
			})}
		</ul>
	);
}
