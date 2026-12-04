import {
	closestCenter,
	DndContext,
	type DragEndEvent,
	KeyboardSensor,
	PointerSensor,
	TouchSensor,
	useSensor,
	useSensors
} from "@dnd-kit/core";
import {
	arrayMove,
	rectSortingStrategy,
	SortableContext,
	sortableKeyboardCoordinates,
	useSortable
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Loader2Icon, StarIcon, Trash2Icon, UploadIcon, ZoomInIcon } from "lucide-react";
import { type ChangeEvent, type CSSProperties, useRef, useState } from "react";

import { Button } from "../components/button";
import { cn } from "../lib/cn";
import { formatBytes } from "../lib/format-bytes";
import { useUIMessages } from "../provider/ui-provider";
import {
	GALLERY_FEATURED_COUNT,
	galleryFeaturedClassName,
	galleryItemClassName,
	getGalleryLayout,
	getGalleryStyle,
	ImageLightbox
} from "./image-gallery";

export type UploadImageItem =
	| { kind: "uploaded"; id: string; src: string }
	| { kind: "pending"; tempId: string; file: File; preview: string };

export const getUploadItemId = (item: UploadImageItem): string =>
	item.kind === "uploaded" ? item.id : item.tempId;

type SortableTileProps = {
	item: UploadImageItem;
	index: number;
	isPrimary: boolean;
	featured: boolean;
	locked: boolean;
	onRemove: (id: string) => void;
	onPreview: (src: string) => void;
	areaStyle?: CSSProperties;
};

function SortableTile({
	item,
	index,
	isPrimary,
	featured,
	locked,
	onRemove,
	onPreview,
	areaStyle
}: SortableTileProps) {
	const messages = useUIMessages();
	const id = getUploadItemId(item);
	const src = item.kind === "uploaded" ? item.src : item.preview;
	const name =
		item.kind === "uploaded"
			? (item.src.split("/").pop()?.split("?")[0] ?? "")
			: item.file.name;
	const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
		useSortable({ id, disabled: locked });

	return (
		<div
			ref={setNodeRef}
			style={{
				...areaStyle,
				transform: CSS.Transform.toString(transform),
				transition,
				opacity: isDragging ? 0.4 : 1,
				zIndex: isDragging ? 10 : undefined
			}}
			{...attributes}
			{...listeners}
			className={cn(
				"group relative touch-manipulation overflow-hidden rounded-lg outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
				locked ? "cursor-default" : isDragging ? "cursor-grabbing" : "cursor-grab",
				featured ? galleryItemClassName(index) : "h-32 @md/gallery:h-48"
			)}
		>
			{isPrimary ? (
				<span className="absolute start-2 top-2 z-10 flex items-center gap-1 rounded-full bg-primary px-2 py-0.5 text-[10px] font-semibold text-primary-foreground">
					<StarIcon className="size-2.5 fill-current" />
					{messages.coverImage}
				</span>
			) : null}
			{item.kind === "pending" ? (
				<span className="absolute end-2 top-2 z-10 rounded-full bg-secondary px-2 py-0.5 text-[10px] font-semibold text-secondary-foreground pointer-coarse:hidden">
					{messages.newImage}
				</span>
			) : null}
			<img
				src={src}
				alt={name}
				draggable={false}
				className={cn(
					"size-full rounded-lg border object-cover transition-transform group-hover:scale-105",
					isPrimary && "ring-2 ring-primary"
				)}
			/>
			<div className="absolute inset-0 flex items-center justify-center gap-1.5 rounded-lg bg-black/40 opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100 pointer-coarse:items-end pointer-coarse:justify-end pointer-coarse:bg-transparent pointer-coarse:p-2 pointer-coarse:opacity-100">
				<Button
					type="button"
					variant="secondary"
					size="icon-sm"
					aria-label={messages.zoomImage}
					onPointerDown={(event) => event.stopPropagation()}
					onClick={() => onPreview(src)}
				>
					<ZoomInIcon />
				</Button>
				{locked ? null : (
					<Button
						type="button"
						variant="destructive"
						size="icon-sm"
						aria-label={messages.removeImage}
						onPointerDown={(event) => event.stopPropagation()}
						onClick={() => onRemove(id)}
					>
						<Trash2Icon />
					</Button>
				)}
			</div>
			{item.kind === "pending" ? (
				<div className="absolute inset-x-0 bottom-0 rounded-b-lg bg-black/70 p-2 text-white opacity-0 transition-opacity group-hover:opacity-100 pointer-coarse:hidden">
					<p className="truncate text-xs font-medium">{name}</p>
					<p className="text-xs text-white/70">{formatBytes(item.file.size)}</p>
				</div>
			) : null}
		</div>
	);
}

export type SortableImageUploadProps = {
	items?: UploadImageItem[];
	maxFiles?: number;
	accept?: string;
	onAdd?: (files: File[]) => void;
	onRemove?: (id: string) => void;
	onReorder?: (items: UploadImageItem[]) => void;
	/** Saving: a loader covers the grid and blocks add / remove / drag */
	isBusy?: boolean;
	/** No changes allowed */
	disabled?: boolean;
	/** Featured grid height from `@md`, px. Default 400 */
	height?: number;
	className?: string;
};

/**
 * Photo set editor: add, remove, drag to reorder (mouse, touch, keyboard); the first is the cover.
 * State lives outside — use `useImageUploadQueue` (save button) or `useImageAutosave` (per action).
 */
export function SortableImageUpload({
	items = [],
	maxFiles = 10,
	accept = "image/*",
	onAdd,
	onRemove,
	onReorder,
	isBusy = false,
	disabled = false,
	height = 400,
	className
}: SortableImageUploadProps) {
	const messages = useUIMessages();
	const [previewSrc, setPreviewSrc] = useState<string | null>(null);
	const inputRef = useRef<HTMLInputElement>(null);
	const locked = isBusy || disabled;
	const layout = getGalleryLayout(items.length);
	const sensors = useSensors(
		useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
		// Long press on touch: a swipe still scrolls the page
		useSensor(TouchSensor, { activationConstraint: { delay: 200, tolerance: 6 } }),
		useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
	);

	const handleDragEnd = ({ active, over }: DragEndEvent) => {
		if (locked || !over || active.id === over.id) return;
		const from = items.findIndex((item) => getUploadItemId(item) === active.id);
		const to = items.findIndex((item) => getUploadItemId(item) === over.id);
		onReorder?.(arrayMove(items, from, to));
	};

	const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
		const files = Array.from(event.target.files ?? []).slice(
			0,
			Math.max(maxFiles - items.length, 0)
		);
		if (files.length) onAdd?.(files);
		event.target.value = "";
	};

	const tile = (item: UploadImageItem, index: number, featured: boolean) => (
		<SortableTile
			key={getUploadItemId(item)}
			item={item}
			index={index}
			isPrimary={index === 0}
			featured={featured}
			locked={locked}
			onRemove={(id) => onRemove?.(id)}
			onPreview={setPreviewSrc}
			areaStyle={
				featured
					? ({ "--gallery-area": layout.areas[index] } as CSSProperties)
					: undefined
			}
		/>
	);

	return (
		<div
			data-slot="sortable-image-upload"
			className={cn("@container/gallery relative flex w-full flex-col gap-4", className)}
			aria-busy={isBusy}
		>
			{isBusy ? (
				<div className="absolute inset-0 z-30 flex items-center justify-center rounded-lg bg-background/60">
					<Loader2Icon className="size-6 animate-spin text-muted-foreground" />
				</div>
			) : null}
			{items.length < maxFiles && !disabled ? (
				<button
					type="button"
					disabled={isBusy}
					onClick={() => inputRef.current?.click()}
					className="flex cursor-pointer items-center justify-center rounded-lg border border-dashed border-muted-foreground/25 p-6 transition-colors outline-none hover:border-muted-foreground/50 focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed"
				>
					<span className="flex flex-col items-center gap-2 text-center">
						<span className="flex size-12 items-center justify-center rounded-full bg-muted">
							<UploadIcon className="size-5 text-muted-foreground" />
						</span>
						<span className="text-sm font-medium">{messages.uploadImagesTitle}</span>
						<span className="text-xs text-muted-foreground">
							{messages.uploadImagesHint}
						</span>
					</span>
				</button>
			) : null}
			<input
				ref={inputRef}
				type="file"
				accept={accept}
				multiple
				className="sr-only"
				tabIndex={-1}
				aria-hidden
				onChange={handleFileChange}
			/>
			{items.length > 0 ? (
				<DndContext
					sensors={sensors}
					collisionDetection={closestCenter}
					onDragEnd={handleDragEnd}
				>
					<SortableContext
						items={items.map(getUploadItemId)}
						strategy={rectSortingStrategy}
					>
						<div
							className={galleryFeaturedClassName}
							style={getGalleryStyle(items.length, height)}
						>
							{items
								.slice(0, GALLERY_FEATURED_COUNT)
								.map((item, index) => tile(item, index, true))}
						</div>
						{items.length > GALLERY_FEATURED_COUNT ? (
							<div className="grid w-full grid-cols-2 gap-2 @md/gallery:grid-cols-3">
								{items
									.slice(GALLERY_FEATURED_COUNT)
									.map((item, index) =>
										tile(item, index + GALLERY_FEATURED_COUNT, false)
									)}
							</div>
						) : null}
					</SortableContext>
				</DndContext>
			) : null}
			<ImageLightbox src={previewSrc} onClose={() => setPreviewSrc(null)} />
		</div>
	);
}
