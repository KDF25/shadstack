const HTML_TAG_REGEXP = /<[a-z][\s\S]*>/i;

const HTML_ESCAPE_MAP: Record<string, string> = {
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	'"': "&quot;",
	"'": "&#39;"
};

/** Escapes `& < > " '` for safe insertion into HTML. */
export const escapeHtml = (value: string): string =>
	value.replace(/[&<>"']/g, (char) => HTML_ESCAPE_MAP[char] ?? char);

/** `true` when the string contains at least one HTML tag. */
export const isHtmlContent = (value: string): boolean => HTML_TAG_REGEXP.test(value);

/** `true` when there is no text left after stripping tags and no images. */
export const isHtmlEmpty = (value: string): boolean =>
	value
		.replace(/<style[\s\S]*?<\/style>/gi, "")
		.replace(/<[^>]*>/g, "")
		.replace(/&nbsp;/g, " ")
		.trim() === "" && !/<img\b/i.test(value);

/** Plain text without tags — for short captions and list previews. */
export const getHtmlText = (value: string): string =>
	value
		.replace(/<style[\s\S]*?<\/style>/gi, "")
		.replace(/<[^>]*>/g, " ")
		.replace(/&nbsp;/g, " ")
		.replace(/\s+/g, " ")
		.trim();
