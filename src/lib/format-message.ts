/** Fills a template: `formatMessage("Page {page}", { page: 2 })` → `"Page 2"`. */
export function formatMessage(
	template: string,
	params: Record<string, string | number>
): string {
	return template.replace(/\{(\w+)\}/g, (match, key: string) =>
		key in params ? String(params[key]) : match
	);
}
