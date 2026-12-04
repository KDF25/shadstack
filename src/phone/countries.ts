import {
	type Country,
	getCountries,
	getCountryCallingCode
} from "react-phone-number-input";

export type CountryCode = Country;

export type CountryOption = {
	value: CountryCode;
	label: string;
	callingCode: string;
	/** Localized + English name + code: search matches any of them */
	searchValue: string;
};

const cache = new Map<string, CountryOption[]>();

const displayNames = (locale: string) => {
	try {
		return new Intl.DisplayNames([locale], { type: "region" });
	} catch {
		return new Intl.DisplayNames(["en"], { type: "region" });
	}
};

/** All countries with names in `locale` (Intl.DisplayNames — no extra data bundles), sorted by name. */
export const getCountryOptions = (locale = "en"): CountryOption[] => {
	const cached = cache.get(locale);
	if (cached) return cached;
	const local = displayNames(locale);
	const english = displayNames("en");
	const options = getCountries()
		.map((code) => {
			const label = local.of(code) ?? code;
			const englishName = english.of(code) ?? code;
			return {
				value: code,
				label,
				callingCode: getCountryCallingCode(code),
				searchValue: [label, englishName, code].join(" ")
			};
		})
		.sort((a, b) => a.label.localeCompare(b.label, locale));
	cache.set(locale, options);
	return options;
};

/** Country name in `locale`. */
export const getCountryLabel = (code: string, locale = "en") =>
	displayNames(locale).of(code) ?? code;
