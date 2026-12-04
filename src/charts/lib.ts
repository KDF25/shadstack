const SERIES_COUNT = 8;

/**
 * Categorical series color by the entity's index in the full list
 * (`var(--series-1..8)`), so filtering doesn't repaint lines.
 */
export const getChartSeriesColor = (index: number) =>
	`var(--series-${(index % SERIES_COUNT) + 1})`;

/**
 * Cell background by share (0..1): the larger, the more saturated. Zero/negative/null — no background.
 */
export const getChartShareBackground = (
	share: number | null,
	base = "transparent",
	maxPercent = 70
) =>
	share === null || share <= 0
		? undefined
		: `color-mix(in oklab, var(--series-1) ${Math.round(Math.min(share, 1) * maxPercent)}%, ${base})`;

/** yyyy-mm-dd, with an optional " hh:mm" / "Thh:mm" */
const ISO_DAY = /^(\d{4})-(\d{2})-(\d{2})(?:[ T](\d{2}:\d{2}))?/;
/** dd.mm.yyyy, with an optional " hh:mm" */
const DOTTED_DAY = /^(\d{2})\.(\d{2})\.\d{4}(?: (\d{2}:\d{2}))?$/;

/**
 * Short day label for chart axes: "2026-11-02" and "02.11.2026" → "02.11"; hourly → "02.11 14:00".
 * Returns null when the value isn't a date.
 */
export const formatChartDayLabel = (value: string): string | null => {
	const iso = ISO_DAY.exec(value);
	if (iso) {
		const day = `${iso[3]}.${iso[2]}`;
		return iso[4] ? `${day} ${iso[4]}` : day;
	}
	const dotted = DOTTED_DAY.exec(value);
	if (dotted) {
		const day = `${dotted[1]}.${dotted[2]}`;
		return dotted[3] ? `${day} ${dotted[3]}` : day;
	}
	return null;
};

/** Compact axis number via Intl: 1200 → "1.2K" */
export const formatCompactNumber = (value: number, locale?: string) =>
	new Intl.NumberFormat(locale, { notation: "compact", maximumFractionDigits: 1 }).format(
		value
	);
