import { generateHTML } from "@tiptap/html";
import parse from "html-react-parser";
import { type CSSProperties, useMemo } from "react";

import { cn } from "../lib/cn";
import {
	editorExtensions,
	plainTextToTipTapDoc,
	resolveTipTapDoc,
	sanitizeEditorHtml,
	tiptapToPlainText
} from "./content";
import { richTextClassName } from "./rich-text-editor";

export type RichTextPreviewProps = {
	/** TipTap JSON string, HTML or plain text */
	value?: string | null;
	className?: string;
};

const toHtml = (value: string): string => {
	const trimmed = value.trim();
	let html: string;
	try {
		// HTML goes through the editor schema too: untrusted markup is sanitized
		html = trimmed.startsWith("<")
			? sanitizeEditorHtml(trimmed)
			: generateHTML(resolveTipTapDoc(trimmed), editorExtensions);
	} catch {
		html = generateHTML(plainTextToTipTapDoc(trimmed), editorExtensions);
	}
	// Empty <p></p> collapses under Tailwind Preflight: keep blank lines
	return html
		.replace(/ xmlns="[^"]*"/g, "")
		.replace(/<p(\s[^>]*)?><\/p>/g, "<p$1><br /></p>");
};

/** Renders an editor value as formatted, sanitized content. */
export function RichTextPreview({ value, className }: RichTextPreviewProps) {
	const html = useMemo(() => (value?.trim() ? toHtml(value) : null), [value]);
	if (!html) return null;
	return (
		<div
			data-slot="rich-text-preview"
			className={cn("text-sm leading-relaxed", richTextClassName, className)}
		>
			{parse(html)}
		</div>
	);
}

export type RichTextExcerptProps = {
	value?: string | null;
	/** Clamp to N lines. Default 3 */
	lines?: number;
	className?: string;
};

const clampStyle = (lines: number): CSSProperties => ({
	display: "-webkit-box",
	WebkitLineClamp: lines,
	WebkitBoxOrient: "vertical",
	overflow: "hidden"
});

/** Plain-text excerpt of an editor value clamped to N lines (cards, lists). */
export function RichTextExcerpt({ value, lines = 3, className }: RichTextExcerptProps) {
	const text = useMemo(() => tiptapToPlainText(value), [value]);
	if (!text) return null;
	return (
		<p data-slot="rich-text-excerpt" className={className} style={clampStyle(lines)}>
			{text}
		</p>
	);
}
