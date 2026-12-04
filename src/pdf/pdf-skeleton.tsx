import { Skeleton } from "../components/skeleton";
import { PDF_PAGE_RATIO, PDF_SKELETON_PAGES } from "./config";

/** Blank A4 sheets while the PDF loads. */
export function PdfSkeleton({
	pageWidth,
	pages = PDF_SKELETON_PAGES
}: {
	pageWidth: number;
	pages?: number;
}) {
	return (
		<div className="flex flex-col items-center gap-6">
			{Array.from({ length: pages }, (_, index) => (
				<Skeleton
					key={index}
					className="max-w-full rounded-lg shadow-md"
					style={{ width: pageWidth, height: Math.round(pageWidth * PDF_PAGE_RATIO) }}
				/>
			))}
		</div>
	);
}
