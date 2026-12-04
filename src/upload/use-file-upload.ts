import {
	type ChangeEvent,
	type DragEvent,
	type InputHTMLAttributes,
	type Ref,
	useCallback,
	useEffect,
	useRef,
	useState
} from "react";

import { formatBytes } from "../lib/format-bytes";
import { formatMessage } from "../lib/format-message";
import { useUIMessages } from "../provider/ui-provider";

/** A file already stored on the server (or anywhere with a URL). */
export type FileMetadata = {
	id: string;
	name: string;
	size: number;
	type: string;
	url: string;
	/** The original File, when the item was just picked */
	file?: File;
};

export type FileWithPreview = {
	file: File | FileMetadata;
	id: string;
	preview?: string;
};

export type FileUploadOptions = {
	/** Only with `multiple`. Default Infinity */
	maxFiles?: number;
	/** Bytes. Default Infinity */
	maxSize?: number;
	/** Same syntax as `<input accept>`: "image/*,.pdf" */
	accept?: string;
	multiple?: boolean;
	initialFiles?: (FileMetadata | File)[];
	onFilesChange?: (files: FileWithPreview[]) => void;
	onFilesAdded?: (addedFiles: FileWithPreview[]) => void;
};

export type FileUploadState = {
	files: FileWithPreview[];
	isDragging: boolean;
	errors: string[];
};

export type FileUploadActions = {
	addFiles: (files: FileList | File[]) => void;
	removeFile: (id: string) => void;
	clearFiles: () => void;
	clearErrors: () => void;
	handleDragEnter: (event: DragEvent<HTMLElement>) => void;
	handleDragLeave: (event: DragEvent<HTMLElement>) => void;
	handleDragOver: (event: DragEvent<HTMLElement>) => void;
	handleDrop: (event: DragEvent<HTMLElement>) => void;
	handleFileChange: (event: ChangeEvent<HTMLInputElement>) => void;
	openFileDialog: () => void;
	getInputProps: (
		props?: InputHTMLAttributes<HTMLInputElement>
	) => InputHTMLAttributes<HTMLInputElement> & { ref: Ref<HTMLInputElement> };
};

const toItem = (file: File | FileMetadata): FileWithPreview => ({
	file,
	id: file instanceof File ? `${file.name}-${Date.now()}` : file.id,
	preview: file instanceof File ? undefined : file.url
});

const uniqueId = (file: File | FileMetadata) =>
	file instanceof File
		? `${file.name}-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
		: file.id;

const isAccepted = (file: File | FileMetadata, accept: string) => {
	if (accept === "*") return true;
	const extension = `.${file.name.split(".").pop() ?? ""}`.toLowerCase();
	return accept
		.split(",")
		.map((type) => type.trim())
		.some((type) => {
			if (type.startsWith(".")) return extension === type.toLowerCase();
			if (type.endsWith("/*"))
				return (file.type || "").startsWith(`${type.split("/")[0]}/`);
			return file.type === type;
		});
};

const revoke = (item: FileWithPreview) => {
	if (item.preview && item.file instanceof File) URL.revokeObjectURL(item.preview);
};

/**
 * File picking state: drag & drop, validation (size, type, count, duplicates), object-URL previews.
 * Knows nothing about uploading — wire `onFilesAdded` / `onFilesChange` to your API.
 */
export function useFileUpload(
	options: FileUploadOptions = {}
): [FileUploadState, FileUploadActions] {
	const {
		maxFiles = Infinity,
		maxSize = Infinity,
		accept = "*",
		multiple = false,
		initialFiles = [],
		onFilesChange,
		onFilesAdded
	} = options;
	const messages = useUIMessages();
	const [state, setState] = useState<FileUploadState>({
		files: initialFiles.map(toItem),
		isDragging: false,
		errors: []
	});
	const inputRef = useRef<HTMLInputElement>(null);

	// Sync with external data (e.g. loaded from the API); compared by count to avoid update loops
	useEffect(() => {
		if (initialFiles.length === 0) return;
		setState((prev) => {
			if (prev.files.length === initialFiles.length) return prev;
			return {
				...prev,
				files: initialFiles.map(
					(file) =>
						prev.files.find(
							(item) =>
								item.file === file ||
								(!(item.file instanceof File) &&
									!(file instanceof File) &&
									item.file.id === file.id)
						) ?? toItem(file)
				)
			};
		});
	}, [initialFiles]);

	const validate = useCallback(
		(file: File | FileMetadata): string | null => {
			if (file.size > maxSize)
				return formatMessage(messages.errorFileTooLarge, {
					name: file.name,
					maxSize: formatBytes(maxSize)
				});
			if (!isAccepted(file, accept))
				return formatMessage(messages.errorFileType, { name: file.name });
			return null;
		},
		[accept, maxSize, messages]
	);

	const resetInput = () => {
		if (inputRef.current) inputRef.current.value = "";
	};

	const clearFiles = useCallback(() => {
		state.files.forEach(revoke);
		resetInput();
		onFilesChange?.([]);
		setState((prev) => ({ ...prev, files: [], errors: [] }));
	}, [state.files, onFilesChange]);

	const addFiles = useCallback(
		(incoming: FileList | File[]) => {
			if (!incoming || incoming.length === 0) return;
			const list = Array.from(incoming);
			const errors: string[] = [];
			setState((prev) => ({ ...prev, errors: [] }));
			if (!multiple) clearFiles();

			if (
				multiple &&
				maxFiles !== Infinity &&
				state.files.length + list.length > maxFiles
			) {
				setState((prev) => ({
					...prev,
					errors: [formatMessage(messages.errorTooManyFiles, { count: maxFiles })]
				}));
				return;
			}

			const valid: FileWithPreview[] = [];
			list.forEach((file) => {
				// Duplicates are skipped silently
				if (
					multiple &&
					state.files.some(
						(item) => item.file.name === file.name && item.file.size === file.size
					)
				)
					return;
				if (multiple && file.size > maxSize) {
					errors.push(
						formatMessage(messages.errorFilesTooLarge, { maxSize: formatBytes(maxSize) })
					);
					return;
				}
				const error = validate(file);
				if (error) errors.push(error);
				else valid.push({ file, id: uniqueId(file), preview: URL.createObjectURL(file) });
			});

			if (valid.length > 0) {
				const next = multiple ? [...state.files, ...valid] : valid;
				onFilesAdded?.(valid);
				onFilesChange?.(next);
				setState((prev) => ({
					...prev,
					files: multiple ? [...prev.files, ...valid] : valid,
					errors: [...new Set(errors)]
				}));
			} else if (errors.length > 0) {
				setState((prev) => ({ ...prev, errors: [...new Set(errors)] }));
			}
			resetInput();
		},
		[
			state.files,
			maxFiles,
			multiple,
			maxSize,
			validate,
			clearFiles,
			onFilesChange,
			onFilesAdded,
			messages
		]
	);

	const removeFile = useCallback(
		(id: string) => {
			const target = state.files.find((item) => item.id === id);
			if (target) revoke(target);
			onFilesChange?.(state.files.filter((item) => item.id !== id));
			setState((prev) => ({
				...prev,
				files: prev.files.filter((item) => item.id !== id),
				errors: []
			}));
		},
		[state.files, onFilesChange]
	);

	const clearErrors = useCallback(
		() => setState((prev) => ({ ...prev, errors: [] })),
		[]
	);

	const handleDragEnter = useCallback((event: DragEvent<HTMLElement>) => {
		event.preventDefault();
		event.stopPropagation();
		setState((prev) => ({ ...prev, isDragging: true }));
	}, []);

	const handleDragLeave = useCallback((event: DragEvent<HTMLElement>) => {
		event.preventDefault();
		event.stopPropagation();
		if (event.currentTarget.contains(event.relatedTarget as Node)) return;
		setState((prev) => ({ ...prev, isDragging: false }));
	}, []);

	const handleDragOver = useCallback((event: DragEvent<HTMLElement>) => {
		event.preventDefault();
		event.stopPropagation();
	}, []);

	const handleDrop = useCallback(
		(event: DragEvent<HTMLElement>) => {
			event.preventDefault();
			event.stopPropagation();
			setState((prev) => ({ ...prev, isDragging: false }));
			if (inputRef.current?.disabled) return;
			const dropped = event.dataTransfer.files;
			if (!dropped?.length) return;
			addFiles(multiple ? dropped : [dropped[0]!]);
		},
		[addFiles, multiple]
	);

	const handleFileChange = useCallback(
		(event: ChangeEvent<HTMLInputElement>) => {
			if (event.target.files?.length) addFiles(event.target.files);
		},
		[addFiles]
	);

	const openFileDialog = useCallback(() => inputRef.current?.click(), []);

	const getInputProps = useCallback(
		(props: InputHTMLAttributes<HTMLInputElement> = {}) => ({
			...props,
			type: "file" as const,
			onChange: handleFileChange,
			accept: props.accept || accept,
			multiple: props.multiple ?? multiple,
			ref: inputRef
		}),
		[accept, multiple, handleFileChange]
	);

	return [
		state,
		{
			addFiles,
			removeFile,
			clearFiles,
			clearErrors,
			handleDragEnter,
			handleDragLeave,
			handleDragOver,
			handleDrop,
			handleFileChange,
			openFileDialog,
			getInputProps
		}
	];
}
