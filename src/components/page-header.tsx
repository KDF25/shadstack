import type { ComponentProps, ReactNode } from "react";

import { cn } from "../lib/cn";

export type PageHeaderProps = Omit<ComponentProps<"header">, "title"> & {
	title: ReactNode;
	description?: ReactNode;
	/** Action buttons. In a narrow container they move under the title and stretch */
	actions?: ReactNode;
	/** Line above the title: breadcrumbs, a back link */
	eyebrow?: ReactNode;
	/** Counter next to the title (items in a cart, rows found). `0` and `undefined` hide it */
	count?: number;
	/** Accent bar under the title */
	accent?: boolean;
};

/**
 * Page or section header: title, description, actions.
 * In a narrow container actions go below the title at full width; from `@2xl` (42rem) they sit on the right.
 */
export function PageHeader({
	title,
	description,
	actions,
	eyebrow,
	count,
	accent = false,
	className,
	...props
}: PageHeaderProps) {
	return (
		<header
			data-slot="page-header"
			className={cn("@container/page-header", className)}
			{...props}
		>
			<div className="flex flex-col gap-4 @2xl/page-header:flex-row @2xl/page-header:items-end @2xl/page-header:justify-between">
				<div className="flex min-w-0 flex-col gap-1.5">
					{eyebrow ? (
						<div className="text-sm text-muted-foreground">{eyebrow}</div>
					) : null}
					<div className="flex items-start gap-3">
						<div className="flex w-fit min-w-0 flex-col gap-2">
							<h1 className="text-2xl font-semibold tracking-tight text-balance @2xl/page-header:text-3xl">
								{title}
							</h1>
							{accent ? (
								<span
									aria-hidden
									className="h-1 w-1/2 rounded-full bg-linear-to-r from-primary to-primary/20"
								/>
							) : null}
						</div>
						{count ? (
							<span className="mt-0.5 flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 px-2.5 text-sm font-semibold text-primary tabular-nums ring-1 ring-primary/25 ring-inset">
								{count}
							</span>
						) : null}
					</div>
					{description ? (
						<p className="max-w-prose text-sm text-muted-foreground @2xl/page-header:text-base">
							{description}
						</p>
					) : null}
				</div>
				{actions ? (
					<div className="flex flex-wrap gap-2 *:flex-1 @2xl/page-header:shrink-0 @2xl/page-header:flex-nowrap @2xl/page-header:*:flex-none">
						{actions}
					</div>
				) : null}
			</div>
		</header>
	);
}
