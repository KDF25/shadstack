import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { XIcon } from "lucide-react";
import type { ComponentProps } from "react";

import { cn } from "../lib/cn";
import {
	type ModalSize,
	modalContentClassName,
	modalHandleClassName,
	modalSizeClassName,
	overlayClassName
} from "../lib/modal";
import { useUIMessages } from "../provider/ui-provider";

/**
 * Modal dialog. On narrow screens it is a full-width bottom sheet that respects the safe area;
 * from `sm` it is a centered window. The switch is pure CSS, so it is SSR-safe.
 * For a swipe-to-dismiss sheet use `Drawer`.
 */
export function Dialog(props: DialogPrimitive.Root.Props) {
	return <DialogPrimitive.Root data-slot="dialog" {...props} />;
}

export function DialogTrigger(props: DialogPrimitive.Trigger.Props) {
	return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />;
}

export function DialogClose(props: DialogPrimitive.Close.Props) {
	return <DialogPrimitive.Close data-slot="dialog-close" {...props} />;
}

export type DialogContentProps = DialogPrimitive.Popup.Props & {
	/** Max width on desktop. Always full width on mobile */
	size?: ModalSize;
	/** Close button in the corner. Default `true` */
	showCloseButton?: boolean;
};

export function DialogContent({
	className,
	children,
	size = "md",
	showCloseButton = true,
	...props
}: DialogContentProps) {
	const messages = useUIMessages();

	return (
		<DialogPrimitive.Portal>
			<DialogPrimitive.Backdrop data-slot="dialog-overlay" className={overlayClassName} />
			<DialogPrimitive.Popup
				data-slot="dialog-content"
				className={cn(modalContentClassName, modalSizeClassName[size], className)}
				{...props}
			>
				<div aria-hidden className={modalHandleClassName} />
				{children}
				{showCloseButton ? (
					<DialogPrimitive.Close
						data-slot="dialog-close"
						className="absolute top-3 right-3 flex size-8 cursor-pointer items-center justify-center rounded-md opacity-70 outline-none transition-opacity hover:opacity-100 focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none sm:top-4 sm:right-4 [&_svg]:size-4"
					>
						<XIcon />
						<span className="sr-only">{messages.close}</span>
					</DialogPrimitive.Close>
				) : null}
			</DialogPrimitive.Popup>
		</DialogPrimitive.Portal>
	);
}

export function DialogHeader({ className, ...props }: ComponentProps<"div">) {
	return (
		<div
			data-slot="dialog-header"
			className={cn("flex flex-col gap-2 pr-8 text-left", className)}
			{...props}
		/>
	);
}

/** Dialog buttons: stacked full width on mobile (primary on top), in a row on the right on desktop. */
export function DialogFooter({ className, ...props }: ComponentProps<"div">) {
	return (
		<div
			data-slot="dialog-footer"
			className={cn("flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", className)}
			{...props}
		/>
	);
}

export function DialogTitle({ className, ...props }: DialogPrimitive.Title.Props) {
	return (
		<DialogPrimitive.Title
			data-slot="dialog-title"
			className={cn("text-lg font-semibold leading-none", className)}
			{...props}
		/>
	);
}

export function DialogDescription({
	className,
	...props
}: DialogPrimitive.Description.Props) {
	return (
		<DialogPrimitive.Description
			data-slot="dialog-description"
			className={cn("text-sm text-muted-foreground", className)}
			{...props}
		/>
	);
}
