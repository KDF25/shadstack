import {
	ChevronDownIcon,
	ChevronUpIcon,
	DownloadIcon,
	ZoomInIcon,
	ZoomOutIcon
} from "lucide-react";

import { ActionButton } from "../components/action-button";
import { Button } from "../components/button";
import { cn } from "../lib/cn";
import { formatMessage } from "../lib/format-message";
import { useUIMessages } from "../provider/ui-provider";
import { PDF_ZOOM } from "./config";

export type PdfToolbarProps = {
	currentPage: number;
	numPages: number;
	zoom: number;
	isDownloading: boolean;
	canDownload: boolean;
	onPageChange: (page: number) => void;
	onZoomChange: (zoom: number) => void;
	onDownload: () => void;
	className?: string;
};

/** Sticky document toolbar: page N of M, paging, zoom, download. Wraps on phones. */
export function PdfToolbar({
	currentPage,
	numPages,
	zoom,
	isDownloading,
	canDownload,
	onPageChange,
	onZoomChange,
	onDownload,
	className
}: PdfToolbarProps) {
	const messages = useUIMessages();
	return (
		<div
			className={cn(
				"sticky top-(--pdf-toolbar-top,0px) z-10 flex flex-wrap items-center justify-between gap-2 rounded-xl border bg-card/80 p-2 shadow-sm backdrop-blur",
				className
			)}
		>
			<div className="flex items-center gap-1">
				<Button
					type="button"
					variant="ghost"
					size="icon"
					aria-label={messages.pdfPrevPage}
					disabled={currentPage <= 1}
					onClick={() => onPageChange(currentPage - 1)}
				>
					<ChevronUpIcon />
				</Button>
				<span
					aria-live="polite"
					className="min-w-28 text-center text-sm font-medium tabular-nums"
				>
					{formatMessage(messages.pdfPageOf, { current: currentPage, total: numPages })}
				</span>
				<Button
					type="button"
					variant="ghost"
					size="icon"
					aria-label={messages.pdfNextPage}
					disabled={currentPage >= numPages}
					onClick={() => onPageChange(currentPage + 1)}
				>
					<ChevronDownIcon />
				</Button>
			</div>
			<div className="flex items-center gap-1">
				<Button
					type="button"
					variant="ghost"
					size="icon"
					aria-label={messages.zoomOut}
					disabled={zoom <= PDF_ZOOM.MIN}
					onClick={() => onZoomChange(zoom - PDF_ZOOM.STEP)}
				>
					<ZoomOutIcon />
				</Button>
				<span className="w-12 text-center text-sm tabular-nums text-muted-foreground">
					{Math.round(zoom * 100)}%
				</span>
				<Button
					type="button"
					variant="ghost"
					size="icon"
					aria-label={messages.zoomIn}
					disabled={zoom >= PDF_ZOOM.MAX}
					onClick={() => onZoomChange(zoom + PDF_ZOOM.STEP)}
				>
					<ZoomInIcon />
				</Button>
				<span aria-hidden className="mx-1 h-6 w-px bg-border" />
				<ActionButton
					loading={isDownloading}
					disabled={!canDownload}
					onClick={onDownload}
					icon={<DownloadIcon />}
				>
					{messages.download}
				</ActionButton>
			</div>
		</div>
	);
}
