import { Dialog as SheetPrimitive } from "@base-ui/react/dialog";
import { XIcon } from "lucide-react";
import type { ComponentProps } from "react";

import { cn } from "../lib/cn";
import { overlayClassName } from "../lib/modal";
import { useUIMessages } from "../provider/ui-provider";

/**
 * Side panel for filters, navigation, record details.
 * Side panels take the full width on narrow screens and are capped at `max-w-sm` from `sm`.
 */
export function Sheet(props: SheetPrimitive.Root.Props) {
	return <SheetPrimitive.Root data-slot="sheet" {...props} />;
}

export function SheetTrigger(props: SheetPrimitive.Trigger.Props) {
	return <SheetPrimitive.Trigger data-slot="sheet-trigger" {...props} />;
}

export function SheetClose(props: SheetPrimitive.Close.Props) {
	return <SheetPrimitive.Close data-slot="sheet-close" {...props} />;
}

const sideClassName = {
	right:
		"inset-y-0 right-0 h-full w-full border-l sm:max-w-sm data-closed:slide-out-to-right data-open:slide-in-from-right",
	left: "inset-y-0 left-0 h-full w-full border-r sm:max-w-sm data-closed:slide-out-to-left data-open:slide-in-from-left",
	top: "inset-x-0 top-0 h-auto max-h-[90dvh] border-b data-closed:slide-out-to-top data-open:slide-in-from-top",
	bottom:
		"inset-x-0 bottom-0 h-auto max-h-[90dvh] rounded-t-2xl border-t pb-[env(safe-area-inset-bottom)] data-closed:slide-out-to-bottom data-open:slide-in-from-bottom"
} as const;

export type SheetContentProps = SheetPrimitive.Popup.Props & {
	side?: keyof typeof sideClassName;
	showCloseButton?: boolean;
};

export function SheetContent({
	className,
	children,
	side = "right",
	showCloseButton = true,
	...props
}: SheetContentProps) {
	const messages = useUIMessages();

	return (
		<SheetPrimitive.Portal>
			<SheetPrimitive.Backdrop data-slot="sheet-overlay" className={overlayClassName} />
			<SheetPrimitive.Popup
				data-slot="sheet-content"
				className={cn(
					"fixed z-50 flex flex-col gap-4 overflow-y-auto bg-background shadow-lg outline-none transition ease-in-out data-open:animate-in data-closed:animate-out data-closed:duration-300 data-open:duration-500",
					sideClassName[side],
					className
				)}
				{...props}
			>
				{children}
				{showCloseButton ? (
					<SheetPrimitive.Close className="absolute top-3 right-3 flex size-8 cursor-pointer items-center justify-center rounded-md opacity-70 outline-none transition-opacity hover:opacity-100 focus-visible:ring-[3px] focus-visible:ring-ring/50 [&_svg]:size-4">
						<XIcon />
						<span className="sr-only">{messages.close}</span>
					</SheetPrimitive.Close>
				) : null}
			</SheetPrimitive.Popup>
		</SheetPrimitive.Portal>
	);
}

export function SheetHeader({ className, ...props }: ComponentProps<"div">) {
	return (
		<div
			data-slot="sheet-header"
			className={cn("flex flex-col gap-1.5 p-4 pr-12", className)}
			{...props}
		/>
	);
}

export function SheetBody({ className, ...props }: ComponentProps<"div">) {
	return (
		<div data-slot="sheet-body" className={cn("flex-1 px-4", className)} {...props} />
	);
}

export function SheetFooter({ className, ...props }: ComponentProps<"div">) {
	return (
		<div
			data-slot="sheet-footer"
			className={cn("mt-auto flex flex-col gap-2 p-4", className)}
			{...props}
		/>
	);
}

export function SheetTitle({ className, ...props }: SheetPrimitive.Title.Props) {
	return (
		<SheetPrimitive.Title
			data-slot="sheet-title"
			className={cn("font-semibold text-foreground", className)}
			{...props}
		/>
	);
}

export function SheetDescription({
	className,
	...props
}: SheetPrimitive.Description.Props) {
	return (
		<SheetPrimitive.Description
			data-slot="sheet-description"
			className={cn("text-sm text-muted-foreground", className)}
			{...props}
		/>
	);
}
