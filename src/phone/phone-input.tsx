import { ChevronsUpDownIcon } from "lucide-react";
import { type ComponentProps, useMemo } from "react";
import PhoneNumberInput, { type Country, type Value } from "react-phone-number-input";

import { Input } from "../components/input";
import { cn } from "../lib/cn";
import { useUILocale, useUIMessages } from "../provider/ui-provider";
import { getCountryOptions } from "./countries";
import { _CountryPicker as CountryPicker, CountryFlag } from "./country-select";

export type PhoneValue = Value;

export type PhoneInputProps = Omit<
	ComponentProps<"input">,
	"onChange" | "value" | "defaultValue"
> & {
	/** E.164 string: "+998901234567"; "" when empty */
	value?: string;
	onChange?: (value: string) => void;
	defaultCountry?: Country;
	/** Restrict selectable countries */
	countries?: Country[];
	/** Country names language (BCP 47). Default — `UIProvider` locale */
	locale?: string;
	international?: boolean;
};

function PhoneTextInput({ className, ...props }: ComponentProps<"input">) {
	return <Input className={cn("rounded-s-none", className)} {...props} />;
}

/**
 * Phone number with a country picker: formats as you type, emits E.164.
 * Spreads straight from react-hook-form's `field`.
 */
export function PhoneInput({
	className,
	value,
	onChange,
	defaultCountry,
	countries,
	locale: localeProp,
	international,
	disabled,
	ref,
	...props
}: PhoneInputProps) {
	const messages = useUIMessages();
	const uiLocale = useUILocale();
	const locale = localeProp ?? uiLocale;
	const allOptions = useMemo(() => getCountryOptions(locale), [locale]);

	return (
		<PhoneNumberInput
			{...props}
			ref={ref as never}
			className={cn("flex w-full", className)}
			value={(value || undefined) as Value | undefined}
			// The library emits undefined for an empty / invalid number: normalize to ""
			onChange={(next) => onChange?.(next ?? "")}
			defaultCountry={defaultCountry}
			countries={countries}
			international={international}
			disabled={disabled}
			smartCaret={false}
			inputComponent={PhoneTextInput}
			flagComponent={({ country, countryName }) => (
				<CountryFlag country={country} title={countryName} />
			)}
			countrySelectComponent={({
				value: country,
				onChange: setCountry,
				disabled: selectDisabled
			}: {
				value?: Country;
				onChange: (country?: Country) => void;
				disabled?: boolean;
			}) => {
				const options = countries
					? allOptions.filter((option) => countries.includes(option.value))
					: allOptions;
				const selected = options.find((option) => option.value === country) ?? null;
				return (
					<CountryPicker
						options={options}
						value={selected}
						onChange={(next) => setCountry(next?.value)}
						disabled={selectDisabled}
						showCallingCode
						ariaProps={{ "aria-label": messages.phoneCountry }}
						triggerClassName="flex h-9 shrink-0 cursor-pointer items-center gap-1 rounded-s-md border border-e-0 border-input bg-transparent px-3 shadow-xs outline-none transition-[color,box-shadow] hover:bg-accent focus-visible:z-10 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-input/30 pointer-coarse:h-11"
						trigger={
							<>
								<CountryFlag country={country} title={selected?.label} />
								{selectDisabled ? null : (
									<ChevronsUpDownIcon className="-me-1 size-4 opacity-50" />
								)}
							</>
						}
					/>
				);
			}}
		/>
	);
}
