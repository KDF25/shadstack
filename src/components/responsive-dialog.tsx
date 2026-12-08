import type { ReactElement, ReactNode } from "react";

import { cn } from "../lib/cn";
import type { ModalSize } from "../lib/modal";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger
} from "./dialog";

export type ResponsiveDialogProps = {
	/** Element that opens the dialog, e.g. `<Button />` */
	trigger?: ReactElement;
	/** Text of the trigger when `trigger` is an element without children */
	triggerLabel?: ReactNode;
	title: ReactNode;
	/** Shown under the title; with `hideDescription` — only for screen readers */
	description?: ReactNode;
	hideDescription?: boolean;
	/** Left of the title: "back" button and similar */
	headerAction?: ReactNode;
	/** Sticky footer with buttons */
	footer?: ReactNode;
	open?: boolean;
	onOpenChange?: (open: boolean) => void;
	/** Max width on desktop */
	size?: ModalSize;
	/** On mobile the sheet takes the full screen height (long forms, chats) */
	fullHeightOnMobile?: boolean;
	className?: string;
	/** Classes of the body around children: `p-0` when the content brings its own padding and scroll */
	bodyClassName?: string;
	/** Scrolls on its own between the sticky header and footer */
	children: ReactNode;
};

/**
 * Dialog with a fixed header and footer and a scrolling body:
 * centered window on desktop, bottom sheet (optionally full height) on mobile.
 * One markup for both — no media query in JS, safe for SSR.
 */
export function ResponsiveDialog({
	trigger,
	triggerLabel,
	title,
	description,
	hideDescription = false,
	headerAction,
	footer,
	open,
	onOpenChange,
	size = "md",
	fullHeightOnMobile = false,
	className,
	bodyClassName,
	children
}: ResponsiveDialogProps) {
	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			{trigger ? <DialogTrigger render={trigger}>{triggerLabel}</DialogTrigger> : null}
			<DialogContent
				size={size}
				className={cn(
					"flex flex-col gap-0 overflow-hidden p-0 sm:p-0",
					fullHeightOnMobile && "max-sm:h-[calc(100dvh-1rem)] max-sm:max-h-none",
					className
				)}
			>
				<DialogHeader className="shrink-0 border-b px-5 pt-1 pb-4 sm:p-6 sm:pr-12">
					<DialogTitle className="flex min-w-0 items-center gap-2">
						{headerAction}
						<span className="min-w-0 flex-1 truncate">{title}</span>
					</DialogTitle>
					{description ? (
						<DialogDescription className={cn(hideDescription && "sr-only")}>
							{description}
						</DialogDescription>
					) : null}
				</DialogHeader>
				<div
					className={cn(
						"scrollbar-thin flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain px-5 py-4 sm:px-6",
						bodyClassName
					)}
				>
					{children}
				</div>
				{footer ? (
					<DialogFooter className="shrink-0 border-t px-5 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:p-6">
						{footer}
					</DialogFooter>
				) : null}
			</DialogContent>
		</Dialog>
	);
}
