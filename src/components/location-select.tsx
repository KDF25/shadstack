import { MapPinIcon } from "lucide-react";

import { SearchSelect, type SearchSelectProps } from "./search-select";

/** A geocoded place. Coordinates are required, address parts are optional. */
export type LocationValue = {
	lat: number;
	long: number;
	/** Text shown in the input */
	label?: string | null;
	name?: string | null;
	city?: string | null;
	street?: string | null;
	housenumber?: string | null;
	postcode?: string | null;
	state?: string | null;
	country?: string | null;
	country_code?: string | null;
};

export type LocationOption = {
	label: string;
	location: LocationValue;
};

/** Stable key of a location: `"lat,long"`. */
export const encodeLocationKey = (lat: number, long: number) => `${lat},${long}`;

/** Parses `"lat,long"`; `null` when it is not two finite numbers. */
export function decodeLocationKey(key: string): { lat: number; long: number } | null {
	const [latRaw, longRaw] = key.split(",", 2);
	const lat = Number(latRaw);
	const long = Number(longRaw);
	return Number.isFinite(lat) && Number.isFinite(long) ? { lat, long } : null;
}

export type LocationSelectProps = Omit<
	SearchSelectProps<LocationOption>,
	"items" | "value" | "onValueChange" | "getItemKey" | "getItemLabel"
> & {
	/** Geocoder results */
	options: LocationOption[];
	value?: LocationValue | null;
	onChange: (value: LocationValue | null) => void;
	/** Feed `query` to your geocoder. Results appear from 2 characters by default */
	onQueryChange: (query: string) => void;
};

const keyOf = (option: LocationOption) =>
	encodeLocationKey(option.location.lat, option.location.long);

/** Address / place search backed by any geocoder (Nominatim, Photon, Mapbox…). Value is a `LocationValue`. */
export function LocationSelect({
	options,
	value,
	onChange,
	minQueryLength = 2,
	icon = <MapPinIcon className="text-primary" />,
	...props
}: LocationSelectProps) {
	const selected: LocationOption | null = value
		? (options.find(
				(option) => keyOf(option) === encodeLocationKey(value.lat, value.long)
			) ?? {
				label: value.label ?? encodeLocationKey(value.lat, value.long),
				location: value
			})
		: null;

	return (
		<SearchSelect
			{...props}
			icon={icon}
			minQueryLength={minQueryLength}
			items={options}
			value={selected}
			onValueChange={(next) =>
				onChange(
					next ? { ...next.location, label: next.location.label ?? next.label } : null
				)
			}
			getItemKey={keyOf}
			getItemLabel={(option) => option.label}
		/>
	);
}
