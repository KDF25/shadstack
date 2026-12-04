import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { cn } from "../lib/cn";
import { escapeHtml, isHtmlContent } from "../lib/html-content";
import { useUIMessages } from "../provider/ui-provider";

const MIN_HEIGHT = 160;

const BASE_STYLES = `
  html { overflow: hidden; }
  html, body { margin: 0; background: #ffffff; color: #111111; }
  body { padding: 16px; font-family: Arial, Helvetica, sans-serif; font-size: 14px; line-height: 1.5; word-wrap: break-word; }
  img { max-width: 100%; height: auto; }
  .plain-text { white-space: pre-wrap; }
`;

/** Builds an iframe `srcDoc`: links open in a new tab, plain text keeps line breaks. */
export function buildHtmlDocument(value: string): string {
	const body = isHtmlContent(value)
		? value
		: `<div class="plain-text">${escapeHtml(value)}</div>`;
	return `<!doctype html><html><head><meta charset="utf-8" /><meta name="viewport" content="width=device-width, initial-scale=1" /><base target="_blank" /><style>${BASE_STYLES}</style></head><body>${body}</body></html>`;
}

export type HtmlPreviewerProps = {
	html: string;
	/** iframe title for screen readers. Default `messages.preview` */
	title?: string;
	/** Shown for empty HTML. Default `messages.nothingToPreview` */
	emptyText?: string;
	className?: string;
};

/**
 * Isolated render of arbitrary HTML (emails, templates): sandboxed iframe without scripts,
 * styles don't leak in either direction, height follows the content.
 */
export function HtmlPreviewer({ html, title, emptyText, className }: HtmlPreviewerProps) {
	const messages = useUIMessages();
	const iframeRef = useRef<HTMLIFrameElement>(null);
	const observerRef = useRef<ResizeObserver | null>(null);
	const [height, setHeight] = useState(MIN_HEIGHT);
	const srcDoc = useMemo(() => buildHtmlDocument(html), [html]);

	// Height follows the content (fonts and images load after onLoad)
	const handleLoad = useCallback(() => {
		observerRef.current?.disconnect();
		const root = iframeRef.current?.contentDocument?.documentElement;
		if (!root) return;
		const updateHeight = () => setHeight(Math.max(root.scrollHeight, MIN_HEIGHT));
		updateHeight();
		observerRef.current = new ResizeObserver(updateHeight);
		observerRef.current.observe(root);
	}, []);

	useEffect(() => () => observerRef.current?.disconnect(), []);

	return (
		<div className={cn("max-h-[600px] overflow-auto rounded-md border", className)}>
			{html.trim() ? (
				<iframe
					ref={iframeRef}
					title={title ?? messages.preview}
					srcDoc={srcDoc}
					sandbox="allow-popups allow-popups-to-escape-sandbox allow-same-origin"
					className="block w-full border-0"
					style={{ height }}
					onLoad={handleLoad}
				/>
			) : (
				<p className="flex min-h-40 items-center justify-center p-4 text-center text-sm text-muted-foreground">
					{emptyText ?? messages.nothingToPreview}
				</p>
			)}
		</div>
	);
}
