const UNITS = ["B", "KB", "MB", "GB", "TB"];

/** 1536 → "1.5 KB" */
export const formatBytes = (bytes: number, decimals = 1): string => {
	if (!Number.isFinite(bytes) || bytes <= 0) return "0 B";
	const index = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), UNITS.length - 1);
	const value = bytes / 1024 ** index;
	return `${Number(value.toFixed(index === 0 ? 0 : decimals))} ${UNITS[index]}`;
};

/** Saves a Blob as a file via a temporary link. Browser only. */
export const downloadBlob = (blob: Blob, fileName: string) => {
	const url = URL.createObjectURL(blob);
	const link = document.createElement("a");
	link.href = url;
	link.download = fileName;
	document.body.appendChild(link);
	link.click();
	link.remove();
	setTimeout(() => URL.revokeObjectURL(url), 0);
};
