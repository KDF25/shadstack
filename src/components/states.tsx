import { AlertCircleIcon, InboxIcon } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

import { cn } from "../lib/cn";
import { useUIMessages, useUISlots } from "../provider/ui-provider";
import { Button } from "./button";
import { Spinner } from "./spinner";

type StateProps = Omit<ComponentProps<"div">, "title"> & {
	title?: ReactNode;
	description?: ReactNode;
	/** Custom icon instead of the default one */
	icon?: ReactNode;
	/** Buttons or links below the text */
	action?: ReactNode;
};

const stateClassName =
	"flex min-h-[220px] flex-1 flex-col items-center justify-center gap-3 p-6 text-center sm:min-h-[260px] sm:p-8";

function StateIcon({ children }: { children: ReactNode }) {
	return (
		<div className="flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground [&_svg]:size-6">
			{children}
		</div>
	);
}

/** Empty result. Same height as `LoadingState` and `ErrorState` — no layout jumps between states. */
export function EmptyState({
	title,
	description,
	icon,
	action,
	className,
	...props
}: StateProps) {
	const messages = useUIMessages();
	const slots = useUISlots();

	return (
		<div data-slot="empty-state" className={cn(stateClassName, className)} {...props}>
			{!icon && slots.emptyIcon ? (
				slots.emptyIcon
			) : (
				<StateIcon>{icon ?? <InboxIcon />}</StateIcon>
			)}
			<div className="flex max-w-sm flex-col gap-1">
				<h3 className="font-semibold">{title ?? messages.emptyTitle}</h3>
				<p className="text-sm text-muted-foreground">
					{description ?? messages.emptyDescription}
				</p>
			</div>
			{action ? (
				<div className="flex flex-wrap justify-center gap-2">{action}</div>
			) : null}
		</div>
	);
}

export type ErrorStateProps = StateProps & {
	/** Shows a "Try again" button */
	onRetry?: () => void;
};

/** Loading error with a retry button. */
export function ErrorState({
	title,
	description,
	icon,
	action,
	onRetry,
	className,
	...props
}: ErrorStateProps) {
	const messages = useUIMessages();
	const slots = useUISlots();

	return (
		<div
			data-slot="error-state"
			role="alert"
			className={cn(stateClassName, className)}
			{...props}
		>
			{!icon && slots.errorIcon ? (
				slots.errorIcon
			) : (
				<StateIcon>{icon ?? <AlertCircleIcon className="text-destructive" />}</StateIcon>
			)}
			<div className="flex max-w-sm flex-col gap-1">
				<h3 className="font-semibold">{title ?? messages.errorTitle}</h3>
				<p className="text-sm text-muted-foreground">
					{description ?? messages.errorDescription}
				</p>
			</div>
			{onRetry || action ? (
				<div className="flex flex-wrap justify-center gap-2">
					{onRetry ? (
						<Button variant="outline" onClick={onRetry}>
							{messages.retry}
						</Button>
					) : null}
					{action}
				</div>
			) : null}
		</div>
	);
}

/** Loading state for a block or a page. */
export function LoadingState({
	title,
	className,
	...props
}: Omit<StateProps, "icon" | "action" | "description">) {
	const messages = useUIMessages();
	const slots = useUISlots();

	return (
		<div
			data-slot="loading-state"
			aria-busy
			className={cn(stateClassName, className)}
			{...props}
		>
			{slots.loader ? (
				<>
					{slots.loader}
					<span className="sr-only">{title ?? messages.loading}</span>
				</>
			) : (
				<>
					<Spinner className="size-6 text-muted-foreground" />
					<p className="text-sm text-muted-foreground">{title ?? messages.loading}</p>
				</>
			)}
		</div>
	);
}
