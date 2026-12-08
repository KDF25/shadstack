import type { ReactNode } from "react";

import { Button, type ButtonProps } from "./button";
import { DotsRing, TextDots } from "./loaders";
import { Spinner } from "./spinner";

export type ActionButtonProps = Omit<ButtonProps, "loadingText"> & {
	/** Busy state: mutation pending, form submitting. The button keeps no state of its own */
	loading?: boolean;
	/** Label while loading, shown with animated dots. Default — the label itself */
	loadingText?: ReactNode;
	/** Icon next to the label; replaced by the loader while busy (the button keeps its size) */
	icon?: ReactNode;
	/** Icon side. Default "start" */
	iconPosition?: "start" | "end";
	/** Loader look. Default "dots" */
	indicator?: "dots" | "spinner";
};

/**
 * The default button for actions — use it instead of `Button` for submit, save, delete,
 * anything that can be busy. On top of `Button` (all variants, sizes, `shape`, `fullWidth`,
 * `render`) it adds:
 * - animated loading by `loading`: dots ring in place of the icon, label with animated dots, `aria-busy`, clicks blocked;
 * - `icon` slot on either side; with no label it's an icon button (pass `aria-label`).
 *
 * `type` defaults to "button"; pass `type="submit"` in forms (or use `FormSubmit`).
 *
 * @example
 * ```tsx
 * <ActionButton type="submit" loading={isPending} loadingText="Saving" icon={<SaveIcon />}>Save</ActionButton>
 * <ActionButton variant="destructiveOutline" loading={isRemoving} onClick={remove}>Delete</ActionButton>
 * ```
 */
export function ActionButton({
	loading = false,
	loadingText,
	icon,
	iconPosition = "start",
	indicator = "dots",
	disabled,
	type = "button",
	children,
	className,
	...props
}: ActionButtonProps) {
	const busy = loading;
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

	return (
		<Button
			data-slot="action-button"
			type={type}
			disabled={disabled || busy}
			aria-busy={busy || undefined}
			className={className}
			{...props}
		>
			{iconPosition === "start" ? iconNode : null}
			{hasLabel ? busy ? <TextDots>{label}</TextDots> : <span>{label}</span> : null}
			{iconPosition === "end" ? iconNode : null}
		</Button>
	);
}
