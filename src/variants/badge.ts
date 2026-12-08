import { cva, type VariantProps } from "class-variance-authority";

/** Badge classes. A pure function — usable in server components too. */
export const badgeVariants = cva(
	"inline-flex w-fit shrink-0 items-center justify-center gap-1 overflow-hidden whitespace-nowrap rounded-md border px-2 py-0.5 text-xs font-medium transition-[color,box-shadow] [&>svg]:pointer-events-none [&>svg]:size-3",
	{
		variants: {
			variant: {
				default: "border-transparent bg-primary text-primary-foreground",
				secondary: "border-transparent bg-secondary text-secondary-foreground",
				outline: "text-foreground",
				destructive: "border-transparent bg-destructive/10 text-destructive",
				success: "border-transparent bg-success/15 text-success",
				warning:
					"border-transparent bg-warning/20 text-warning-foreground dark:text-warning",
				info: "border-transparent bg-primary/10 text-primary",
				/** Inverted: foreground background — the strongest neutral accent */
				solid: "border-transparent bg-foreground text-background",
				// Soft palette for categorical values (many statuses, tags, sources) where semantic tokens run out
				red: "border-transparent bg-red-500/15 text-red-700 dark:text-red-400",
				orange:
					"border-transparent bg-orange-500/15 text-orange-700 dark:text-orange-400",
				yellow:
					"border-transparent bg-yellow-500/20 text-yellow-800 dark:text-yellow-300",
				green: "border-transparent bg-green-500/15 text-green-700 dark:text-green-400",
				emerald:
					"border-transparent bg-emerald-500/15 text-emerald-700 dark:text-emerald-400",
				cyan: "border-transparent bg-cyan-500/15 text-cyan-700 dark:text-cyan-400",
				sky: "border-transparent bg-sky-500/15 text-sky-700 dark:text-sky-400",
				blue: "border-transparent bg-blue-500/15 text-blue-700 dark:text-blue-400",
				indigo:
					"border-transparent bg-indigo-500/15 text-indigo-700 dark:text-indigo-400",
				violet: "border-transparent bg-violet-500/15 text-violet-700 dark:text-violet-400"
			},
			size: {
				sm: "",
				md: "h-7 px-3 text-sm [&>svg]:size-3.5",
				lg: "h-9 px-4 text-base [&>svg]:size-4"
			}
		},
		defaultVariants: { variant: "default", size: "sm" }
	}
);

export type BadgeVariantProps = VariantProps<typeof badgeVariants>;
/** Badge variant name — for status configs */
export type BadgeVariant = NonNullable<BadgeVariantProps["variant"]>;
/** Badge size name */
export type BadgeSize = NonNullable<BadgeVariantProps["size"]>;
