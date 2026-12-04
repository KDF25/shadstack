import { type ReactNode, useEffect, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";

import { ErrorState } from "../components/states";
import { cn } from "../lib/cn";
import { downloadBlob } from "../lib/format-bytes";
import { useUIMessages } from "../provider/ui-provider";
import { PDF_MAX_PAGE_WIDTH, PDF_ZOOM } from "./config";
import { PdfSkeleton } from "./pdf-skeleton";
import { PdfToolbar } from "./pdf-toolbar";

// Fallback worker from a CDN matching the installed pdf.js; apps should call setPdfWorkerSrc()
if (typeof window !== "undefined" && !pdfjs.GlobalWorkerOptions.workerSrc) {
	pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;
}

/** Side gutter of the backdrop: the sheet doesn't stick to its edge */
const SHEET_GUTTER = 32;

export type PdfViewerProps = {
	/** Document URL (same origin or CORS-enabled) */
	url: string;
	/** Download file name without extension. Default "document" */
	filename?: string;
	/** Max page width, px. Default 800 */
	maxPageWidth?: number;
	/** Called when download fails (e.g. to show a toast) */
	onDownloadError?: (error: unknown) => void;
	/** Custom error block */
	errorFallback?: ReactNode;
	toolbarClassName?: string;
	className?: string;
};

/** All pages in a column with a visible-page counter, paging, zoom and download. Browser only. */
export function PdfDocumentViewer({
	url,
	filename = "document",
	maxPageWidth = PDF_MAX_PAGE_WIDTH,
	onDownloadError,
	errorFallback,
	toolbarClassName,
	className
}: PdfViewerProps) {
	const messages = useUIMessages();
	const containerRef = useRef<HTMLDivElement>(null);
	const pagesRef = useRef<(HTMLDivElement | null)[]>([]);
	const [fitWidth, setFitWidth] = useState(maxPageWidth);
	const [zoom, setZoom] = useState<number>(PDF_ZOOM.DEFAULT);
	const [numPages, setNumPages] = useState(0);
	const [currentPage, setCurrentPage] = useState(0);
	const [isDownloading, setIsDownloading] = useState(false);
	const pageWidth = Math.round(fitWidth * zoom);

	// Cross-origin files go through a blob, otherwise the browser opens them instead of saving
	const handleDownload = async () => {
		setIsDownloading(true);
		try {
			const response = await fetch(url);
			if (!response.ok) throw new Error(String(response.status));
			downloadBlob(await response.blob(), `${filename}.pdf`);
		} catch (error) {
			onDownloadError?.(error);
		} finally {
			setIsDownloading(false);
		}
	};

	useEffect(() => {
		const container = containerRef.current;
		if (!container) return;
		const observer = new ResizeObserver(([entry]) => {
			if (entry)
				setFitWidth(
					Math.max(200, Math.min(maxPageWidth, entry.contentRect.width - SHEET_GUTTER))
				);
		});
		observer.observe(container);
		return () => observer.disconnect();
	}, [maxPageWidth]);

	useEffect(() => {
		const observer = new IntersectionObserver(
			(entries) => {
				const visible = entries.find((entry) => entry.isIntersecting);
				const index = visible
					? pagesRef.current.indexOf(visible.target as HTMLDivElement)
					: -1;
				if (index !== -1) setCurrentPage(index + 1);
			},
			{ threshold: 0.5 }
		);
		pagesRef.current.forEach((page) => page && observer.observe(page));
		return () => observer.disconnect();
	}, [numPages]);

	const loadError = errorFallback ?? (
		<ErrorState
			title={messages.pdfLoadError}
			description={messages.pdfLoadErrorDescription}
			className="rounded-xl bg-card"
		/>
	);

	return (
		<div data-slot="pdf-viewer" className={cn("flex w-full flex-col gap-4", className)}>
			<PdfToolbar
				currentPage={currentPage}
				numPages={numPages}
				zoom={zoom}
				isDownloading={isDownloading}
				canDownload={Boolean(url)}
				onPageChange={(page) =>
					pagesRef.current[page - 1]?.scrollIntoView({
						behavior: "smooth",
						block: "start"
					})
				}
				onZoomChange={(next) =>
					setZoom(Math.min(PDF_ZOOM.MAX, Math.max(PDF_ZOOM.MIN, next)))
				}
				onDownload={handleDownload}
				className={toolbarClassName}
			/>
			<div
				ref={containerRef}
				className="scrollbar-thin overflow-x-auto rounded-xl bg-muted p-4 md:py-8"
			>
				<Document
					file={url}
					onLoadSuccess={({ numPages: total }) => {
						setNumPages(total);
						setCurrentPage(1);
					}}
					loading={<PdfSkeleton pageWidth={pageWidth} />}
					error={loadError}
					noData={loadError}
					// A zoomed sheet wider than the backdrop scrolls sideways instead of being cut
					className={cn(
						"flex flex-col gap-6",
						zoom > PDF_ZOOM.DEFAULT ? "items-start" : "items-center"
					)}
				>
					{Array.from({ length: numPages }, (_, index) => (
						<div
							key={index}
							ref={(element) => {
								pagesRef.current[index] = element;
							}}
							className="flex scroll-mt-(--pdf-scroll-margin,6rem) flex-col items-center gap-2"
						>
							<Page
								pageNumber={index + 1}
								width={pageWidth}
								loading={<PdfSkeleton pageWidth={pageWidth} pages={1} />}
								error=""
								renderTextLayer={false}
								renderAnnotationLayer={false}
								className="overflow-hidden rounded-lg bg-white shadow-lg ring-1 ring-black/5"
							/>
							<span className="text-xs tabular-nums text-muted-foreground">
								{index + 1} / {numPages}
							</span>
						</div>
					))}
				</Document>
			</div>
		</div>
	);
}
