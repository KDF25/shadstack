import { ActionButton } from "../components/action-button";
import {
	AlertCircleIcon,
	DownloadIcon,
	FileIcon,
	Trash2Icon,
	UploadIcon
} from "lucide-react";
import { useMemo } from "react";

import { Button } from "../components/button";
import { cn } from "../lib/cn";
import { formatBytes } from "../lib/format-bytes";
import { formatMessage } from "../lib/format-message";
import { useUIMessages } from "../provider/ui-provider";
import { FileTypeIcon } from "./file-icon";
import { useDownloadFile } from "./use-download-file";
import {
	type FileMetadata,
	type FileWithPreview,
	useFileUpload
} from "./use-file-upload";

export type FileUploadProps = {
	/** Current files. Spreads straight from react-hook-form's `field` */
	value?: FileMetadata[];
	/** Every change as metadata; picked files carry `file` */
	onChange?: (files: FileMetadata[]) => void;
	onFilesAdded?: (files: FileWithPreview[]) => void;
	onFileRemove?: (fileId: string) => void;
	/** Max size per file, bytes. Default 10 MB */
	maxSize?: number;
	maxFiles?: number;
	accept?: string;
	/** A request is running: buttons are disabled, new files dim */
	isLoading?: boolean;
	/** Id of the file being processed: only that row dims */
	loadingId?: string;
	readOnly?: boolean;
	disabled?: boolean;
	showRemoveAll?: boolean;
	showTitle?: boolean;
	className?: string;
};

const toMetadata = (item: FileWithPreview): FileMetadata =>
	item.file instanceof File
		? {
				id: item.id,
				name: item.file.name,
				size: item.file.size,
				type: item.file.type,
				url: item.preview ?? "",
				file: item.file
			}
		: item.file;

type FileRowProps = {
	item: FileWithPreview;
	busy: boolean;
	readOnly: boolean;
	onRemove: (id: string) => void;
};

function FileRow({ item, busy, readOnly, onRemove }: FileRowProps) {
	const messages = useUIMessages();
	const [{ isDownloading }, { download }] = useDownloadFile();
	const url = item.preview || (item.file instanceof File ? undefined : item.file.url);

	return (
		<li
			className={cn(
				"flex items-center justify-between gap-2 rounded-lg border bg-background p-2 pe-2.5 transition-opacity",
				busy && "opacity-60"
			)}
		>
			<div className="flex min-w-0 items-center gap-3">
				<div className="flex size-10 shrink-0 items-center justify-center rounded border">
					<FileTypeIcon name={item.file.name} type={item.file.type} />
				</div>
				<div className="flex min-w-0 flex-col">
					<p className="truncate text-sm font-medium">{item.file.name}</p>
					{item.file.size ? (
						<p className="text-xs text-muted-foreground">{formatBytes(item.file.size)}</p>
					) : null}
				</div>
			</div>
			<div className="flex shrink-0 items-center gap-1">
				{url ? (
					<ActionButton
						variant="ghost"
						size="icon-sm"
						aria-label={messages.download}
						disabled={busy}
						loading={isDownloading}
						onClick={() => download({ url, fileName: item.file.name })}
						icon={<DownloadIcon />}
					/>
				) : null}
				{readOnly ? null : (
					<Button
						type="button"
						variant="ghost"
						size="icon-sm"
						className="text-destructive hover:text-destructive"
						aria-label={messages.removeFile}
						disabled={busy}
						onClick={() => onRemove(item.id)}
					>
						<Trash2Icon />
					</Button>
				)}
			</div>
		</li>
	);
}

/** File list with a drop zone: pick, validate, download, remove. */
export function FileUpload({
	value,
	onChange,
	onFilesAdded,
	onFileRemove,
	maxSize = 10 * 1024 * 1024,
	maxFiles = 10,
	accept = "*",
	isLoading = false,
	loadingId,
	readOnly = false,
	disabled = false,
	showRemoveAll = true,
	showTitle = true,
	className
}: FileUploadProps) {
	const messages = useUIMessages();
	const initialFiles = useMemo(() => value ?? [], [value]);
	const [{ files, isDragging, errors }, actions] = useFileUpload({
		multiple: true,
		maxFiles,
		maxSize,
		accept,
		initialFiles,
		onFilesAdded,
		onFilesChange: (next) => onChange?.(next.map(toMetadata))
	});
	const locked = isLoading || disabled;

	const handleRemove = (id: string) => {
		actions.removeFile(id);
		onFileRemove?.(id);
	};

	return (
		<div data-slot="file-upload" className={cn("flex flex-col gap-2", className)}>
			<div
				onDragEnter={actions.handleDragEnter}
				onDragLeave={actions.handleDragLeave}
				onDragOver={actions.handleDragOver}
				onDrop={actions.handleDrop}
				data-dragging={isDragging || undefined}
				data-files={files.length > 0 || undefined}
				className="flex flex-col items-center rounded-xl border border-dashed border-input p-4 transition-colors not-data-files:justify-center has-[input:focus-visible]:border-ring has-[input:focus-visible]:ring-[3px] has-[input:focus-visible]:ring-ring/50 data-dragging:bg-accent/50"
			>
				{readOnly ? null : (
					<input
						{...actions.getInputProps({ disabled: locked })}
						className="sr-only"
						aria-label={messages.selectFiles}
					/>
				)}
				{files.length > 0 ? (
					<div className="flex w-full flex-col gap-3">
						{showTitle || (showRemoveAll && !readOnly) ? (
							<div className="flex flex-wrap items-center justify-between gap-2">
								{showTitle ? (
									<h3 className="truncate text-sm font-medium">
										{formatMessage(messages.uploadedCount, { count: files.length })}
									</h3>
								) : (
									<span />
								)}
								{showRemoveAll && !readOnly ? (
									<Button
										type="button"
										variant="outline"
										size="sm"
										onClick={actions.clearFiles}
										disabled={locked}
									>
										<Trash2Icon />
										{messages.removeAll}
									</Button>
								) : null}
							</div>
						) : null}
						<ul className="flex w-full flex-col gap-2">
							{files.map((item) => (
								<FileRow
									key={item.id}
									item={item}
									readOnly={readOnly || disabled}
									busy={
										(!!loadingId && loadingId === item.id) ||
										(isLoading && item.file instanceof File)
									}
									onRemove={handleRemove}
								/>
							))}
						</ul>
						{!readOnly && files.length < maxFiles ? (
							<div className="flex justify-end">
								<Button
									type="button"
									variant="outline"
									onClick={actions.openFileDialog}
									disabled={locked}
									fullWidth="mobile"
								>
									<UploadIcon />
									{messages.addFiles}
								</Button>
							</div>
						) : null}
					</div>
				) : (
					<div className="flex flex-col items-center justify-center py-2 text-center">
						<div
							className="mb-2 flex size-11 shrink-0 items-center justify-center rounded-full border bg-background"
							aria-hidden
						>
							<FileIcon className="size-4 opacity-60" />
						</div>
						<p className="mb-1.5 text-sm font-medium">
							{readOnly ? messages.uploadFilesEmpty : messages.uploadFilesTitle}
						</p>
						{readOnly ? null : (
							<>
								<p className="text-xs text-muted-foreground">
									{formatMessage(messages.uploadFilesHint, {
										maxFiles,
										maxSize: formatBytes(maxSize)
									})}
								</p>
								<Button
									type="button"
									variant="outline"
									className="mt-4"
									onClick={actions.openFileDialog}
									disabled={locked}
								>
									<UploadIcon />
									{messages.selectFiles}
								</Button>
							</>
						)}
					</div>
				)}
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
