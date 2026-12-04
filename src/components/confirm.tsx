import { AlertDialog as AlertDialogPrimitive } from "@base-ui/react/alert-dialog";
import { type ReactNode, useEffect, useState } from "react";

import { cn } from "../lib/cn";
import {
	modalContentClassName,
	modalHandleClassName,
	overlayClassName
} from "../lib/modal";
import { useUIMessages } from "../provider/ui-provider";
import { buttonVariants } from "../variants/button";

export type ConfirmOptions = {
	title: ReactNode;
	description?: ReactNode;
	/** Confirm button text. Defaults to `messages.confirm` */
	confirmLabel?: ReactNode;
	/** Cancel button text. Defaults to `messages.cancel` */
	cancelLabel?: ReactNode;
	/** Red confirm button — for deletion and irreversible actions */
	destructive?: boolean;
};

type ConfirmRequest = ConfirmOptions & { resolve: (confirmed: boolean) => void };

let listener: ((request: ConfirmRequest | null) => void) | null = null;

/**
 * Asks for confirmation and waits for the answer: `if (await requestConfirm({ title: "Delete?" })) …`.
 * Requires a single `<ConfirmHost />` in the app root.
 */
export function requestConfirm(options: ConfirmOptions): Promise<boolean> {
	if (!listener) {
		console.warn("[shadstack] requestConfirm: <ConfirmHost /> is not mounted.");
		return Promise.resolve(false);
	}
	const notify = listener;
	return new Promise((resolve) => {
		let settled = false;
		notify({
			...options,
			resolve: (confirmed) => {
				if (settled) return;
				settled = true;
				notify(null);
				resolve(confirmed);
			}
		});
	});
}

/**
 * Renders `requestConfirm` dialogs. Mount once in the app root.
 * Adaptive: a bottom sheet with full-width buttons on mobile.
 */
export function ConfirmHost() {
	const messages = useUIMessages();
	const [request, setRequest] = useState<ConfirmRequest | null>(null);
	// The last request stays rendered during the close animation
	const [shown, setShown] = useState<ConfirmRequest | null>(null);

	useEffect(() => {
		listener = setRequest;
		return () => {
			listener = null;
		};
	}, []);

	useEffect(() => {
		if (request) setShown(request);
	}, [request]);

	return (
		<AlertDialogPrimitive.Root
			open={request !== null}
			onOpenChange={(open) => {
				if (!open) request?.resolve(false);
			}}
		>
			<AlertDialogPrimitive.Portal>
				<AlertDialogPrimitive.Backdrop className={overlayClassName} />
				<AlertDialogPrimitive.Popup
					data-slot="confirm-dialog"
					className={cn(modalContentClassName, "sm:max-w-md")}
				>
					<div aria-hidden className={modalHandleClassName} />
					<div className="flex flex-col gap-2">
						<AlertDialogPrimitive.Title className="text-lg font-semibold leading-none">
							{shown?.title}
						</AlertDialogPrimitive.Title>
						{shown?.description ? (
							<AlertDialogPrimitive.Description className="text-sm text-muted-foreground">
								{shown.description}
							</AlertDialogPrimitive.Description>
						) : null}
					</div>
					<div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
						<AlertDialogPrimitive.Close
							className={buttonVariants({ variant: "outline" })}
						>
							{shown?.cancelLabel ?? messages.cancel}
						</AlertDialogPrimitive.Close>
						<button
							type="button"
							className={buttonVariants({
								variant: shown?.destructive ? "destructive" : "default"
							})}
							onClick={() => request?.resolve(true)}
						>
							{shown?.confirmLabel ?? messages.confirm}
						</button>
					</div>
				</AlertDialogPrimitive.Popup>
			</AlertDialogPrimitive.Portal>
		</AlertDialogPrimitive.Root>
	);
}
