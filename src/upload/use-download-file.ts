import { useCallback, useState } from "react";

import { downloadBlob as saveBlob } from "../lib/format-bytes";

export type DownloadProgress = { loaded: number; total: number; percent: number };
export type DownloadState = {
	isDownloading: boolean;
	progress: DownloadProgress | null;
	error: string | null;
};
export type DownloadFileParams = { url: string; fileName: string };
export type DownloadActions = {
	download: (params: DownloadFileParams) => Promise<void>;
	downloadBlob: (params: { blob: Blob; fileName: string }) => void;
	reset: () => void;
};

const IDLE: DownloadState = { isDownloading: false, progress: null, error: null };

/** Downloads a URL as a file with progress (XHR), or saves a ready Blob. */
export function useDownloadFile(): [DownloadState, DownloadActions] {
	const [state, setState] = useState<DownloadState>(IDLE);

	const reset = useCallback(() => setState(IDLE), []);

	const downloadBlob = useCallback(
		({ blob, fileName }: { blob: Blob; fileName: string }) => {
			try {
				saveBlob(blob, fileName);
				setState({
					isDownloading: false,
					progress: { loaded: blob.size, total: blob.size, percent: 100 },
					error: null
				});
			} catch (error) {
				setState({
					isDownloading: false,
					progress: null,
					error: error instanceof Error ? error.message : "Download failed"
				});
			}
		},
		[]
	);

	const download = useCallback(async ({ url, fileName }: DownloadFileParams) => {
		if (!url) return;
		setState({
			isDownloading: true,
			progress: { loaded: 0, total: 0, percent: 0 },
			error: null
		});
		try {
			const blob = await new Promise<Blob>((resolve, reject) => {
				const xhr = new XMLHttpRequest();
				xhr.open("GET", url, true);
				xhr.responseType = "blob";
				xhr.onprogress = (event) => {
					if (!event.lengthComputable) return;
					setState((prev) => ({
						...prev,
						progress: {
							loaded: event.loaded,
							total: event.total,
							percent: Math.round((event.loaded / event.total) * 100)
						}
					}));
				};
				xhr.onload = () =>
					xhr.status >= 200 && xhr.status < 300
						? resolve(xhr.response as Blob)
						: reject(new Error(`HTTP ${xhr.status}`));
				xhr.onerror = () => reject(new Error("Network error"));
				xhr.send();
			});
			saveBlob(blob, fileName);
			setState({
				isDownloading: false,
				progress: { loaded: blob.size, total: blob.size, percent: 100 },
				error: null
			});
		} catch (error) {
			setState({
				isDownloading: false,
				progress: null,
				error: error instanceof Error ? error.message : "Download failed"
			});
		}
	}, []);

	return [state, { download, downloadBlob, reset }];
}
