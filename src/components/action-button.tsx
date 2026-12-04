import type { MouseEvent, ReactNode } from "react";
import { useEffect, useRef, useState } from "react";

import { Button, type ButtonProps } from "./button";
import { DotsRing, TextDots } from "./loaders";
import { Spinner } from "./spinner";

export type ActionButtonProps = Omit<ButtonProps, "onClick" | "loadingText"> & {
	/** Busy state from outside (mutation pending, form submitting) */
	loading?: boolean;
	/** Label while loading, shown with animated dots. Default — the label itself */
	loadingText?: ReactNode;
	/** Icon next to the label; replaced by the loader while busy (the button keeps its size) */
	icon?: ReactNode;
	/** Icon side. Default "start" */
	iconPosition?: "start" | "end";
	/** Loader look. Default "dots" */
	indicator?: "dots" | "spinner";
	/**
	 * Click handler. When it returns a Promise, the button shows the loading state
	 * until the promise settles — no `useState` for one-off actions.
	 */
	onClick?: (event: MouseEvent<HTMLButtonElement>) => unknown;
};

const isPromise = (value: unknown): value is PromiseLike<unknown> =>
	typeof value === "object" &&
	value !== null &&
	typeof (value as PromiseLike<unknown>).then === "function";

/**
 * The default button for actions — use it instead of `Button` for submit, save, delete,
 * anything that can be busy. On top of `Button` (all variants, sizes, `shape`, `fullWidth`,
 * `render`) it adds:
 * - animated loading: dots ring in place of the icon, label with animated dots, `aria-busy`, clicks blocked;
 * - async `onClick`: return a Promise and the loading state is handled for you;
 * - `icon` slot on either side; with no label it's an icon button (pass `aria-label`).
 *
 * `type` defaults to "button"; pass `type="submit"` in forms (or use `FormSubmit`).
 *
 * @example
 * ```tsx
 * <ActionButton type="submit" loading={isPending} loadingText="Saving" icon={<SaveIcon />}>Save</ActionButton>
 * <ActionButton variant="destructiveOutline" onClick={() => api.remove(id)}>Delete</ActionButton>
 * ```
 */
export function ActionButton({
	loading = false,
	loadingText,
	icon,
	iconPosition = "start",
	indicator = "dots",
	onClick,
	disabled,
	type = "button",
	children,
	className,
	...props
}: ActionButtonProps) {
	const [pending, setPending] = useState(false);
	const mounted = useRef(true);
	useEffect(
		() => () => {
			mounted.current = false;
		},
		[]
	);
	const busy = loading || pending;
	const label = busy && loadingText !== undefined ? loadingText : children;
	const hasLabel =
		label !== undefined && label !== null && label !== false && label !== "";
	// With a visible label the loader is decorative; an icon-only button announces "Loading"
	const loader =
		indicator === "spinner" ? (
			<Spinner aria-hidden={hasLabel || undefined} />
		) : (
			<DotsRing label={hasLabel ? "" : undefined} className="size-5" />
		);
	const iconNode = busy ? loader : icon;

	const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
		if (busy) return;
		const result = onClick?.(event);
		if (!isPromise(result)) return;
		setPending(true);
		const finish = () => {
			if (mounted.current) setPending(false);
		};
		// A rejection stays visible (unhandled) unless the handler catches it itself
		Promise.resolve(result).then(finish, (error: unknown) => {
			finish();
			throw error;
		});
	};

	return (
		<Button
			data-slot="action-button"
			type={type}
			disabled={disabled || busy}
			aria-busy={busy || undefined}
			className={className}
			onClick={handleClick}
			{...props}
		>
			{iconPosition === "start" ? iconNode : null}
			{hasLabel ? busy ? <TextDots>{label}</TextDots> : <span>{label}</span> : null}
			{iconPosition === "end" ? iconNode : null}
		</Button>
	);
}
