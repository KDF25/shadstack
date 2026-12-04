import { ActionButton } from "./action-button";
import { FileIcon, MessagesSquareIcon, PaperclipIcon, SendIcon } from "lucide-react";
import {
	type ChangeEvent,
	type KeyboardEvent,
	type ReactNode,
	useEffect,
	useRef
} from "react";

import { cn } from "../lib/cn";
import { getInitials } from "../lib/initials";
import { useUIMessages } from "../provider/ui-provider";
import { Avatar, AvatarFallback, AvatarImage } from "./avatar";
import { Badge } from "./badge";
import { Button } from "./button";
import { LoadMoreTrigger, type LoadMoreTriggerProps } from "./load-more-trigger";
import { Tabs, TabsList, TabsTrigger } from "./tabs";

/*
 * Chat building blocks. Data, sockets and read receipts stay in your app:
 * the components only lay things out and report events.
 */

export type ChatAvatarProps = { name: string; src?: string | null; className?: string };

export function ChatAvatar({ name, src, className }: ChatAvatarProps) {
	return (
		<Avatar className={cn("size-10 shrink-0 border", className)}>
			{src ? <AvatarImage src={src} alt={name} /> : null}
			<AvatarFallback>{getInitials(name, 2)}</AvatarFallback>
		</Avatar>
	);
}

export type ChatLayoutProps = {
	list: ReactNode;
	window: ReactNode;
	/** Narrow screens show one column: the window when a chat is selected */
	isWindowActive: boolean;
	className?: string;
};

/** Two columns (chat list | conversation) from `md`; one of them on phones. */
export function ChatLayout({ list, window, isWindowActive, className }: ChatLayoutProps) {
	return (
		<div
			data-slot="chat-layout"
			className={cn(
				"grid min-h-0 flex-1 gap-3 md:grid-cols-[18rem_minmax(0,1fr)]",
				className
			)}
		>
			<div
				className={cn(
					"min-h-0 flex-col gap-2 md:flex md:border-e md:pe-3",
					isWindowActive ? "hidden" : "flex"
				)}
			>
				{list}
			</div>
			<div className={cn("min-h-0 flex-col md:flex", isWindowActive ? "flex" : "hidden")}>
				{window}
			</div>
		</div>
	);
}

export type ChatListProps = {
	header?: ReactNode;
	children: ReactNode;
	className?: string;
};

/** Scrollable chat list with an optional header (tabs, search). */
export function ChatList({ header, children, className }: ChatListProps) {
	return (
		<>
			{header}
			<div
				className={cn(
					"scrollbar-thin flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto",
					className
				)}
			>
				{children}
			</div>
		</>
	);
}

export type ChatTab<T extends string> = { value: T; label: ReactNode; count: number };
export type ChatTabsProps<T extends string> = {
	tabs: ChatTab<T>[];
	value: T;
	onChange: (value: T) => void;
};

/** Chat list tabs with unread badges. */
export function ChatTabs<T extends string>({ tabs, value, onChange }: ChatTabsProps<T>) {
	return (
		<Tabs value={value} onValueChange={(next) => onChange(next as T)}>
			<TabsList className="w-full">
				{tabs.map((tab) => (
					<TabsTrigger key={tab.value} value={tab.value} className="gap-1.5">
						{tab.label}
						{tab.count > 0 ? (
							<Badge className="h-5 min-w-5 rounded-full px-1.5">{tab.count}</Badge>
						) : null}
					</TabsTrigger>
				))}
			</TabsList>
		</Tabs>
	);
}

export type ChatListItemProps = {
	title: string;
	subtitle?: ReactNode;
	avatar?: string | null;
	/** Last message preview as plain text */
	lastMessage?: ReactNode;
	time?: ReactNode;
	unreadCount?: number;
	isSelected?: boolean;
	onSelect: () => void;
};

export function ChatListItem({
	title,
	subtitle,
	avatar,
	lastMessage,
	time,
	unreadCount = 0,
	isSelected = false,
	onSelect
}: ChatListItemProps) {
	return (
		<button
			type="button"
			onClick={onSelect}
			aria-pressed={isSelected}
			className={cn(
				"flex w-full cursor-pointer items-center gap-3 rounded-lg p-2 text-start outline-none transition-colors hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/50",
				isSelected && "bg-accent"
			)}
		>
			<ChatAvatar name={title} src={avatar} />
			<span className="min-w-0 flex-1">
				<span className="flex items-center justify-between gap-2">
					<span className="truncate text-sm font-medium">{title}</span>
					{time ? (
						<span className="shrink-0 text-xs text-muted-foreground">{time}</span>
					) : null}
				</span>
				{subtitle ? (
					<span className="block truncate text-xs text-muted-foreground">{subtitle}</span>
				) : null}
				<span className="flex items-center justify-between gap-2">
					<span className="truncate text-xs text-muted-foreground">{lastMessage}</span>
					{unreadCount > 0 ? (
						<Badge className="h-5 min-w-5 shrink-0 rounded-full px-1.5">
							{unreadCount}
						</Badge>
					) : null}
				</span>
			</span>
		</button>
	);
}

export type ChatWindowProps = {
	header: ReactNode;
	children: ReactNode;
	input?: ReactNode;
	className?: string;
};

/** Conversation: header, message feed, input (none — read only). */
export function ChatWindow({ header, children, input, className }: ChatWindowProps) {
	return (
		<div
			data-slot="chat-window"
			className={cn("flex min-h-0 flex-1 flex-col", className)}
		>
			{header}
			{children}
			{input}
		</div>
	);
}

export type ChatHeaderProps = {
	title: string;
	subtitle?: ReactNode;
	avatar?: string | null;
	/** Start slot: "back to list" on phones */
	backAction?: ReactNode;
	/** End slot: menu, call button */
	actions?: ReactNode;
};

export function ChatHeader({
	title,
	subtitle,
	avatar,
	backAction,
	actions
}: ChatHeaderProps) {
	return (
		<div className="flex items-center gap-3 border-b pb-3">
			{backAction}
			<ChatAvatar name={title} src={avatar} />
			<div className="min-w-0 flex-1">
				<p className="truncate text-sm font-semibold">{title}</p>
				{subtitle ? (
					<p className="truncate text-xs text-muted-foreground">{subtitle}</p>
				) : null}
			</div>
			{actions}
		</div>
	);
}

export type ChatMessageListProps = {
	children: ReactNode;
	/** Loading older messages at the top */
	loadMore?: LoadMoreTriggerProps | null;
	/** Changes with a new last message: the feed scrolls to the bottom */
	scrollKey?: string | number;
	className?: string;
};

/** Message feed: older on top, newer at the bottom. */
export function ChatMessageList({
	children,
	loadMore,
	scrollKey,
	className
}: ChatMessageListProps) {
	const endRef = useRef<HTMLDivElement>(null);
	useEffect(() => {
		endRef.current?.scrollIntoView?.({ block: "end" });
	}, [scrollKey]);
	return (
		<div
			role="log"
			className={cn(
				"scrollbar-thin flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto py-3",
				className
			)}
		>
			{loadMore ? <LoadMoreTrigger {...loadMore} /> : null}
			{children}
			<div ref={endRef} />
		</div>
	);
}

export type ChatMessageProps = {
	/** Own message — on the end side */
	isOwn: boolean;
	time: ReactNode;
	/** Own messages: "sent" / "read" */
	status?: ReactNode;
	/** The bubble is fully visible — mark as read */
	onVisible?: () => void;
	children: ReactNode;
};

/** Message bubble. */
export function ChatMessage({
	isOwn,
	time,
	status,
	onVisible,
	children
}: ChatMessageProps) {
	const ref = useRef<HTMLDivElement>(null);
	const onVisibleRef = useRef(onVisible);
	onVisibleRef.current = onVisible;
	const isObserved = Boolean(onVisible);

	useEffect(() => {
		const element = ref.current;
		if (!isObserved || !element) return;
		if (typeof IntersectionObserver === "undefined") {
			onVisibleRef.current?.();
			return;
		}
		const observer = new IntersectionObserver(
			(entries) => {
				if (entries.some((entry) => entry.isIntersecting)) onVisibleRef.current?.();
			},
			{ threshold: 1 }
		);
		observer.observe(element);
		return () => observer.disconnect();
	}, [isObserved]);

	return (
		<div
			ref={ref}
			data-own={isOwn}
			className={cn("flex", isOwn ? "justify-end" : "justify-start")}
		>
			<div
				className={cn(
					"flex max-w-[85%] flex-col gap-1 rounded-2xl px-3 py-2 text-sm [overflow-wrap:anywhere] sm:max-w-[75%]",
					isOwn
						? "rounded-ee-sm bg-primary text-primary-foreground"
						: "rounded-es-sm bg-muted"
				)}
			>
				{children}
				<span
					className={cn(
						"self-end text-[11px]",
						isOwn ? "text-primary-foreground/80" : "text-muted-foreground"
					)}
				>
					{time}
					{status ? <> · {status}</> : null}
				</span>
			</div>
		</div>
	);
}

export type ChatFileKind = "photo" | "video" | "gif" | "file";
export type ChatMessageFileProps = {
	kind: ChatFileKind;
	name: string;
	url: string | null;
};

/** Attachment: image, video or a file link. */
export function ChatMessageFile({ kind, name, url }: ChatMessageFileProps) {
	if (url && (kind === "photo" || kind === "gif")) {
		return (
			<a href={url} target="_blank" rel="noreferrer">
				<img src={url} alt={name} className="max-h-60 rounded-lg" />
			</a>
		);
	}
	if (url && kind === "video") {
		return (
			<video src={url} controls className="max-h-60 rounded-lg">
				<track kind="captions" />
			</video>
		);
	}
	return (
		<a
			href={url ?? undefined}
			target="_blank"
			rel="noreferrer"
			download={name}
			className="flex items-center gap-2 underline"
		>
			<FileIcon className="size-4 shrink-0" />
			<span className="truncate">{name}</span>
		</a>
	);
}

export type ChatInputProps = {
	value: string;
	onChange: (value: string) => void;
	onSend: () => void;
	/** Without it there is no attach button */
	onAttach?: (files: File[]) => void;
	canSend?: boolean;
	isSending?: boolean;
	disabled?: boolean;
	placeholder?: string;
	/**
	 * Custom editor instead of the textarea — e.g. `<RichTextEditor />` from shadstack/editor.
	 * Then `value` / `onChange` are just forwarded by you.
	 */
	editor?: ReactNode;
	/** Enter sends, Shift+Enter makes a new line (textarea only). Default true */
	sendOnEnter?: boolean;
};

/** Message input: auto-growing textarea (or your editor), attachments and send button. */
export function ChatInput({
	value,
	onChange,
	onSend,
	onAttach,
	canSend = value.trim().length > 0,
	isSending = false,
	disabled = false,
	placeholder,
	editor,
	sendOnEnter = true
}: ChatInputProps) {
	const messages = useUIMessages();
	const fileInputRef = useRef<HTMLInputElement>(null);
	const textareaRef = useRef<HTMLTextAreaElement>(null);
	const sendable = !disabled && canSend && !isSending;

	// Auto height up to ~8 lines
	useEffect(() => {
		const textarea = textareaRef.current;
		if (!textarea) return;
		textarea.style.height = "auto";
		textarea.style.height = `${Math.min(textarea.scrollHeight, 200)}px`;
	}, [value]);

	const handleFiles = (event: ChangeEvent<HTMLInputElement>) => {
		const files = Array.from(event.target.files ?? []);
		event.target.value = "";
		if (files.length) onAttach?.(files);
	};

	const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
		if (
			!sendOnEnter ||
			event.key !== "Enter" ||
			event.shiftKey ||
			event.nativeEvent.isComposing
		)
			return;
		event.preventDefault();
		if (sendable) onSend();
	};

	return (
		<div data-slot="chat-input" className="flex items-end gap-2 border-t pt-3">
			{onAttach ? (
				<>
					<input
						ref={fileInputRef}
						type="file"
						multiple
						hidden
						aria-label={messages.chatAttach}
						onChange={handleFiles}
					/>
					<Button
						type="button"
						variant="ghost"
						size="icon"
						aria-label={messages.chatAttach}
						disabled={disabled || isSending}
						onClick={() => fileInputRef.current?.click()}
					>
						<PaperclipIcon />
					</Button>
				</>
			) : null}
			{editor ?? (
				<textarea
					ref={textareaRef}
					rows={1}
					value={value}
					disabled={disabled}
					placeholder={placeholder ?? messages.chatPlaceholder}
					onChange={(event) => onChange(event.target.value)}
					onKeyDown={handleKeyDown}
					className="scrollbar-thin min-h-9 flex-1 resize-none rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-xs outline-none transition-[color,box-shadow] placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:opacity-50 md:text-sm dark:bg-input/30 pointer-coarse:min-h-11"
				/>
			)}
			<ActionButton
				size="icon"
				aria-label={isSending ? messages.chatSending : messages.chatSend}
				disabled={!sendable}
				loading={isSending}
				onClick={onSend}
				icon={<SendIcon className="rtl:-scale-x-100" />}
			/>
		</div>
	);
}

/** Placeholder instead of the window (no chat selected) or in an empty conversation. */
export function ChatEmpty({ text, icon }: { text?: ReactNode; icon?: ReactNode }) {
	const messages = useUIMessages();
	return (
		<div className="flex flex-1 flex-col items-center justify-center gap-3 p-6 text-center text-sm text-muted-foreground">
			{icon ?? <MessagesSquareIcon className="size-10" />}
			<p>{text ?? messages.chatEmpty}</p>
		</div>
	);
}
