import type { ComponentType } from "react";

import { cn } from "../lib/cn";
import { useUIMessages } from "../provider/ui-provider";
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger
} from "./accordion";
import { ActionButton } from "./action-button";
import { Checkbox } from "./checkbox";
import { Label } from "./label";
import { Skeleton } from "./skeleton";

export type FilterAccordionItem = {
	id: string;
	label: string;
	checked: boolean;
	/** Counter on the right (number of results) */
	count?: number;
};

export type FilterAccordionProps = {
	id: string;
	title: string;
	icon?: ComponentType<{ className?: string }>;
	items: FilterAccordionItem[];
	onChange: (id: string, checked: boolean) => void;
	isLoading?: boolean;
	/** There are more items — shows "Show more" */
	hasMore?: boolean;
	onLoadMore?: () => void;
	/** Visible rows before the list scrolls. Default — all */
	visibleCount?: number;
	/** Open on mount. Default `true` */
	defaultOpen?: boolean;
	className?: string;
};

/** Collapsible filter section with a checklist, counters, a skeleton and "show more" — for catalog sidebars. */
export function FilterAccordion({
	id,
	title,
	icon: Icon,
	items,
	onChange,
	isLoading,
	hasMore,
	onLoadMore,
	visibleCount,
	defaultOpen = true,
	className
}: FilterAccordionProps) {
	const messages = useUIMessages();
	const limit = visibleCount ?? items.length;
	const scrollable = items.length > limit || hasMore;

	return (
		<Accordion defaultValue={defaultOpen ? [id] : []} className={cn("w-full", className)}>
			<AccordionItem value={id} className="border-b-0">
				<AccordionTrigger className="py-2">
					<span className="flex items-center gap-2 font-semibold">
						{Icon ? <Icon className="size-5 text-primary" /> : null}
						{title}
					</span>
				</AccordionTrigger>
				<AccordionContent className="pb-2">
					<div
						className="scrollbar-thin overflow-y-auto overscroll-contain"
						style={scrollable ? { maxHeight: `${(limit + 1) * 36}px` } : undefined}
					>
						<div className="flex flex-col gap-3 pr-2">
							{isLoading && items.length === 0
								? Array.from({ length: 5 }, (_, index) => (
										<div key={index} className="flex items-center gap-2">
											<Skeleton className="size-4 rounded-sm" />
											<Skeleton className="h-4 w-32" />
											<Skeleton className="ml-auto h-4 w-8" />
										</div>
									))
								: items.map((item) => (
										<div
											key={item.id}
											className="flex items-center justify-between gap-2"
										>
											<Label
												htmlFor={`${id}-${item.id}`}
												className="cursor-pointer font-normal"
											>
												<Checkbox
													id={`${id}-${item.id}`}
													checked={item.checked}
													onCheckedChange={(checked) => onChange(item.id, checked)}
												/>
												{item.label}
											</Label>
											{item.count ? (
												<span className="text-xs text-muted-foreground tabular-nums">
													{item.count}
												</span>
											) : null}
										</div>
									))}
							{hasMore && !(isLoading && items.length === 0) ? (
								<ActionButton
									variant="link"
									size="sm"
									indicator="spinner"
									className="h-auto self-start p-0 text-xs text-muted-foreground"
									loading={isLoading}
									onClick={(event) => {
										event.stopPropagation();
										onLoadMore?.();
									}}
								>
									{messages.showMore}
								</ActionButton>
							) : null}
						</div>
					</div>
				</AccordionContent>
			</AccordionItem>
		</Accordion>
	);
}
