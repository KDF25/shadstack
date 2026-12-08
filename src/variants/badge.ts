import { cva, type VariantProps } from "class-variance-authority";

/** Badge classes. A pure function — usable in server components too. */
export const badgeVariants = cva(
	"inline-flex w-fit shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-md border px-1.5 text-xs font-medium leading-normal transition-[color,box-shadow] focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 [&>svg]:pointer-events-none [&>svg]:shrink-0",
	{
		variants: {
			variant: {
				default:
					"border-transparent bg-primary text-primary-foreground [a&]:hover:bg-primary/90",
				secondary:
					"border-transparent bg-secondary text-secondary-foreground [a&]:hover:bg-secondary/90",
				outline: "text-foreground [a&]:hover:bg-accent [a&]:hover:text-accent-foreground",
				destructive:
					"border-transparent bg-destructive text-white focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 [a&]:hover:bg-destructive/90",
				success: "rounded-sm border-none bg-success/20 text-success",
				warning:
					"rounded-sm border-none bg-warning/20 text-warning-foreground dark:text-warning",
				info: "rounded-sm border-none bg-primary/15 text-primary",
				/** Inverted: foreground background — the strongest neutral accent */
				solid: "rounded-sm border-none bg-foreground text-background",
				// Soft palette for categorical values (many statuses, tags, sources) where semantic tokens run out
				red: "rounded-sm border-none bg-red-500/20 text-red-600",
				orange: "rounded-sm border-none bg-orange-500/20 text-orange-600",
				yellow: "rounded-sm border-none bg-yellow-500/20 text-yellow-600",
				green: "rounded-sm border-none bg-green-500/20 text-green-600",
				emerald: "rounded-sm border-none bg-emerald-500/20 text-emerald-600",
				cyan: "rounded-sm border-none bg-cyan-500/20 text-cyan-600",
				sky: "rounded-sm border-none bg-sky-500/20 text-sky-600",
				blue: "rounded-sm border-none bg-blue-500/20 text-blue-600",
				indigo: "rounded-sm border-none bg-indigo-500/20 text-indigo-600",
				violet: "rounded-sm border-none bg-violet-500/20 text-violet-600"
			},
			size: {
				/** Compact, text height */
				default: "",
				sm: "h-6 px-2.5 text-xs",
				md: "h-8 px-3.5 text-sm",
				lg: "h-10 px-4.5 text-base"
			}
		},
		defaultVariants: { variant: "default", size: "default" }
	}
);

export type BadgeVariantProps = VariantProps<typeof badgeVariants>;
/** Badge variant name — for status configs */
export type BadgeVariant = NonNullable<BadgeVariantProps["variant"]>;
/** Badge size name */
export type BadgeSize = NonNullable<BadgeVariantProps["size"]>;
