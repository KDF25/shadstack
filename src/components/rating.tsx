import { StarIcon } from "lucide-react";
import {
	type KeyboardEvent,
	type ReactElement,
	cloneElement,
	useRef,
	useState
} from "react";

import { cn } from "../lib/cn";
import { useUIMessages } from "../provider/ui-provider";

export type RatingProps = {
	value?: number;
	defaultValue?: number;
	onValueChange?: (value: number) => void;
	/** Number of stars. Default `5` */
	max?: number;
	readOnly?: boolean;
	disabled?: boolean;
	/** Highlight stars under the pointer before clicking. Default `true` */
	previewOnHover?: boolean;
	/** Star size */
	size?: "sm" | "default" | "lg";
	/** Custom icon instead of a star */
	icon?: ReactElement<{ className?: string }>;
	className?: string;
	"aria-invalid"?: boolean;
	"aria-describedby"?: string;
	id?: string;
};

const sizeClassName = {
	sm: "[&_svg]:size-3.5",
	default: "[&_svg]:size-5",
	lg: "[&_svg]:size-6"
} as const;

/**
 * Star rating. Keyboard: ← / → change the value, Shift+arrow jumps to the ends.
 * Stars get a 44px hit area on touch screens.
 */
export function Rating({
	value: valueProp,
	defaultValue = 0,
	onValueChange,
	max = 5,
	readOnly = false,
	disabled = false,
	previewOnHover = true,
	size = "default",
	icon = <StarIcon />,
	className,
	id,
	...aria
}: RatingProps) {
	const messages = useUIMessages();
	const [uncontrolled, setUncontrolled] = useState(defaultValue);
	const value = valueProp ?? uncontrolled;
	const [hover, setHover] = useState<number | null>(null);
	const container = useRef<HTMLDivElement>(null);
	const interactive = !readOnly && !disabled;

	const setValue = (next: number) => {
		if (!interactive) return;
		if (valueProp === undefined) setUncontrolled(next);
		onValueChange?.(next);
	};

	const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
		if (!interactive) return;
		let next = value;
		if (event.key === "ArrowRight" || event.key === "ArrowUp")
			next = event.shiftKey ? max : Math.min(max, value + 1);
		else if (event.key === "ArrowLeft" || event.key === "ArrowDown")
			next = event.shiftKey ? 1 : Math.max(1, value - 1);
		else return;
		event.preventDefault();
		setValue(next);
		container.current?.querySelectorAll("button")[next - 1]?.focus();
	};

	const preview = previewOnHover && interactive ? (hover ?? value) : value;

	return (
		<div
			ref={container}
			id={id}
			role="radiogroup"
			aria-label={messages.rating}
			aria-readonly={readOnly || undefined}
			aria-disabled={disabled || undefined}
			{...aria}
			onMouseLeave={() => setHover(null)}
			className={cn(
				"inline-flex items-center gap-0.5 text-warning",
				sizeClassName[size],
				disabled && "opacity-50",
				className
			)}
		>
			{Array.from({ length: max }, (_, index) => {
				const starValue = index + 1;
				const active = starValue <= preview;
				return (
					<button
						key={starValue}
						type="button"
						role="radio"
						aria-checked={value === starValue}
						aria-label={`${starValue} / ${max}`}
						tabIndex={
							interactive
								? value === starValue || (value === 0 && index === 0)
									? 0
									: -1
								: -1
						}
						disabled={!interactive}
						onClick={() => setValue(starValue)}
						onMouseEnter={() => interactive && setHover(starValue)}
						onKeyDown={handleKeyDown}
						className={cn(
							"relative rounded-full p-0.5 outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-default [&_svg]:shrink-0",
							interactive && "cursor-pointer",
							"pointer-coarse:after:absolute pointer-coarse:after:-inset-2.5 pointer-coarse:after:content-['']"
						)}
					>
						{cloneElement(icon, {
							className: cn(
								"transition-colors duration-200",
								active ? "fill-current" : "text-muted-foreground/50"
							)
						})}
					</button>
				);
			})}
		</div>
	);
}
