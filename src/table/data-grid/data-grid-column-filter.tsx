import type { Column } from "@tanstack/react-table";
import { Check, CirclePlus } from "lucide-react";
import * as React from "react";

import { cn } from "../../lib/cn";

import { Badge } from "../../components/badge";
import { Button } from "../../components/button";
import { Input } from "../../components/input";
import { useUIMessages } from "../../provider/ui-provider";
import { Popover, PopoverContent, PopoverTrigger } from "../../components/popover";
import { Separator } from "../../components/separator";

interface DataGridColumnFilterProps<TData, TValue> {
	column?: Column<TData, TValue>;
	title?: string;
	options: {
		label: string;
		value: string;
		icon?: React.ComponentType<{ className?: string }>;
	}[];
}

type ColumnFilterOption = {
	label: string;
	value: string;
	icon?: React.ComponentType<{ className?: string }>;
};

/** Searchable checklist inside the filter popover. */
function ColumnFilterList({
	title,
	options,
	selectedValues,
	facets,
	onChange
}: {
	title?: string;
	options: ColumnFilterOption[];
	selectedValues: Set<string>;
	facets?: Map<any, number>;
	onChange: (values: string[]) => void;
}) {
	const messages = useUIMessages();
	const [query, setQuery] = React.useState("");
	const visible = options.filter((option) =>
		option.label.toLowerCase().includes(query.trim().toLowerCase())
	);

	const toggle = (value: string) => {
		const next = new Set(selectedValues);
		if (next.has(value)) next.delete(value);
		else next.add(value);
		onChange(Array.from(next));
	};

	return (
		<div className="flex flex-col">
			<div className="border-b p-2">
				<Input
					value={query}
					onChange={(event) => setQuery(event.target.value)}
					placeholder={title ?? messages.search}
					className="h-8"
				/>
			</div>
			<ul
				role="listbox"
				aria-multiselectable
				className="scrollbar-thin max-h-64 overflow-y-auto p-1"
			>
				{visible.length === 0 ? (
					<li className="py-6 text-center text-sm text-muted-foreground">
						{messages.noResults}
					</li>
				) : (
					visible.map((option) => {
						const isSelected = selectedValues.has(option.value);
						return (
							<li key={option.value}>
								<button
									type="button"
									role="option"
									aria-selected={isSelected}
									onClick={() => toggle(option.value)}
									className="flex w-full cursor-pointer items-center gap-2 rounded-sm px-2 py-1.5 text-left text-sm outline-none hover:bg-accent focus-visible:bg-accent pointer-coarse:py-2.5"
								>
									<span
										className={cn(
											"flex size-4 items-center justify-center rounded-sm border border-primary",
											isSelected
												? "bg-primary text-primary-foreground"
												: "opacity-50 [&_svg]:invisible"
										)}
									>
										<Check className="size-3.5" />
									</span>
									{option.icon ? (
										<option.icon className="size-4 text-muted-foreground" />
									) : null}
									<span className="flex-1">{option.label}</span>
									{facets?.get(option.value) ? (
										<span className="font-mono text-xs text-muted-foreground">
											{facets.get(option.value)}
										</span>
									) : null}
								</button>
							</li>
						);
					})
				)}
			</ul>
			{selectedValues.size > 0 ? (
				<div className="border-t p-1">
					<button
						type="button"
						onClick={() => onChange([])}
						className="w-full cursor-pointer rounded-sm px-2 py-1.5 text-center text-sm hover:bg-accent"
					>
						{messages.clearFilters}
					</button>
				</div>
			) : null}
		</div>
	);
}

/** Faceted column filter: searchable checklist with counts in a popover. */
function DataGridColumnFilter<TData, TValue>({
	column,
	title,
	options
}: DataGridColumnFilterProps<TData, TValue>) {
	const facets = column?.getFacetedUniqueValues();
	const selectedValues = new Set(column?.getFilterValue() as string[]);

	return (
		<Popover>
			<PopoverTrigger render={<Button variant="outline" size="sm" />}>
				<CirclePlus className="size-4" />
				{title}
				{selectedValues?.size > 0 && (
					<>
						<Separator orientation="vertical" className="mx-2 h-4" />
						<Badge variant="secondary" className="rounded-sm px-1 font-normal lg:hidden">
							{selectedValues.size}
						</Badge>
						<div className="hidden space-x-1 lg:flex">
							{selectedValues.size > 2 ? (
								<Badge variant="secondary" className="rounded-sm px-1 font-normal">
									{selectedValues.size}
								</Badge>
							) : (
								options
									.filter((option) => selectedValues.has(option.value))
									.map((option) => (
										<Badge
											variant="secondary"
											key={option.value}
											className="rounded-sm px-1 font-normal"
										>
											{option.label}
										</Badge>
									))
							)}
						</div>
					</>
				)}
			</PopoverTrigger>
			<PopoverContent className="w-56 p-0" align="start">
				<ColumnFilterList
					title={title}
					options={options}
					selectedValues={selectedValues}
					facets={facets}
					onChange={(values) =>
						column?.setFilterValue(values.length ? values : undefined)
					}
				/>
			</PopoverContent>
		</Popover>
	);
}

export { DataGridColumnFilter, type DataGridColumnFilterProps };
