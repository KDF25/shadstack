import type { ReactNode } from "react";

import { useUIMessages } from "../provider/ui-provider";
import {
	Combobox,
	ComboboxContent,
	ComboboxEmpty,
	ComboboxInput,
	ComboboxItem,
	ComboboxList
} from "./combobox";

export type SelectOption = {
	value: string;
	label: string;
	disabled?: boolean;
};

export type AutocompleteProps = {
	options: SelectOption[];
	/** Selected option value; empty string or `undefined` — nothing selected */
	value?: string;
	onChange: (value: string) => void;
	placeholder?: string;
	/** Overrides `messages.noResults` */
	emptyText?: string;
	disabled?: boolean;
	/** Icon at the start of the input */
	icon?: ReactNode;
	/** Clear button. Default `true` */
	showClear?: boolean;
	id?: string;
	name?: string;
	className?: string;
	"aria-invalid"?: boolean;
	"aria-describedby"?: string;
};

/**
 * Select with search over a local list: type to filter, arrows to move, Enter to pick.
 * Value is the option's `value` string.
 */
export function Autocomplete({
	options,
	value,
	onChange,
	placeholder,
	emptyText,
	disabled,
	icon,
	showClear = true,
	id,
	name,
	className,
	...aria
}: AutocompleteProps) {
	const messages = useUIMessages();
	const selected = options.find((option) => option.value === value) ?? null;

	return (
		<Combobox
			items={options}
			value={selected}
			onValueChange={(next: SelectOption | null) => onChange(next?.value ?? "")}
			itemToStringLabel={(item: SelectOption) => item.label}
			isItemEqualToValue={(item: SelectOption, current: SelectOption) =>
				item.value === current.value
			}
			disabled={disabled}
			name={name}
		>
			<ComboboxInput
				id={id}
				placeholder={placeholder ?? messages.search}
				icon={icon}
				showClear={showClear && Boolean(selected)}
				groupClassName={className}
				{...aria}
			/>
			<ComboboxContent>
				<ComboboxEmpty>{emptyText ?? messages.noResults}</ComboboxEmpty>
				<ComboboxList>
					{(item: SelectOption) => (
						<ComboboxItem key={item.value} value={item} disabled={item.disabled}>
							{item.label}
						</ComboboxItem>
					)}
				</ComboboxList>
			</ComboboxContent>
		</Combobox>
	);
}
