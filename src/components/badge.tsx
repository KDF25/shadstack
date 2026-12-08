import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";

import { cn } from "../lib/cn";
import { type BadgeVariantProps, badgeVariants } from "../variants/badge";

export type BadgeProps = useRender.ComponentProps<"span"> & BadgeVariantProps;

/**
 * Short status or category label. Semantic variants (default, secondary, outline, destructive,
 * success, warning, info, solid) plus a soft palette (red … violet) for categorical values; sizes sm / md / lg.
 */
export function Badge({ className, variant, size, render, ...props }: BadgeProps) {
	return useRender({
		defaultTagName: "span",
		render,
		props: mergeProps<"span">(
			{ className: cn(badgeVariants({ variant, size }), className) },
			props
		),
		state: { slot: "badge", variant }
	});
}
