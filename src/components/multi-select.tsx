import { XIcon } from "lucide-react";
import { type ReactNode, useEffect, useMemo, useRef, useState } from "react";

import { cn } from "../lib/cn";
import { formatMessage } from "../lib/format-message";
import { useUIMessages } from "../provider/ui-provider";
import type { BadgeVariantProps } from "../variants/badge";
import { badgeVariants } from "../variants/badge";
import {
	Combobox,
	ComboboxChip,
	ComboboxChips,
	ComboboxChipsInput,
	ComboboxCollection,
	ComboboxContent,
	ComboboxEmpty,
	ComboboxGroup,
	ComboboxGroupLabel,
	ComboboxInputGroup,
	ComboboxItem,
	ComboboxList,
	ComboboxStatus,
	ComboboxValue,
	comboboxFieldClassName
} from "./combobox";
import { Spinner } from "./spinner";

export type MultiSelectOption = {
	value: string;
	label: string;
	/** Can't be selected */
	disable?: boolean;
	/** Selected and can't be removed */
	fixed?: boolean;
	/** Any extra fields, e.g. the key used by `groupBy` */
	[key: string]: string | boolean | undefined;
};

/**
 * How selected items are shown:
 * `default` — chips inside the input; `counter` — "2 of 10 selected" in the input;
 * `badge` — the counter in the input and removable badges below it.
 */
export type MultiSelectDisplayMode = "default" | "counter" | "badge";

export type MultiSelectProps = {
	value?: MultiSelectOption[];
	defaultValue?: MultiSelectOption[];
	onChange?: (value: MultiSelectOption[]) => void;
	/** Options for local filtering. With `onSearch` — initial options before the first search */
	options?: MultiSelectOption[];
	/** Server search; results replace the list. Debounced by `delay` */
	onSearch?: (query: string) => Promise<MultiSelectOption[]>;
	/** Debounce for `onSearch`, ms. Default `500` */
	delay?: number;
	/** Run `onSearch("")` when the input gets focus */
	triggerSearchOnFocus?: boolean;
	/** Allow creating an option from the typed text */
	creatable?: boolean;
	maxSelected?: number;
	onMaxSelected?: (max: number) => void;
	/** Group options by this option field */
	groupBy?: string;
	placeholder?: string;
	hidePlaceholderWhenSelected?: boolean;
	/** Overrides `messages.noResults` */
	emptyText?: ReactNode;
	hideClearAllButton?: boolean;
	/** Selected options leave the list (they are shown as chips). `false` — keep them with a check. Default `true` */
	hideSelected?: boolean;
	displayMode?: MultiSelectDisplayMode;
	/** Color of the selected-value badges. Default `secondary` */
	badgeVariant?: BadgeVariantProps["variant"];
	/** Size of the selected-value badges */
	badgeSize?: BadgeVariantProps["size"];
	disabled?: boolean;
	id?: string;
	name?: string;
	className?: string;
	"aria-invalid"?: boolean;
	"aria-describedby"?: string;
};

type Group = { value: string; items: MultiSelectOption[] };

const CREATE_KEY = "__create__";

function groupOptions(options: MultiSelectOption[], key: string): Group[] {
	const groups = new Map<string, MultiSelectOption[]>();
	for (const option of options) {
		const name = String(option[key] ?? "");
		groups.set(name, [...(groups.get(name) ?? []), option]);
	}
	return [...groups].map(([value, items]) => ({ value, items }));
}

/**
 * Multiple select with search: chips, keyboard removal (Backspace), local or server search,
 * creatable options, a limit, fixed options and grouping.
 */
export function MultiSelect({
	value: valueProp,
	defaultValue = [],
	onChange,
	options = [],
	onSearch,
	delay = 500,
	triggerSearchOnFocus = false,
	creatable = false,
	maxSelected,
	onMaxSelected,
	groupBy,
	placeholder,
	hidePlaceholderWhenSelected = false,
	emptyText,
	hideClearAllButton = false,
	hideSelected = true,
	displayMode = "default",
	badgeVariant = "secondary",
	badgeSize,
	disabled,
	id,
	name,
	className,
	...aria
}: MultiSelectProps) {
	const messages = useUIMessages();
	const [uncontrolled, setUncontrolled] = useState(defaultValue);
	const selected = valueProp ?? uncontrolled;
	const [query, setQuery] = useState("");
	const [searched, setSearched] = useState<MultiSelectOption[] | null>(null);
	const [isSearching, setIsSearching] = useState(false);
	const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
	const searchId = useRef(0);

	useEffect(() => () => clearTimeout(timer.current), []);

	const runSearch = (text: string) => {
		if (!onSearch) return;
		clearTimeout(timer.current);
		setIsSearching(true);
		timer.current = setTimeout(async () => {
			const current = ++searchId.current;
			try {
				const result = await onSearch(text);
				if (current === searchId.current) setSearched(result);
			} finally {
				if (current === searchId.current) setIsSearching(false);
			}
		}, delay);
	};

	const commit = (next: MultiSelectOption[]) => {
		// Fixed options always stay selected
		const fixed = selected.filter((option) => option.fixed);
		const merged = [
			...fixed,
			...next.filter((option) => !fixed.some((item) => item.value === option.value))
		];
		if (maxSelected !== undefined && merged.length > maxSelected) {
			onMaxSelected?.(maxSelected);
			return;
		}
		const cleaned = merged.map((option) =>
			option.value === CREATE_KEY ? { value: query.trim(), label: query.trim() } : option
		);
		if (valueProp === undefined) setUncontrolled(cleaned);
		onChange?.(cleaned);
		setQuery("");
	};

	const source = onSearch ? (searched ?? options) : options;
	const trimmed = query.trim();
	const canCreate =
		creatable &&
		trimmed !== "" &&
		![...source, ...selected].some(
			(option) => option.label.toLowerCase() === trimmed.toLowerCase()
		);
	const visible = hideSelected
		? source.filter((option) => !selected.some((item) => item.value === option.value))
		: source;
	const listItems = canCreate
		? [
				...visible,
				{ value: CREATE_KEY, label: trimmed, __creatable: true } as MultiSelectOption
			]
		: visible;
	const items = useMemo(
		() => (groupBy ? groupOptions(listItems, groupBy) : listItems),
		[listItems, groupBy]
	);

	const total = source.length;
	const counter = formatMessage(messages.selectedOf, {
		count: selected.length,
		total: Math.max(total, selected.length)
	});
	const showChipsInInput = displayMode === "default";
	const inputPlaceholder =
		displayMode === "default"
			? hidePlaceholderWhenSelected && selected.length > 0
				? ""
				: (placeholder ?? messages.search)
			: selected.length > 0
				? counter
				: (placeholder ?? messages.search);

	const renderItem = (option: MultiSelectOption) => (
		<ComboboxItem key={option.value} value={option} disabled={option.disable}>
			{option.value === CREATE_KEY ? `+ ${option.label}` : option.label}
		</ComboboxItem>
	);

	const removable = selected.filter((option) => !option.fixed);
	// A click on a badge removes it, the same as its cross
	const remove = (option: MultiSelectOption) => {
		if (disabled || option.fixed) return;
		commit(selected.filter((item) => item.value !== option.value));
	};

	return (
		<div className={cn("flex w-full flex-col gap-2", className)}>
			{displayMode === "badge" && selected.length > 0 ? (
				<div className="flex flex-wrap gap-1.5">
					{selected.map((option) => (
						<span
							key={option.value}
							className={cn(
								badgeVariants({ variant: badgeVariant, size: badgeSize }),
								"relative pl-3 text-sm",
								option.fixed ? "pr-3" : "cursor-pointer pr-8"
							)}
							onClick={() => remove(option)}
						>
							{option.label}
							{!option.fixed ? (
								<button
									type="button"
									aria-label={`${messages.remove}: ${option.label}`}
									disabled={disabled}
									onClick={(event) => {
										event.stopPropagation();
										remove(option);
									}}
									className="absolute end-0 top-1/2 flex -translate-y-1/2 cursor-pointer items-center justify-center rounded-full p-2 text-current opacity-70 transition-opacity hover:opacity-100 [&_svg]:size-3"
								>
									<XIcon />
								</button>
							) : null}
						</span>
					))}
				</div>
			) : null}

			<Combobox
				multiple
				items={items}
				value={selected}
				onValueChange={(next: MultiSelectOption[]) => commit(next)}
				filter={onSearch ? null : undefined}
				itemToStringLabel={(option: MultiSelectOption) => option.label}
				itemToStringValue={(option: MultiSelectOption) => option.value}
				isItemEqualToValue={(item: MultiSelectOption, current: MultiSelectOption) =>
					item.value === current.value
				}
				inputValue={query}
				onInputValueChange={(next) => {
					setQuery(next);
					runSearch(next);
				}}
				disabled={disabled}
				name={name}
			>
				<ComboboxInputGroup
					className={cn(comboboxFieldClassName, "items-start pr-1")}
					data-slot="multi-select"
				>
					<ComboboxValue>
						{(value: MultiSelectOption[]) => (
							<ComboboxChips>
								{showChipsInInput
									? value.map((option) => (
											<ComboboxChip
												key={option.value}
												removable={!option.fixed}
												variant={badgeVariant}
												size={badgeSize}
												className={option.fixed ? undefined : "cursor-pointer"}
												onClick={() => remove(option)}
											>
												{option.label}
											</ComboboxChip>
										))
									: null}
								<ComboboxChipsInput
									id={id}
									placeholder={inputPlaceholder}
									onFocus={() => {
										if (triggerSearchOnFocus) runSearch(query);
									}}
									{...aria}
								/>
							</ComboboxChips>
						)}
					</ComboboxValue>
					{!hideClearAllButton && removable.length > 0 ? (
						<button
							type="button"
							aria-label={messages.clear}
							disabled={disabled}
							onClick={() => commit([])}
							className="mt-1.5 flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-sm text-muted-foreground hover:text-foreground [&_svg]:size-4 pointer-coarse:mt-2.5"
						>
							<XIcon />
						</button>
					) : null}
				</ComboboxInputGroup>
				<ComboboxContent>
					<ComboboxStatus>
						{isSearching ? <Spinner className="text-muted-foreground" /> : null}
					</ComboboxStatus>
					<ComboboxEmpty>
						{isSearching ? null : (emptyText ?? messages.noResults)}
					</ComboboxEmpty>
					<ComboboxList>
						{groupBy
							? (group: Group) => (
									<ComboboxGroup key={group.value} items={group.items}>
										<ComboboxGroupLabel>{group.value}</ComboboxGroupLabel>
										<ComboboxCollection>
											{(option: MultiSelectOption) => renderItem(option)}
										</ComboboxCollection>
									</ComboboxGroup>
								)
							: (option: MultiSelectOption) => renderItem(option)}
					</ComboboxList>
				</ComboboxContent>
			</Combobox>
		</div>
	);
}
