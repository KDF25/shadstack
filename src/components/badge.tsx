import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";

import { cn } from "../lib/cn";
import { type BadgeVariantProps, badgeVariants } from "../variants/badge";

export type BadgeProps = useRender.ComponentProps<"span"> & BadgeVariantProps;

/** Short status or category label. Variants: default, secondary, outline, destructive, success, warning. */
export function Badge({ className, variant, render, ...props }: BadgeProps) {
	return useRender({
		defaultTagName: "span",
		render,
		props: mergeProps<"span">(
			{ className: cn(badgeVariants({ variant }), className) },
			props
		),
		state: { slot: "badge", variant }
	});
}
