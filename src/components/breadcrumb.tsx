import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { ChevronRightIcon, MoreHorizontalIcon } from "lucide-react";
import { type ComponentProps, Fragment, type ReactElement, type ReactNode } from "react";

import { cn } from "../lib/cn";
import { useUIMessages } from "../provider/ui-provider";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger
} from "./dropdown-menu";

export function Breadcrumb({ className, ...props }: ComponentProps<"nav">) {
	const messages = useUIMessages();
	return (
		<nav
			aria-label={messages.breadcrumb}
			data-slot="breadcrumb"
			className={className}
			{...props}
		/>
	);
}

export function BreadcrumbList({ className, ...props }: ComponentProps<"ol">) {
	return (
		<ol
			data-slot="breadcrumb-list"
			className={cn(
				"flex flex-wrap items-center gap-1.5 text-sm wrap-break-word text-muted-foreground sm:gap-2.5",
				className
			)}
			{...props}
		/>
	);
}

export function BreadcrumbItem({ className, ...props }: ComponentProps<"li">) {
	return (
		<li
			data-slot="breadcrumb-item"
			className={cn("inline-flex min-w-0 items-center gap-1.5", className)}
			{...props}
		/>
	);
}

/** Link item. Router links via `render={<Link href="…" />}`. */
export function BreadcrumbLink({
	className,
	render,
	...props
}: useRender.ComponentProps<"a">) {
	return useRender({
		defaultTagName: "a",
		props: mergeProps<"a">(
			{ className: cn("truncate transition-colors hover:text-foreground", className) },
			props
		),
		render,
		state: { slot: "breadcrumb-link" }
	});
}

export function BreadcrumbPage({ className, ...props }: ComponentProps<"span">) {
	return (
		<span
			data-slot="breadcrumb-page"
			role="link"
			aria-disabled="true"
			aria-current="page"
			className={cn("truncate font-normal text-foreground", className)}
			{...props}
		/>
	);
}

export function BreadcrumbSeparator({
	children,
	className,
	...props
}: ComponentProps<"li">) {
	return (
		<li
			data-slot="breadcrumb-separator"
			role="presentation"
			aria-hidden="true"
			className={cn("[&>svg]:size-3.5", className)}
			{...props}
		>
			{children ?? <ChevronRightIcon className="rtl:rotate-180" />}
		</li>
	);
}

export function BreadcrumbEllipsis({ className, ...props }: ComponentProps<"span">) {
	const messages = useUIMessages();
	return (
		<span
			data-slot="breadcrumb-ellipsis"
			className={cn("flex size-5 items-center justify-center [&>svg]:size-4", className)}
			{...props}
		>
			<MoreHorizontalIcon aria-hidden />
			<span className="sr-only">{messages.more}</span>
		</span>
	);
}

export type BreadcrumbsItem = {
	label: ReactNode;
	/** Without it — the current page */
	href?: string;
};

export type BreadcrumbsProps = {
	items: BreadcrumbsItem[];
	/** Router link element: `<Link />` from next/link or react-router. Receives `href` */
	linkAs?: ReactElement;
	/** Phones show the first and the last `mobileTail` items, the rest go into a menu. Default 1 */
	mobileTail?: number;
	className?: string;
};

/**
 * Ready breadcrumbs from an array. On phones the middle collapses into a "…" menu
 * (pure CSS breakpoint), on wider screens every item is shown.
 */
export function Breadcrumbs({
	items,
	linkAs,
	mobileTail = 1,
	className
}: BreadcrumbsProps) {
	const collapsible = items.length > mobileTail + 2;
	const hidden = collapsible ? items.slice(1, items.length - mobileTail) : [];
	const renderLink = (item: BreadcrumbsItem) =>
		item.href ? (
			<BreadcrumbLink href={item.href} render={linkAs}>
				{item.label}
			</BreadcrumbLink>
		) : (
			<BreadcrumbPage>{item.label}</BreadcrumbPage>
		);

	return (
		<Breadcrumb className={className}>
			<BreadcrumbList>
				{items.map((item, index) => {
					const isHidden = collapsible && index > 0 && index < items.length - mobileTail;
					return (
						<Fragment key={index}>
							{index > 0 ? (
								<BreadcrumbSeparator className={cn(isHidden && "max-sm:hidden")} />
							) : null}
							{collapsible && index === 1 ? (
								<>
									<BreadcrumbItem className="sm:hidden">
										<DropdownMenu>
											<DropdownMenuTrigger className="flex cursor-pointer items-center rounded-sm outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50">
												<BreadcrumbEllipsis />
											</DropdownMenuTrigger>
											<DropdownMenuContent align="start">
												{hidden.map((hiddenItem, hiddenIndex) => (
													<DropdownMenuItem
														key={hiddenIndex}
														render={hiddenItem.href ? (linkAs ?? <a />) : undefined}
														{...(hiddenItem.href ? { href: hiddenItem.href } : {})}
													>
														{hiddenItem.label}
													</DropdownMenuItem>
												))}
											</DropdownMenuContent>
										</DropdownMenu>
									</BreadcrumbItem>
									<BreadcrumbSeparator className="sm:hidden" />
								</>
							) : null}
							<BreadcrumbItem className={cn(isHidden && "max-sm:hidden")}>
								{renderLink(item)}
							</BreadcrumbItem>
						</Fragment>
					);
				})}
			</BreadcrumbList>
		</Breadcrumb>
	);
}
