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
					"border-transparent bg-warning/20 text-warning-foreground dark:text-warning"
			}
		},
		defaultVariants: { variant: "default" }
	}
);

export type BadgeVariantProps = VariantProps<typeof badgeVariants>;
