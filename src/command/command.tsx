import { Command as CommandPrimitive } from "cmdk";
import { Check, Search } from "lucide-react";
import type { ComponentProps, ComponentType, ReactNode, SVGProps } from "react";

import { Dialog, DialogContent, DialogTitle } from "../components/dialog";
import { cn } from "../lib/cn";
import { useUIMessages } from "../provider/ui-provider";

/** Filterable list with keyboard navigation. Inside a dialog use `CommandDialog`. */
export function Command({
	className,
	...props
}: ComponentProps<typeof CommandPrimitive>) {
	return (
		<CommandPrimitive
			data-slot="command"
			className={cn(
				"flex h-full w-full flex-col overflow-hidden rounded-md bg-popover text-popover-foreground",
				className
			)}
			{...props}
		/>
	);
}

export type CommandDialogProps = Omit<ComponentProps<typeof Dialog>, "children"> & {
	className?: string;
	/** Screen-reader title of the dialog. Defaults to `messages.search` */
	title?: ReactNode;
	children?: ReactNode;
};

/**
 * Command palette in a modal.
 * @example
 * <CommandDialog open={open} onOpenChange={setOpen}>
 *   <CommandInput placeholder="Search…" />
 *   <CommandList>
 *     <CommandEmpty>Nothing found</CommandEmpty>
 *     <CommandGroup heading="Pages">
 *       <CommandItem onSelect={…}>Orders</CommandItem>
 *     </CommandGroup>
 *   </CommandList>
 * </CommandDialog>
 */
export function CommandDialog({
	children,
	className,
	title,
	...props
}: CommandDialogProps) {
	const messages = useUIMessages();

	return (
		<Dialog {...props}>
			<DialogContent className={cn("overflow-hidden p-0 shadow-lg", className)}>
				<DialogTitle className="sr-only">{title ?? messages.search}</DialogTitle>
				<Command className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground [&_[cmdk-group]:not([hidden])_~[cmdk-group]]:pt-0 [&_[cmdk-group]]:px-2 [&_[cmdk-input-wrapper]_svg]:h-5 [&_[cmdk-input-wrapper]_svg]:w-5 [&_[cmdk-input]]:h-12 [&_[cmdk-item]]:px-2 [&_[cmdk-item]]:py-3 [&_[cmdk-item]_svg]:h-5 [&_[cmdk-item]_svg]:w-5">
					{children}
				</Command>
			</DialogContent>
		</Dialog>
	);
}

export type CommandInputProps = ComponentProps<typeof CommandPrimitive.Input> & {
	/** Icon before the input. Default — search */
	icon?: ComponentType<{ className?: string }>;
};

export function CommandInput({
	className,
	icon: Icon = Search,
	...props
}: CommandInputProps) {
	return (
		<div
			className="flex items-center px-3"
			cmdk-input-wrapper=""
			data-slot="command-input"
		>
			<Icon className="me-2 h-4 w-4 shrink-0 text-primary opacity-50" />
			<CommandPrimitive.Input
				className={cn(
					"flex h-9 w-full rounded-md bg-transparent py-1 text-sm text-foreground outline-hidden placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50",
					className
				)}
				{...props}
			/>
		</div>
	);
}

export function CommandList({
	className,
	...props
}: ComponentProps<typeof CommandPrimitive.List>) {
	return (
		<CommandPrimitive.List
			data-slot="command-list"
			className={cn(
				"scrollbar-thin max-h-[300px] overflow-y-auto overflow-x-hidden overscroll-y-contain",
				className
			)}
			{...props}
		/>
	);
}

export function CommandEmpty({
	className,
	...props
}: ComponentProps<typeof CommandPrimitive.Empty>) {
	return (
		<CommandPrimitive.Empty
			data-slot="command-empty"
			className={cn("py-6 text-center text-sm", className)}
			{...props}
		/>
	);
}

export function CommandGroup({
	className,
	...props
}: ComponentProps<typeof CommandPrimitive.Group>) {
	return (
		<CommandPrimitive.Group
			data-slot="command-group"
			className={cn(
				"overflow-hidden p-1.5 text-foreground [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground",
				className
			)}
			{...props}
		/>
	);
}

export function CommandSeparator({
	className,
	...props
}: ComponentProps<typeof CommandPrimitive.Separator>) {
	return (
		<CommandPrimitive.Separator
			data-slot="command-separator"
			className={cn("-mx-1.5 h-px bg-border", className)}
			{...props}
		/>
	);
}

export function CommandItem({
	className,
	...props
}: ComponentProps<typeof CommandPrimitive.Item>) {
	return (
		<CommandPrimitive.Item
			data-slot="command-item"
			className={cn(
				"relative flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm text-foreground outline-hidden data-[disabled=true]:pointer-events-none data-[selected=true]:bg-accent data-[disabled=true]:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
				"[&_svg:not([role=img]):not([class*=text-])]:opacity-60",
				className
			)}
			{...props}
		/>
	);
}

export function CommandShortcut({ className, ...props }: ComponentProps<"span">) {
	return (
		<span
			data-slot="command-shortcut"
			className={cn("ms-auto text-xs tracking-widest text-muted-foreground", className)}
			{...props}
		/>
	);
}

export type CommandCheckProps = SVGProps<SVGSVGElement> & {
	/** Default — check mark */
	icon?: ComponentType<{ className?: string }>;
};

/** Selected-item mark on the right of a `CommandItem`. */
export function CommandCheck({
	icon: Icon = Check,
	className,
	...props
}: CommandCheckProps) {
	return (
		<Icon
			data-slot="command-check"
			data-check="true"
			className={cn("ms-auto size-4 text-primary", className)}
			{...props}
		/>
	);
}
