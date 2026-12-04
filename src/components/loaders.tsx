import type { ComponentProps, CSSProperties } from "react";

import { cn } from "../lib/cn";
import { useUIMessages } from "../provider/ui-provider";

export type DotsRingProps = Omit<ComponentProps<"span">, "children"> & {
	/** Number of dots. Default 8 */
	dots?: number;
	/** Dot diameter as a share of the ring size (0.2–0.4). Default 0.2 */
	dotScale?: number;
	/** Ring radius as a share of the size. Default 0.34 */
	radiusScale?: number;
	/** One revolution, ms. Default 1000 */
	duration?: number;
	/** Screen reader label; defaults to `messages.loading`. Pass "" inside a labelled control */
	label?: string;
};

const clamp = (value: number, min: number, max: number) =>
	Math.min(Math.max(value, min), max);

/**
 * Ring of pulsing dots — the loading indicator of `ActionButton`. Takes the current text color;
 * size it with `size-*` (default 1.25rem). Respects `prefers-reduced-motion`.
 */
export function DotsRing({
	className,
	style,
	dots = 8,
	dotScale = 0.2,
	radiusScale = 0.34,
	duration = 1000,
	label,
	...props
}: DotsRingProps) {
	const messages = useUIMessages();
	const count = Math.max(4, Math.floor(dots));
	const dot = clamp(dotScale, 0.2, 0.4);
	const radius = clamp(radiusScale, 0, 0.5 - dot / 2);
	const text = label ?? messages.loading;

	return (
		<span
			data-slot="dots-ring"
			role={text ? "status" : undefined}
			aria-label={text || undefined}
			aria-hidden={text ? undefined : true}
			className={cn("relative inline-block size-5 shrink-0", className)}
			style={style}
			{...props}
		>
			{Array.from({ length: count }, (_, index) => {
				const angle = (index / count) * Math.PI * 2;
				return (
					<span
						key={index}
						className="absolute block rounded-full bg-current motion-reduce:animate-none motion-reduce:opacity-60"
						style={
							{
								left: `${(50 + Math.sin(angle) * radius * 100).toFixed(2)}%`,
								top: `${(50 - Math.cos(angle) * radius * 100).toFixed(2)}%`,
								width: `${dot * 100}%`,
								height: `${dot * 100}%`,
								translate: "-50% -50%",
								animation: `shadstack-dots-ring ${duration}ms linear infinite`,
								animationDelay: `${((index - count) * duration) / count}ms`
							} as CSSProperties
						}
					/>
				);
			})}
		</span>
	);
}

export type TextDotsProps = ComponentProps<"span"> & {
	/** Number of dots. Default 3 */
	dots?: number;
};

/** Text with animated trailing dots: "Saving..." — the loading label of `ActionButton`. */
export function TextDots({ className, children, dots = 3, ...props }: TextDotsProps) {
	const count = Number.isFinite(dots) ? Math.max(1, Math.floor(dots)) : 3;
	return (
		<span
			data-slot="text-dots"
			className={cn("inline-flex items-baseline", className)}
			{...props}
		>
			<span>{children}</span>
			<span aria-hidden="true" className="inline-flex">
				{Array.from({ length: count }, (_, index) => (
					<span
						key={index}
						className="motion-reduce:animate-none"
						style={{
							animation: "shadstack-text-dots 1.4s infinite",
							animationDelay: `${0.2 * (index + 1)}s`
						}}
					>
						.
					</span>
				))}
			</span>
		</span>
	);
}
