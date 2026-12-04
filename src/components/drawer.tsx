import { Drawer as DrawerPrimitive } from "@base-ui/react/drawer";
import { type ComponentProps, createContext, useContext, useMemo } from "react";

import { cn } from "../lib/cn";

type SwipeDirection = NonNullable<DrawerPrimitive.Root.Props["swipeDirection"]>;

type DrawerContextValue = {
	modal: DrawerPrimitive.Root.Props["modal"];
	swipeDirection: SwipeDirection;
	showSwipeHandle: boolean;
};

const DrawerContext = createContext<DrawerContextValue>({
	modal: true,
	swipeDirection: "down",
	showSwipeHandle: true
});

export type DrawerProps = DrawerPrimitive.Root.Props & {
	/** Visual grab handle. Default `true` */
	showSwipeHandle?: boolean;
};

/**
 * Sheet that slides from an edge and closes with a swipe — the native mobile pattern.
 * Default `swipeDirection="down"` (bottom sheet). Use it for mobile-first flows: filters, pickers, actions.
 */
export function Drawer({
	modal = true,
	swipeDirection = "down",
	showSwipeHandle = true,
	...props
}: DrawerProps) {
	const value = useMemo(
		() => ({ modal, swipeDirection, showSwipeHandle }),
		[modal, swipeDirection, showSwipeHandle]
	);

	return (
		<DrawerContext.Provider value={value}>
			<DrawerPrimitive.Root
				data-slot="drawer"
				modal={modal}
				swipeDirection={swipeDirection}
				{...props}
			/>
		</DrawerContext.Provider>
	);
}

export function DrawerTrigger(props: DrawerPrimitive.Trigger.Props) {
	return <DrawerPrimitive.Trigger data-slot="drawer-trigger" {...props} />;
}

export function DrawerClose(props: DrawerPrimitive.Close.Props) {
	return <DrawerPrimitive.Close data-slot="drawer-close" {...props} />;
}

export function DrawerContent({
	className,
	children,
	...props
}: DrawerPrimitive.Popup.Props) {
	const { modal, swipeDirection, showSwipeHandle } = useContext(DrawerContext);
	const swipeAxis = swipeDirection === "down" || swipeDirection === "up" ? "y" : "x";

	return (
		<DrawerPrimitive.Portal>
			{modal === true ? (
				<DrawerPrimitive.Backdrop
					data-slot="drawer-overlay"
					className="fixed inset-0 z-50 min-h-dvh bg-overlay opacity-[calc(1-var(--drawer-swipe-progress,0))] transition-opacity duration-450 ease-[cubic-bezier(0.32,0.72,0,1)] data-ending-style:pointer-events-none data-ending-style:opacity-0 data-starting-style:opacity-0 data-swiping:duration-0"
				/>
			) : null}
			<DrawerPrimitive.Viewport
				data-slot="drawer-viewport"
				data-modal={modal}
				className="pointer-events-none fixed inset-0 z-50 data-[modal=true]:pointer-events-auto"
			>
				<DrawerPrimitive.Popup
					data-slot="drawer-content"
					data-swipe-axis={swipeAxis}
					className={cn(
						"group/drawer pointer-events-auto fixed z-50 flex flex-col bg-background text-sm text-foreground shadow-lg outline-none",
						"transform-[translate3d(var(--translate-x,0px),var(--translate-y,0px),0)] transition-[transform,opacity] duration-450 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform",
						"data-starting-style:transform-(--closed-transform) data-ending-style:transform-(--closed-transform) data-swiping:duration-0",
						// vertical: full width, capped height, rounded top/bottom edge
						"data-[swipe-axis=y]:inset-x-0 data-[swipe-axis=y]:max-h-[calc(100dvh-4rem)]",
						"data-[swipe-direction=down]:bottom-0 data-[swipe-direction=down]:rounded-t-2xl data-[swipe-direction=down]:border-t data-[swipe-direction=down]:pb-[env(safe-area-inset-bottom)] data-[swipe-direction=down]:[--closed-transform:translate3d(0,calc(100%+2px),0)] data-[swipe-direction=down]:[--translate-y:var(--drawer-swipe-movement-y,0px)]",
						"data-[swipe-direction=up]:top-0 data-[swipe-direction=up]:rounded-b-2xl data-[swipe-direction=up]:border-b data-[swipe-direction=up]:[--closed-transform:translate3d(0,calc(-100%-2px),0)] data-[swipe-direction=up]:[--translate-y:var(--drawer-swipe-movement-y,0px)]",
						// horizontal: full height, full width on mobile, 24rem from sm
						"data-[swipe-axis=x]:inset-y-0 data-[swipe-axis=x]:w-full data-[swipe-axis=x]:sm:max-w-sm",
						"data-[swipe-direction=right]:right-0 data-[swipe-direction=right]:border-l data-[swipe-direction=right]:[--closed-transform:translate3d(calc(100%+2px),0,0)] data-[swipe-direction=right]:[--translate-x:var(--drawer-swipe-movement-x,0px)]",
						"data-[swipe-direction=left]:left-0 data-[swipe-direction=left]:border-r data-[swipe-direction=left]:[--closed-transform:translate3d(calc(-100%-2px),0,0)] data-[swipe-direction=left]:[--translate-x:var(--drawer-swipe-movement-x,0px)]",
						className
					)}
					{...props}
				>
					{showSwipeHandle && swipeAxis === "y" ? (
						<div
							aria-hidden
							data-slot="drawer-handle"
							className="flex h-5 shrink-0 cursor-grab items-center justify-center group-data-[swipe-direction=up]/drawer:order-last active:cursor-grabbing"
						>
							<div className="h-1.5 w-12 rounded-full bg-muted" />
						</div>
					) : null}
					<DrawerPrimitive.Content
						data-slot="drawer-body"
						className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain"
					>
						{children}
					</DrawerPrimitive.Content>
				</DrawerPrimitive.Popup>
			</DrawerPrimitive.Viewport>
		</DrawerPrimitive.Portal>
	);
}

export function DrawerHeader({ className, ...props }: ComponentProps<"div">) {
	return (
		<div
			data-slot="drawer-header"
			className={cn("flex shrink-0 flex-col gap-1 p-4 pb-2", className)}
			{...props}
		/>
	);
}

/** Drawer buttons, stacked full width. */
export function DrawerFooter({ className, ...props }: ComponentProps<"div">) {
	return (
		<div
			data-slot="drawer-footer"
			className={cn("mt-auto flex shrink-0 flex-col gap-2 p-4", className)}
			{...props}
		/>
	);
}

export function DrawerTitle({ className, ...props }: DrawerPrimitive.Title.Props) {
	return (
		<DrawerPrimitive.Title
			data-slot="drawer-title"
			className={cn("text-lg font-semibold leading-none", className)}
			{...props}
		/>
	);
}

export function DrawerDescription({
	className,
	...props
}: DrawerPrimitive.Description.Props) {
	return (
		<DrawerPrimitive.Description
			data-slot="drawer-description"
			className={cn("text-sm text-muted-foreground", className)}
			{...props}
		/>
	);
}
