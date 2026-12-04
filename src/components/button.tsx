import { Button as ButtonPrimitive } from "@base-ui/react/button";
import type { ReactNode } from "react";

import { cn } from "../lib/cn";
import { type ButtonVariantProps, buttonVariants } from "../variants/button";
import { Spinner } from "./spinner";

export type ButtonProps = ButtonPrimitive.Props &
	ButtonVariantProps & {
		/** Shows a spinner, blocks clicks and sets `aria-busy` */
		loading?: boolean;
		/** Text shown instead of `children` while loading (e.g. "Saving…") */
		loadingText?: ReactNode;
	};

/**
 * Base button: variants, sizes and a plain loading state. For actions prefer `ActionButton`
 * (animated loading, icon slot, async `onClick`); use `Button` for `render` composition and toolbars.
 * Taller on touch screens; `fullWidth="mobile"` stretches it on narrow screens.
 * Compose with another element via `render`; for links use `buttonVariants` on the link itself.
 */
export function Button({
	className,
	variant,
	size,
	shape,
	fullWidth,
	loading = false,
	loadingText,
	disabled,
	children,
	...props
}: ButtonProps) {
	return (
		<ButtonPrimitive
			data-slot="button"
			className={cn(buttonVariants({ variant, size, shape, fullWidth }), className)}
			disabled={disabled || loading}
			aria-busy={loading || undefined}
			{...props}
		>
			{loading ? <Spinner /> : null}
			{loading && loadingText !== undefined ? loadingText : children}
		</ButtonPrimitive>
	);
}
