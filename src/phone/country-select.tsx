import { Combobox as ComboboxPrimitive } from "@base-ui/react/combobox";
import { ChevronsUpDownIcon, SearchIcon } from "lucide-react";
import { type ReactNode, useMemo } from "react";
import flags from "react-phone-number-input/flags";

import {
	ComboboxContent,
	ComboboxEmpty,
	ComboboxItem,
	ComboboxList
} from "../components/combobox";
import { cn } from "../lib/cn";
import { useUILocale, useUIMessages } from "../provider/ui-provider";
import { type CountryCode, type CountryOption, getCountryOptions } from "./countries";

/** Country flag (SVG), 24×16. */
export function CountryFlag({
	country,
	title,
	className
}: {
	country?: string;
	title?: string;
	className?: string;
}) {
	const Flag = country ? flags[country as CountryCode] : undefined;
	return (
		<span
			className={cn(
				"flex h-4 w-6 shrink-0 overflow-hidden rounded-sm bg-foreground/20 [&_svg:not([class*='size-'])]:size-full",
				className
			)}
		>
			{Flag ? <Flag title={title ?? country ?? ""} /> : null}
		</span>
	);
}

const countryTriggerClassName =
	"flex h-9 w-full min-w-0 cursor-pointer items-center justify-between gap-2 rounded-md border border-input bg-transparent px-3 text-start text-base shadow-xs outline-none transition-[color,box-shadow] focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 data-popup-open:border-ring md:text-sm dark:bg-input/30 pointer-coarse:h-11";

type CountryPickerProps = {
	options: CountryOption[];
	value: CountryOption | null;
	onChange: (option: CountryOption | null) => void;
	trigger: ReactNode;
	disabled?: boolean;
	showCallingCode?: boolean;
	triggerClassName?: string;
	ariaProps?: Record<string, unknown>;
};

/** Searchable country list in a popup, input inside the popup */
function CountryPicker({
	options,
	value,
	onChange,
	trigger,
	disabled,
	showCallingCode,
	triggerClassName,
	ariaProps
}: CountryPickerProps) {
	const messages = useUIMessages();
	return (
		<ComboboxPrimitive.Root
			items={options}
			value={value}
			onValueChange={(next: CountryOption | null) => onChange(next)}
			itemToStringLabel={(item: CountryOption) => item.searchValue}
			isItemEqualToValue={(item: CountryOption, current: CountryOption) =>
				item.value === current.value
			}
			disabled={disabled}
		>
			<ComboboxPrimitive.Trigger className={triggerClassName} {...ariaProps}>
				{trigger}
			</ComboboxPrimitive.Trigger>
			<ComboboxContent className="w-[max(var(--anchor-width),18rem)]">
				<div className="flex items-center gap-2 border-b px-3">
					<SearchIcon className="size-4 shrink-0 opacity-50" />
					<ComboboxPrimitive.Input
						placeholder={messages.searchCountry}
						className="h-10 w-full bg-transparent text-base outline-none placeholder:text-muted-foreground md:text-sm"
					/>
				</div>
				<ComboboxEmpty>{messages.noCountryFound}</ComboboxEmpty>
				<ComboboxList>
					{(option: CountryOption) => (
						<ComboboxItem key={option.value} value={option}>
							<CountryFlag country={option.value} title={option.label} />
							<span className="flex-1 truncate">{option.label}</span>
							<span className="text-xs text-muted-foreground tabular-nums">
								{showCallingCode ? `+${option.callingCode}` : option.value}
							</span>
						</ComboboxItem>
					)}
				</ComboboxList>
			</ComboboxContent>
		</ComboboxPrimitive.Root>
	);
}

export type CountrySelectProps = {
	/** ISO 3166-1 alpha-2 code */
	value?: string | null;
	onChange?: (value: CountryCode | null) => void;
	/** Country names language (BCP 47). Default — `UIProvider` locale */
	locale?: string;
	/** Restrict to these codes */
	countries?: CountryCode[];
	placeholder?: string;
	disabled?: boolean;
	showCallingCode?: boolean;
	className?: string;
	id?: string;
	"aria-invalid"?: boolean | "true" | "false";
	"aria-describedby"?: string;
};

/** Country picker with flags and search (local + English names + code). */
export function CountrySelect({
	value,
	onChange,
	locale: localeProp,
	countries,
	placeholder,
	disabled,
	showCallingCode = false,
	className,
	...aria
}: CountrySelectProps) {
	const messages = useUIMessages();
	const uiLocale = useUILocale();
	const locale = localeProp ?? uiLocale;
	const options = useMemo(() => {
		const all = getCountryOptions(locale);
		return countries ? all.filter((option) => countries.includes(option.value)) : all;
	}, [locale, countries]);
	const selected = options.find((option) => option.value === value) ?? null;

	return (
		<CountryPicker
			options={options}
			value={selected}
			onChange={(next) => onChange?.(next?.value ?? null)}
			disabled={disabled}
			showCallingCode={showCallingCode}
			triggerClassName={cn(countryTriggerClassName, className)}
			ariaProps={aria}
			trigger={
				<>
					<span className="flex min-w-0 items-center gap-2">
						{selected ? (
							<>
								<CountryFlag country={selected.value} title={selected.label} />
								<span className="truncate">{selected.label}</span>
							</>
						) : (
							<span className="truncate text-muted-foreground">
								{placeholder ?? messages.selectCountry}
							</span>
						)}
					</span>
					<ChevronsUpDownIcon className="size-4 shrink-0 opacity-50" />
				</>
			}
		/>
	);
}

export { CountryPicker as _CountryPicker };
