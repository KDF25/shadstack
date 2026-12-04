import { useEffect, useMemo, useState } from "react";

import type { SelectOption } from "./autocomplete";
import { SearchSelect, type SearchSelectProps } from "./search-select";

export type AsyncSelectProps = Omit<
	SearchSelectProps<SelectOption>,
	"items" | "value" | "onValueChange" | "getItemKey" | "getItemLabel" | "renderItem"
> & {
	/** Current search results */
	options: SelectOption[];
	/** Selected option value */
	value?: string;
	onChange?: (value: string) => void;
	/** Label of the selected value when it is not in `options` (e.g. after a page reload) */
	selectedLabel?: string;
	renderOption?: (option: SelectOption) => React.ReactNode;
};

/**
 * Select over a server list: search on the server (`onQueryChange`), pages loaded on scroll
 * (`hasMore` + `onLoadMore`). Value is the option's `value` string; the label of the selected
 * option is remembered even when the results change.
 */
export function AsyncSelect({
	options,
	value,
	onChange,
	selectedLabel,
	renderOption,
	...props
}: AsyncSelectProps) {
	const [cached, setCached] = useState<SelectOption | null>(null);
	const fromOptions = useMemo(
		() => options.find((option) => option.value === value),
		[options, value]
	);

	useEffect(() => {
		if (fromOptions) {
			setCached((prev) =>
				prev?.value === fromOptions.value && prev.label === fromOptions.label
					? prev
					: fromOptions
			);
		}
	}, [fromOptions]);

	useEffect(() => {
		if (!value) setCached(null);
	}, [value]);

	const selected: SelectOption | null = value
		? (fromOptions ??
			(cached?.value === value ? cached : null) ?? {
				value,
				label: selectedLabel ?? value
			})
		: null;

	return (
		<SearchSelect
			{...props}
			items={options}
			value={selected}
			onValueChange={(next) => {
				if (next) setCached(next);
				onChange?.(next?.value ?? "");
			}}
			getItemKey={(option) => option.value}
			getItemLabel={(option) => option.label}
			renderItem={renderOption}
		/>
	);
}
