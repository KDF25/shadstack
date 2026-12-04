import { AlertCircleIcon, ImageUpIcon, XIcon } from "lucide-react";
import { useMemo } from "react";

import { cn } from "../lib/cn";
import { formatBytes } from "../lib/format-bytes";
import { formatMessage } from "../lib/format-message";
import { useUIMessages } from "../provider/ui-provider";
import { type FileWithPreview, useFileUpload } from "./use-file-upload";

export type ImageUploadProps = {
	/** Current image URL */
	value?: string | null;
	/** Picked file, or null when removed */
	onChange?: (file: File | null) => void;
	onFilesChange?: (files: FileWithPreview[]) => void;
	/** Bytes. Default 5 MB */
	maxSize?: number;
	accept?: string;
	disabled?: boolean;
	/** Image fit inside the frame. Default "contain" */
	fit?: "contain" | "cover";
	className?: string;
};

/** Single image picker with drop zone and preview (cover, avatar, logo). */
export function ImageUpload({
	value,
	onChange,
	onFilesChange,
	maxSize = 5 * 1024 * 1024,
	accept = "image/*",
	disabled = false,
	fit = "contain",
	className
}: ImageUploadProps) {
	const messages = useUIMessages();
	const initialFiles = useMemo(
		() =>
			value
				? [{ id: "initial", url: value, name: "image", size: 0, type: "image/*" }]
				: [],
		[value]
	);
	const [{ files, isDragging, errors }, actions] = useFileUpload({
		accept,
		maxSize,
		maxFiles: 1,
		initialFiles,
		onFilesChange: (next) => {
			onFilesChange?.(next);
			const first = next[0]?.file;
			onChange?.(first instanceof File ? first : null);
		}
	});
	const current = files[0];
	const previewUrl = current?.preview ?? null;

	return (
		<div data-slot="image-upload" className={cn("flex flex-col gap-2", className)}>
			<div className="relative">
				<div
					className={cn(
						"relative flex aspect-video min-h-48 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-xl border border-dashed p-4 transition-colors hover:bg-accent/50",
						"has-disabled:pointer-events-none has-disabled:opacity-50 has-[input:focus-visible]:border-ring has-[input:focus-visible]:ring-[3px] has-[input:focus-visible]:ring-ring/50",
						isDragging ? "border-primary bg-accent/50" : "border-input",
						previewUrl && "border-solid"
					)}
					onClick={actions.openFileDialog}
					onDragEnter={actions.handleDragEnter}
					onDragLeave={actions.handleDragLeave}
					onDragOver={actions.handleDragOver}
					onDrop={actions.handleDrop}
				>
					<input
						{...actions.getInputProps({ disabled })}
						aria-label={messages.uploadImageTitle}
						className="sr-only"
					/>
					{previewUrl ? (
						<img
							alt={current?.file.name ?? ""}
							className={cn(
								"absolute inset-0 size-full",
								fit === "cover" ? "object-cover" : "object-contain"
							)}
							src={previewUrl}
						/>
					) : (
						<div className="flex flex-col items-center justify-center px-4 py-3 text-center">
							<div
								aria-hidden
								className="mb-2 flex size-11 shrink-0 items-center justify-center rounded-full border bg-background"
							>
								<ImageUpIcon className="size-4 opacity-60" />
							</div>
							<p className="mb-1.5 text-sm font-medium">{messages.uploadImageTitle}</p>
							<p className="text-xs text-muted-foreground">
								{formatMessage(messages.uploadImageHint, {
									maxSize: formatBytes(maxSize)
								})}
							</p>
						</div>
					)}
				</div>
				{previewUrl && !disabled ? (
					<button
						type="button"
						aria-label={messages.removeImage}
						className="absolute end-3 top-3 z-10 flex size-8 cursor-pointer items-center justify-center rounded-full bg-black/60 text-white outline-none transition-[color,box-shadow] hover:bg-black/80 focus-visible:ring-[3px] focus-visible:ring-ring/50 pointer-coarse:size-10"
						onClick={(event) => {
							event.stopPropagation();
							if (current) actions.removeFile(current.id);
						}}
					>
						<XIcon aria-hidden className="size-4" />
					</button>
				) : null}
			</div>
			{errors.length > 0 ? (
				<p className="flex items-center gap-1 text-xs text-destructive" role="alert">
					<AlertCircleIcon className="size-3 shrink-0" />
					<span>{errors[0]}</span>
				</p>
			) : null}
		</div>
	);
}
