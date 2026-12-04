import { useCallback, useEffect, useRef, useState } from "react";

import type { TAutosaveStatus } from "../lib/autosave-status";
import { getUploadItemId, type UploadImageItem } from "./sortable-image-upload";

/** A stored image as your API returns it */
export type StoredImage = { id: string; src: string; isPrimary: boolean };
export type CreatedImage = { id: string };

export type ImageSetApi = {
	/** Appends files to the set; returns created ids in upload order */
	addImages: (files: File[]) => Promise<CreatedImage[]>;
	setPrimaryImage: (imageId: string) => Promise<void>;
	removeImage: (imageId: string) => Promise<void>;
};

const MIME_TO_EXT: Record<string, string> = {
	"image/jpeg": "jpg",
	"image/png": "png",
	"image/webp": "webp",
	"image/gif": "gif"
};

/** Re-reads a stored image as a File (to re-upload it in a new order). */
export const fetchImageAsFile = async (src: string): Promise<File> => {
	const response = await fetch(src, { cache: "no-store" });
	if (!response.ok) throw new Error("Failed to read image");
	const blob = await response.blob();
	if (!blob.size) throw new Error("Failed to read image");
	const type = blob.type.startsWith("image/") ? blob.type : "image/jpeg";
	const rawName = src.split("/").pop()?.split("?")[0] || "image";
	return new File(
		[blob],
		rawName.includes(".") ? rawName : `${rawName}.${MIME_TO_EXT[type] ?? "jpg"}`,
		{ type }
	);
};

/** Stored images as grid items, primary first */
export const toUploadItems = (images: StoredImage[] = []): UploadImageItem[] =>
	[...images]
		.sort((a, b) => (a.isPrimary === b.isPrimary ? 0 : a.isPrimary ? -1 : 1))
		.map((image) => ({ kind: "uploaded", id: image.id, src: image.src }));

const toPending = (files: File[]): UploadImageItem[] =>
	files.map((file) => ({
		kind: "pending",
		tempId: `pending-${crypto.randomUUID()}`,
		file,
		preview: URL.createObjectURL(file)
	}));

const revokePreviews = (items: UploadImageItem[]) =>
	items.forEach((item) => {
		if (item.kind === "pending") URL.revokeObjectURL(item.preview);
	});

const isSameOrder = (a: UploadImageItem[], b: UploadImageItem[]) =>
	a.length === b.length &&
	a.every((item, index) => getUploadItemId(item) === getUploadItemId(b[index]!));

const resolveFiles = (items: UploadImageItem[]) =>
	Promise.all(
		items.map((item) =>
			item.kind === "pending" ? Promise.resolve(item.file) : fetchImageAsFile(item.src)
		)
	);

export type UseImageUploadQueueOptions = ImageSetApi & {
	images?: StoredImage[];
	isServerLoading?: boolean;
	onSuccess?: () => void;
	onError?: (error: unknown) => void;
};

/**
 * Edits are kept locally and sent on `submit()` (a save button). Suits APIs where POST appends
 * and order is upload order: with new files the whole set is re-uploaded in the chosen order.
 */
export function useImageUploadQueue({
	images,
	isServerLoading = false,
	addImages,
	removeImage,
	setPrimaryImage,
	onSuccess,
	onError
}: UseImageUploadQueueOptions) {
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [items, setItems] = useState<UploadImageItem[]>([]);
	const toDelete = useRef<string[]>([]);

	useEffect(() => {
		if (isSubmitting || isServerLoading) return;
		setItems(toUploadItems(images));
		toDelete.current = [];
	}, [images, isSubmitting, isServerLoading]);

	const handleAdd = (files: File[]) => setItems((prev) => [...prev, ...toPending(files)]);

	const handleRemove = (id: string) =>
		setItems((prev) => {
			const item = prev.find((current) => getUploadItemId(current) === id);
			if (item?.kind === "uploaded") toDelete.current = [...toDelete.current, item.id];
			if (item?.kind === "pending") URL.revokeObjectURL(item.preview);
			return prev.filter((current) => getUploadItemId(current) !== id);
		});

	const submit = async () => {
		setIsSubmitting(true);
		try {
			const uploaded = items.filter((item) => item.kind === "uploaded");
			const hasPending = items.some((item) => item.kind === "pending");
			const primaryId = uploaded[0]?.kind === "uploaded" ? uploaded[0].id : null;

			if (hasPending) {
				// POST appends: read kept images, delete everything, upload the full set in order
				const files = await resolveFiles(items);
				const ids = [
					...new Set([
						...toDelete.current,
						...uploaded.map((item) => getUploadItemId(item))
					])
				];
				await Promise.all(ids.map((id) => removeImage(id)));
				const created = await addImages(files);
				if (created[0]) await setPrimaryImage(created[0].id);
			} else {
				await Promise.all(toDelete.current.map((id) => removeImage(id)));
				if (primaryId && !toDelete.current.includes(primaryId))
					await setPrimaryImage(primaryId);
			}
			onSuccess?.();
		} catch (error) {
			onError?.(error);
		} finally {
			setIsSubmitting(false);
		}
	};

	return {
		items,
		isBusy: isServerLoading || isSubmitting,
		handleAdd,
		handleRemove,
		handleReorder: setItems,
		submit
	};
}

export type UseImageAutosaveOptions = ImageSetApi & {
	images?: StoredImage[];
	isServerLoading?: boolean;
	/** Off while the owner record doesn't exist yet: nothing is sent */
	enabled?: boolean;
	reorderDebounceMs?: number;
	onError?: (error: unknown) => void;
};

/**
 * Saves the image set per action, no submit button:
 * - add → POST of the new files only; the first image of an empty set becomes primary;
 * - remove → DELETE; a removed primary passes to the next image;
 * - reorder → debounced safe re-upload: the new set is POSTed first, old images deleted after,
 *   so a failure leaves duplicates, never a loss.
 * One operation at a time: `isBusy` locks the grid. `status` fits `useAutosaveToast`.
 */
export function useImageAutosave({
	images,
	isServerLoading = false,
	addImages,
	removeImage,
	setPrimaryImage,
	enabled = true,
	reorderDebounceMs = 1000,
	onError
}: UseImageAutosaveOptions) {
	const [items, setItems] = useState<UploadImageItem[]>(() => toUploadItems(images));
	const [status, setStatus] = useState<TAutosaveStatus>("idle");
	const reorderTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
	const pendingOrder = useRef<UploadImageItem[] | null>(null);
	const latest = useRef({ images, addImages, removeImage, setPrimaryImage, onError });
	latest.current = { images, addImages, removeImage, setPrimaryImage, onError };
	const isSaving = status === "saving";

	// Server → grid whenever nothing is in flight or waiting
	useEffect(() => {
		if (isSaving || isServerLoading || pendingOrder.current) return;
		setItems((prev) => {
			revokePreviews(prev);
			return toUploadItems(images);
		});
	}, [images, isSaving, isServerLoading]);

	const run = useCallback(async (operation: () => Promise<void>) => {
		setStatus("saving");
		try {
			await operation();
			setStatus("saved");
		} catch (error) {
			setItems(toUploadItems(latest.current.images));
			setStatus("error");
			latest.current.onError?.(error);
		}
	}, []);

	const sendPendingOrder = useCallback(() => {
		clearTimeout(reorderTimer.current);
		const ordered = pendingOrder.current;
		pendingOrder.current = null;
		if (!ordered || isSameOrder(ordered, toUploadItems(latest.current.images)))
			return Promise.resolve();
		return run(async () => {
			const {
				addImages: add,
				removeImage: remove,
				setPrimaryImage: setPrimary
			} = latest.current;
			const oldIds = ordered.flatMap((item) =>
				item.kind === "uploaded" ? [item.id] : []
			);
			const created = await add(await resolveFiles(ordered));
			await Promise.all(oldIds.map((id) => remove(id)));
			if (created[0]) await setPrimary(created[0].id);
		});
	}, [run]);

	const handleAdd = (files: File[]) => {
		if (!enabled || !files.length) return;
		const hadImages = items.some((item) => item.kind === "uploaded");
		setItems((prev) => [...prev, ...toPending(files)]);
		void run(async () => {
			const created = await latest.current.addImages(files);
			if (!hadImages && created[0]) await latest.current.setPrimaryImage(created[0].id);
		});
	};

	const handleRemove = (id: string) => {
		if (!enabled) return;
		const wasPrimary = items[0] !== undefined && getUploadItemId(items[0]) === id;
		const rest = items.filter((item) => getUploadItemId(item) !== id);
		setItems(rest);
		void run(async () => {
			await latest.current.removeImage(id);
			const next = rest[0];
			if (wasPrimary && next?.kind === "uploaded")
				await latest.current.setPrimaryImage(next.id);
		});
	};

	const handleReorder = (reordered: UploadImageItem[]) => {
		setItems(reordered);
		if (!enabled) return;
		pendingOrder.current = reordered;
		clearTimeout(reorderTimer.current);
		reorderTimer.current = setTimeout(() => void sendPendingOrder(), reorderDebounceMs);
	};

	// Leaving with a reorder still waiting: send it, don't drop it
	useEffect(
		() => () => {
			if (pendingOrder.current) void sendPendingOrder();
		},
		[sendPendingOrder]
	);

	return {
		items,
		status,
		isBusy: isSaving || isServerLoading,
		handleAdd,
		handleRemove,
		handleReorder
	};
}
