import {
	FileArchiveIcon,
	FileIcon,
	FileSpreadsheetIcon,
	FileTextIcon,
	HeadphonesIcon,
	ImageIcon,
	VideoIcon
} from "lucide-react";

/** Icon by MIME type / extension. */
export function FileTypeIcon({
	name = "",
	type = "",
	className = "size-4 opacity-60"
}: {
	name?: string;
	type?: string;
	className?: string;
}) {
	const lower = name.toLowerCase();
	const has = (...extensions: string[]) =>
		extensions.some((extension) => lower.endsWith(extension));
	let Icon = FileIcon;
	if (
		type.includes("pdf") ||
		type.includes("word") ||
		has(".pdf", ".doc", ".docx", ".txt", ".rtf")
	)
		Icon = FileTextIcon;
	else if (
		type.includes("zip") ||
		type.includes("archive") ||
		has(".zip", ".rar", ".7z", ".tar", ".gz")
	)
		Icon = FileArchiveIcon;
	else if (
		type.includes("excel") ||
		type.includes("spreadsheet") ||
		has(".xls", ".xlsx", ".csv")
	)
		Icon = FileSpreadsheetIcon;
	else if (type.startsWith("video/")) Icon = VideoIcon;
	else if (type.startsWith("audio/")) Icon = HeadphonesIcon;
	else if (type.startsWith("image/")) Icon = ImageIcon;
	return <Icon className={className} aria-hidden />;
}
