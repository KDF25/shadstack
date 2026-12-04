import type { JSONContent } from "@tiptap/core";
import TextAlign from "@tiptap/extension-text-align";
import { generateHTML, generateJSON } from "@tiptap/html";
import StarterKit from "@tiptap/starter-kit";

/**
 * Extensions shared by the editor, the preview and the converters:
 * otherwise part of the markup is lost on the way.
 */
export const editorExtensions = [
	StarterKit,
	TextAlign.configure({ types: ["heading", "paragraph"] })
];

/** generateHTML outside the browser (XMLSerializer) adds xmlns to every tag */
const XMLNS_ATTR = / xmlns="[^"]*"/g;

export const plainTextToTipTapDoc = (value: string): JSONContent => ({
	type: "doc",
	content: [
		{ type: "paragraph", content: value.trim() ? [{ type: "text", text: value }] : [] }
	]
});

/** TipTap doc JSON when the value is a valid doc string, otherwise null. */
export const tryParseTipTapDoc = (value: string): JSONContent | null => {
	try {
		const parsed = JSON.parse(value) as JSONContent;
		return parsed?.type === "doc" ? parsed : null;
	} catch {
		return null;
	}
};

/** TipTap doc from JSON, or plain/invalid input wrapped as a paragraph doc. */
export const resolveTipTapDoc = (value: string): JSONContent =>
	tryParseTipTapDoc(value) ?? plainTextToTipTapDoc(value);

/**
 * HTML from an editor value. The editor stores a TipTap JSON doc; APIs and previews often want HTML.
 * Values that are already HTML or plain text are returned as is.
 */
export const tiptapToHtml = (value: string): string => {
	const doc = tryParseTipTapDoc(value);
	return doc ? generateHTML(doc, editorExtensions).replace(XMLNS_ATTR, "") : value;
};

const nodeToPlainText = (node: JSONContent): string => {
	if (node.type === "text" && node.text) return node.text;
	if (!node.content?.length) return "";
	return node.content.map(nodeToPlainText).filter(Boolean).join(" ");
};

/** Plain text from an editor value (JSON doc or text); null when empty. */
export const tiptapToPlainText = (value?: string | null): string | null => {
	const trimmed = value?.trim();
	if (!trimmed) return null;
	const doc = tryParseTipTapDoc(trimmed);
	const plain = doc
		? (doc.content ?? [])
				.map(nodeToPlainText)
				.filter(Boolean)
				.join(" ")
				.replace(/\s+/g, " ")
				.trim()
		: trimmed.replace(/\s+/g, " ").trim();
	return plain || null;
};

/**
 * Sanitizes untrusted HTML by round-tripping it through the editor schema: scripts, handlers and
 * unknown tags are dropped, links keep only allowed protocols.
 */
export const sanitizeEditorHtml = (html: string): string =>
	generateHTML(generateJSON(html, editorExtensions), editorExtensions).replace(
		XMLNS_ATTR,
		""
	);
