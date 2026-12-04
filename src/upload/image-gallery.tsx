import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { XIcon, ZoomInIcon } from "lucide-react";
import { type CSSProperties, type ReactNode, useState } from "react";

import { Button } from "../components/button";
import { cn } from "../lib/cn";
import { overlayClassName } from "../lib/modal";
import { useUIMessages } from "../provider/ui-provider";

type GalleryLayout = { columns: string; rows: string; areas: string[]; template: string };

/** Featured layouts by image count: the first image is the large one */
const LAYOUTS: Record<number, GalleryLayout> = {
	1: { columns: "1fr", rows: "1fr", areas: ["a"], template: '"a"' },
	2: { columns: "57fr 43fr", rows: "1fr", areas: ["a", "b"], template: '"a b"' },
	3: {
		columns: "57fr 43fr",
		rows: "1fr 1fr",
		areas: ["a", "b", "c"],
		template: '"a b" "a c"'
	},
	4: {
		columns: "57fr 21.5fr 21.5fr",
		rows: "1fr 1fr",
		areas: ["a", "b", "c", "d"],
		template: '"a b c" "a d d"'
	},
	5: {
		columns: "57fr 21.5fr 21.5fr",
		rows: "1fr 1fr",
		areas: ["a", "b", "c", "d", "e"],
		template: '"a b c" "a d e"'
	}
};

export const GALLERY_FEATURED_COUNT = 5;

export const getGalleryLayout = (count: number) =>
	LAYOUTS[Math.min(Math.max(count, 1), GALLERY_FEATURED_COUNT)]!;

/**
 * Featured grid styles. Narrow container — 2 columns with the first image spanning both;
 * from `@md` — the mosaic layout (CSS variables + container queries, no JS).
 */
export const galleryFeaturedClassName =
	"grid w-full auto-rows-[7.5rem] grid-cols-2 gap-2 @md/gallery:h-(--gallery-height) @md/gallery:auto-rows-auto @md/gallery:[grid-template-areas:var(--gallery-areas)] @md/gallery:[grid-template-columns:var(--gallery-columns)] @md/gallery:[grid-template-rows:var(--gallery-rows)]";

export const galleryItemClassName = (index: number) =>
	cn(
		"@md/gallery:[grid-area:var(--gallery-area)]",
		index === 0 && "col-span-2 row-span-2"
	);

export const getGalleryStyle = (count: number, height: number): CSSProperties =>
	({
		"--gallery-columns": getGalleryLayout(count).columns,
		"--gallery-rows": getGalleryLayout(count).rows,
		"--gallery-areas": getGalleryLayout(count).template,
		"--gallery-height": `${height}px`
	}) as CSSProperties;

export type ImageLightboxProps = {
	src: string | null;
	alt?: string;
	onClose: () => void;
};

/** Full-screen image preview. Esc / click outside closes it. */
export function ImageLightbox({ src, alt = "", onClose }: ImageLightboxProps) {
	const messages = useUIMessages();
	return (
		<DialogPrimitive.Root
			open={Boolean(src)}
			onOpenChange={(open) => (open ? undefined : onClose())}
		>
			<DialogPrimitive.Portal>
				<DialogPrimitive.Backdrop
					className={cn(overlayClassName, "bg-black/80 backdrop-blur-sm")}
				/>
				<DialogPrimitive.Popup
					className="fixed inset-0 z-50 flex items-center justify-center p-4 outline-none data-closed:animate-out data-closed:fade-out-0 data-open:animate-in data-open:fade-in-0"
					onClick={onClose}
				>
					<DialogPrimitive.Title className="sr-only">
						{alt || messages.zoomImage}
					</DialogPrimitive.Title>
					{src ? (
						<img
							src={src}
							alt={alt}
							className="max-h-full max-w-full rounded-lg object-contain"
							onClick={(event) => event.stopPropagation()}
						/>
					) : null}
					<DialogPrimitive.Close
						render={
							<Button
								variant="secondary"
								size="icon-sm"
								className="absolute end-4 top-4"
								aria-label={messages.close}
							/>
						}
					>
						<XIcon />
					</DialogPrimitive.Close>
				</DialogPrimitive.Popup>
			</DialogPrimitive.Portal>
		</DialogPrimitive.Root>
	);
}

export type GalleryImageProps = {
	src: string;
	alt?: string;
	/** Marks the cover image */
	isPrimary?: boolean;
	onPreview?: (src: string) => void;
	/** Extra controls in the hover overlay */
	overlay?: ReactNode;
	className?: string;
	style?: CSSProperties;
};

/** Image tile. Controls show on hover, and always on touch screens. */
export function GalleryImage({
	src,
	alt = "",
	isPrimary = false,
	onPreview,
	overlay,
	className,
	style
}: GalleryImageProps) {
	const messages = useUIMessages();
	return (
		<div
			className={cn("group relative overflow-hidden rounded-lg", className)}
			style={style}
		>
			<img
				src={src}
				alt={alt}
				draggable={false}
				className={cn(
					"size-full rounded-lg border object-cover transition-transform group-hover:scale-105",
					isPrimary && "ring-2 ring-primary"
				)}
			/>
			{onPreview || overlay ? (
				<div className="absolute inset-0 flex items-center justify-center gap-1.5 rounded-lg bg-black/40 opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100 pointer-coarse:items-start pointer-coarse:justify-end pointer-coarse:bg-transparent pointer-coarse:p-2 pointer-coarse:opacity-100">
					{onPreview ? (
						<Button
							type="button"
							variant="secondary"
							size="icon-sm"
							aria-label={messages.zoomImage}
							onClick={() => onPreview(src)}
						>
							<ZoomInIcon />
						</Button>
					) : null}
					{overlay}
				</div>
			) : null}
		</div>
	);
}

export type ImageGalleryProps = {
	images: string[];
	/** Featured grid height from `@md`, px. Default 400 */
	height?: number;
	showPrimary?: boolean;
	zoom?: boolean;
	className?: string;
};

/** Read-only mosaic gallery: up to 5 featured images, the rest in a grid; tap to zoom. */
export function ImageGallery({
	images,
	height = 400,
	showPrimary = false,
	zoom = true,
	className
}: ImageGalleryProps) {
	const [previewSrc, setPreviewSrc] = useState<string | null>(null);
	if (!images.length) return null;
	const layout = getGalleryLayout(images.length);
	const featured = images.slice(0, GALLERY_FEATURED_COUNT);
	const rest = images.slice(GALLERY_FEATURED_COUNT);

	return (
		<div
			data-slot="image-gallery"
			className={cn("@container/gallery flex w-full flex-col gap-2", className)}
		>
			<div
				className={galleryFeaturedClassName}
				style={getGalleryStyle(images.length, height)}
			>
				{featured.map((src, index) => (
					<GalleryImage
						key={`${src}-${index}`}
						src={src}
						isPrimary={showPrimary && index === 0}
						onPreview={zoom ? setPreviewSrc : undefined}
						className={galleryItemClassName(index)}
						style={{ "--gallery-area": layout.areas[index] } as CSSProperties}
					/>
				))}
			</div>
			{rest.length > 0 ? (
				<div className="grid w-full grid-cols-2 gap-2 @md/gallery:grid-cols-3">
					{rest.map((src, index) => (
						<GalleryImage
							key={`${src}-${index + GALLERY_FEATURED_COUNT}`}
							src={src}
							onPreview={zoom ? setPreviewSrc : undefined}
							className="h-32 @md/gallery:h-48"
						/>
					))}
				</div>
			) : null}
			{zoom ? (
				<ImageLightbox src={previewSrc} onClose={() => setPreviewSrc(null)} />
			) : null}
		</div>
	);
}
