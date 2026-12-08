import { AlertDialog as AlertDialogPrimitive } from "@base-ui/react/alert-dialog";
import type { ComponentProps } from "react";

import { cn } from "../lib/cn";
import {
	type ModalSize,
	modalContentClassName,
	modalHandleClassName,
	modalSizeClassName,
	overlayClassName
} from "../lib/modal";
import { type ButtonVariantProps, buttonVariants } from "../variants/button";

/**
 * Modal that demands an answer: no close button, a backdrop click does not close it.
 * For a one-off "Are you sure?" prefer `requestConfirm`.
 */
export function AlertDialog(props: AlertDialogPrimitive.Root.Props) {
	return <AlertDialogPrimitive.Root data-slot="alert-dialog" {...props} />;
}

export function AlertDialogTrigger(props: AlertDialogPrimitive.Trigger.Props) {
	return <AlertDialogPrimitive.Trigger data-slot="alert-dialog-trigger" {...props} />;
}

export type AlertDialogContentProps = AlertDialogPrimitive.Popup.Props & {
	/** Max width from `sm` up. Default `sm` */
	size?: ModalSize;
};

/** Adaptive: a bottom sheet on mobile, a centered window from `sm` up. */
export function AlertDialogContent({
	className,
	size = "sm",
	children,
	...props
}: AlertDialogContentProps) {
	return (
		<AlertDialogPrimitive.Portal>
			<AlertDialogPrimitive.Backdrop
				data-slot="alert-dialog-overlay"
				className={overlayClassName}
			/>
			<AlertDialogPrimitive.Popup
				data-slot="alert-dialog-content"
				className={cn(modalContentClassName, modalSizeClassName[size], className)}
				{...props}
			>
				<div aria-hidden className={modalHandleClassName} />
				{children}
			</AlertDialogPrimitive.Popup>
		</AlertDialogPrimitive.Portal>
	);
}

export function AlertDialogHeader({ className, ...props }: ComponentProps<"div">) {
	return (
		<div
			data-slot="alert-dialog-header"
			className={cn("flex flex-col gap-2 text-left", className)}
			{...props}
		/>
	);
}

export function AlertDialogFooter({ className, ...props }: ComponentProps<"div">) {
	return (
		<div
			data-slot="alert-dialog-footer"
			className={cn("flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", className)}
			{...props}
		/>
	);
}

export function AlertDialogTitle({
	className,
	...props
}: AlertDialogPrimitive.Title.Props) {
	return (
		<AlertDialogPrimitive.Title
			data-slot="alert-dialog-title"
			className={cn("text-lg font-semibold leading-none", className)}
			{...props}
		/>
	);
}

export function AlertDialogDescription({
	className,
	...props
}: AlertDialogPrimitive.Description.Props) {
	return (
		<AlertDialogPrimitive.Description
			data-slot="alert-dialog-description"
			className={cn("text-sm text-muted-foreground", className)}
			{...props}
		/>
	);
}

export type AlertDialogCloseProps = AlertDialogPrimitive.Close.Props &
	Pick<ButtonVariantProps, "variant" | "size">;

/** Closes the dialog. Styled as a button: `variant` and `size` as in `Button`. */
export function AlertDialogClose({
	className,
	variant = "default",
	size = "default",
	...props
}: AlertDialogCloseProps) {
	return (
		<AlertDialogPrimitive.Close
			data-slot="alert-dialog-close"
			className={cn(buttonVariants({ variant, size }), className)}
			{...props}
		/>
	);
}
