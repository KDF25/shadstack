import { lazy, Suspense, useEffect, useState } from "react";

import { LoadingState } from "../components/states";
import type { PdfViewerProps } from "./pdf-document";

// react-pdf touches browser APIs on import: load it on the client only, in its own chunk
const LazyDocumentViewer = lazy(() =>
	import("./pdf-document").then((module) => ({ default: module.PdfDocumentViewer }))
);

/**
 * PDF viewer that is safe to render on the server (Next.js): shows a loader during SSR and
 * hydration, then loads react-pdf in the browser.
 * Position the sticky toolbar under your header with `--pdf-toolbar-top` (and `--pdf-scroll-margin`).
 */
export function PdfViewer(props: PdfViewerProps) {
	const [mounted, setMounted] = useState(false);
	useEffect(() => setMounted(true), []);
	if (!mounted) return <LoadingState />;
	return (
		<Suspense fallback={<LoadingState />}>
			<LazyDocumentViewer {...props} />
		</Suspense>
	);
}

/**
 * Points pdf.js to its worker. Call once at app start with a URL your bundler emits:
 * `setPdfWorkerSrc(new URL("pdfjs-dist/build/pdf.worker.min.mjs", import.meta.url).toString())`.
 * Without it the worker loads from unpkg.
 */
export async function setPdfWorkerSrc(src: string) {
	const { pdfjs } = await import("react-pdf");
	pdfjs.GlobalWorkerOptions.workerSrc = src;
}
