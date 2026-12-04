import { BellIcon, InboxIcon, MessageCircleIcon } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

import { cn } from "../lib/cn";
import { useUIMessages } from "../provider/ui-provider";
import { Button } from "./button";
import { HtmlPreviewer } from "./html-previewer";
import { LoadMoreTrigger, type LoadMoreTriggerProps } from "./load-more-trigger";

export type IndicatorButtonProps = ComponentProps<typeof Button> & {
	/** "Has new" dot */
	hasUnread?: boolean;
	/** Count badge instead of the dot (99+ above 99) */
	count?: number;
	/** Screen reader label */
	label: string;
	icon?: ReactNode;
};

/** Icon button with an unread dot / counter (header bell, chat, cart). Works as a popover trigger via `render`. */
export function IndicatorButton({
	hasUnread = false,
	count,
	label,
	icon,
	className,
	children,
	...props
}: IndicatorButtonProps) {
	return (
		<Button
			type="button"
			variant="ghost"
			size="icon"
			aria-label={label}
			className={cn("relative rounded-full", className)}
			{...props}
		>
			{icon ?? children}
			{count ? (
				<span className="absolute -end-0.5 -top-0.5 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-semibold text-white tabular-nums">
					{count > 99 ? "99+" : count}
				</span>
			) : hasUnread ? (
				<span
					data-slot="unread-dot"
					className="absolute end-1.5 top-1.5 size-2 rounded-full bg-destructive"
				/>
			) : null}
		</Button>
	);
}

export function NotificationBell({
	label,
	...props
}: Omit<IndicatorButtonProps, "label" | "icon"> & { label?: string }) {
	const messages = useUIMessages();
	return (
		<IndicatorButton
			label={label ?? messages.notifications}
			icon={<BellIcon />}
			{...props}
		/>
	);
}

export function ChatTrigger({
	label,
	...props
}: Omit<IndicatorButtonProps, "label" | "icon"> & { label?: string }) {
	const messages = useUIMessages();
	return (
		<IndicatorButton
			label={label ?? messages.chatOpen}
			icon={<MessageCircleIcon />}
			{...props}
		/>
	);
}

export type NotificationItemProps = {
	title?: ReactNode;
	text: ReactNode;
	date: ReactNode;
	isUnread?: boolean;
	icon?: ReactNode;
	onClick?: () => void;
};

/** Notification row: title, two-line text, date; unread highlighted. */
export function NotificationItem({
	title,
	text,
	date,
	isUnread = false,
	icon,
	onClick
}: NotificationItemProps) {
	return (
		<button
			type="button"
			onClick={onClick}
			data-unread={isUnread || undefined}
			className={cn(
				"flex w-full cursor-pointer items-start gap-3 rounded-lg border p-3 text-start outline-none transition-colors hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/50",
				isUnread && "border-primary/40 bg-primary/5"
			)}
		>
			<span
				className={cn(
					"flex size-9 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground [&_svg]:size-4",
					isUnread && "bg-primary/10 text-primary"
				)}
			>
				{icon ?? <InboxIcon />}
			</span>
			<span className="min-w-0 flex-1">
				{title ? (
					<span className="block truncate text-sm font-medium">{title}</span>
				) : null}
				<span className="line-clamp-2 text-sm text-muted-foreground">{text}</span>
			</span>
			<span className="shrink-0 text-xs text-muted-foreground">{date}</span>
		</button>
	);
}

export type NotificationListProps = {
	children: ReactNode;
	loadMore?: LoadMoreTriggerProps | null;
	className?: string;
};

/** Scrollable notification list with infinite loading at the bottom. */
export function NotificationList({
	children,
	loadMore,
	className
}: NotificationListProps) {
	return (
		<div
			className={cn(
				"scrollbar-thin flex min-h-0 flex-col gap-2 overflow-y-auto",
				className
			)}
		>
			{children}
			{loadMore ? <LoadMoreTrigger {...loadMore} /> : null}
		</div>
	);
}

export type NotificationDetailProps = {
	/** Notification HTML — rendered isolated (sandboxed iframe, no scripts) */
	html: string;
	title: string;
	date: ReactNode;
	emptyText?: string;
	footer?: ReactNode;
};

/** Opened notification: full text and date. */
export function NotificationDetail({
	html,
	title,
	date,
	emptyText,
	footer
}: NotificationDetailProps) {
	return (
		<div className="flex min-h-0 flex-col gap-3 overflow-y-auto">
			<span className="text-xs text-muted-foreground">{date}</span>
			<HtmlPreviewer html={html} title={title} emptyText={emptyText} />
			{footer ? <div className="text-sm text-muted-foreground">{footer}</div> : null}
		</div>
	);
}
