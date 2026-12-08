import { XIcon } from "lucide-react";
import { type ClipboardEvent, type KeyboardEvent, useState } from "react";

import { cn } from "../lib/cn";
import { formatMessage } from "../lib/format-message";
import { useUIMessages } from "../provider/ui-provider";
import { type BadgeSize, type BadgeVariantProps, badgeVariants } from "../variants/badge";

type BadgeVariant = NonNullable<BadgeVariantProps["variant"]>;

export type TagInputProps = {
	value?: string[];
	onChange?: (value: string[]) => void;
	onBlur?: () => void;
	placeholder?: string;
	disabled?: boolean;
	/** Keys that finish a tag. Default Enter and "," */
	delimiters?: string[];
	/** Commit the typed text on blur. Default true */
	addOnBlur?: boolean;
	/** Allow the same tag twice. Default false */
	allowDuplicates?: boolean;
	maxTags?: number;
	/** Normalize the list after every change: split, case, trim */
	normalize?: (value: string[]) => string[];
	/** Badge variant per tag — e.g. highlight invalid ones */
	getTagVariant?: (tag: string) => BadgeVariant;
	tagVariant?: BadgeVariant;
	/** Size of the tag badges. Default `md` */
	tagSize?: BadgeSize;
	/** Tags under the input (default) or inline with it */
	layout?: "stacked" | "inline";
	id?: string;
	name?: string;
	className?: string;
	"aria-invalid"?: boolean | "true" | "false";
	"aria-describedby"?: string;
};

const TAG_SIZE_CLASS: Record<BadgeSize, string> = {
	default: "h-7 gap-0.5 pe-0.5 ps-2.5 text-sm pointer-coarse:h-8",
	sm: "h-6 gap-0.5 pe-0.5 ps-2 text-xs pointer-coarse:h-7",
	md: "h-7 gap-0.5 pe-0.5 ps-2.5 text-sm pointer-coarse:h-8",
	lg: "h-8 gap-1 pe-1 ps-3 text-sm pointer-coarse:h-9"
};

/**
 * Free-form tags: type and press Enter / comma, paste a list, Backspace removes the last one.
 * No extra dependencies. Spreads from react-hook-form's `field` (value: string[]).
 */
export function TagInput({
	value = [],
	onChange,
	onBlur,
	placeholder,
	disabled = false,
	delimiters = ["Enter", ","],
	addOnBlur = true,
	allowDuplicates = false,
	maxTags,
	normalize,
	getTagVariant,
	tagVariant = "secondary",
	tagSize = "md",
	layout = "stacked",
	id,
	name,
	className,
	...aria
}: TagInputProps) {
	const messages = useUIMessages();
	const [draft, setDraft] = useState("");
	const full = maxTags !== undefined && value.length >= maxTags;

	const commit = (raw: string[]) => {
		const incoming = raw.map((tag) => tag.trim()).filter(Boolean);
		if (!incoming.length) return;
		let next = [...value];
		for (const tag of incoming) {
			if (maxTags !== undefined && next.length >= maxTags) break;
			if (allowDuplicates || !next.includes(tag)) next.push(tag);
		}
		if (normalize) next = normalize(next);
		onChange?.(next);
		setDraft("");
	};

	const remove = (index: number) => {
		const next = value.filter((_, current) => current !== index);
		onChange?.(normalize ? normalize(next) : next);
	};

	const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
		if (event.nativeEvent.isComposing) return;
		if (delimiters.includes(event.key)) {
			if (!draft.trim()) {
				if (event.key !== "Enter") event.preventDefault();
				return;
			}
			event.preventDefault();
			commit([draft]);
		} else if (event.key === "Backspace" && !draft && value.length) {
			remove(value.length - 1);
		}
	};

	const handlePaste = (event: ClipboardEvent<HTMLInputElement>) => {
		const text = event.clipboardData.getData("text");
		const separators = new RegExp(
			`[${["\n", "\t", ...delimiters.filter((key) => key.length === 1)].map((key) => `\\${key}`).join("")}]`
		);
		if (!separators.test(text)) return;
		event.preventDefault();
		commit(text.split(separators));
	};

	const tags = value.length ? (
		<ul className="flex flex-wrap gap-1.5">
			{value.map((tag, index) => (
				<li
					key={`${tag}-${index}`}
					className={cn(
						badgeVariants({ variant: getTagVariant?.(tag) ?? tagVariant }),
						TAG_SIZE_CLASS[tagSize]
					)}
				>
					{tag}
					{disabled ? null : (
						<button
							type="button"
							aria-label={formatMessage(messages.removeTag, { tag })}
							onClick={() => remove(index)}
							className="flex size-6 cursor-pointer items-center justify-center rounded-sm opacity-70 outline-none transition-opacity hover:opacity-100 focus-visible:ring-2 focus-visible:ring-ring/50"
						>
							<XIcon className="size-3" aria-hidden />
						</button>
					)}
				</li>
			))}
		</ul>
	) : null;

	const input = (
		<input
			id={id}
			value={draft}
			disabled={disabled || full}
			placeholder={full ? undefined : (placeholder ?? messages.addTag)}
			onChange={(event) => setDraft(event.target.value)}
			onKeyDown={handleKeyDown}
			onPaste={handlePaste}
			onBlur={() => {
				if (addOnBlur && draft.trim()) commit([draft]);
				onBlur?.();
			}}
			className={cn(
				layout === "inline"
					? "h-7 min-w-24 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed md:text-sm"
					: "h-9 w-full min-w-0 rounded-md border border-input bg-transparent px-3 text-base shadow-xs outline-none transition-[color,box-shadow] placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 pointer-coarse:h-11"
			)}
			{...aria}
		/>
	);

	return (
		<div
			data-slot="tag-input"
			className={cn(layout === "stacked" && "flex flex-col gap-2", className)}
		>
			{name
				? value.map((tag, index) => (
						<input key={`${tag}-${index}`} type="hidden" name={name} value={tag} />
					))
				: null}
			{layout === "inline" ? (
				<div
					className={cn(
						"flex min-h-9 w-full flex-wrap items-center gap-1.5 rounded-md border border-input bg-transparent px-2 py-1 shadow-xs transition-[color,box-shadow] focus-within:border-ring focus-within:ring-[3px] focus-within:ring-ring/50 has-aria-invalid:border-destructive dark:bg-input/30",
						disabled && "cursor-not-allowed opacity-50"
					)}
				>
					{value.length ? <div className="contents [&>ul]:contents">{tags}</div> : null}
					{input}
				</div>
			) : (
				<>
					{input}
					{tags}
				</>
			)}
		</div>
	);
}
