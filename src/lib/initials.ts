/** "Jane Mary Doe" → "JM" (first letters of the first `count` words, uppercased). */
export const getInitials = (name: string, count = 2) =>
	name
		.trim()
		.split(/\s+/)
		.filter(Boolean)
		.slice(0, count)
		.map((word) => Array.from(word)[0]?.toUpperCase() ?? "")
		.join("");
