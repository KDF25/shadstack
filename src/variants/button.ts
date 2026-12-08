import { cva, type VariantProps } from "class-variance-authority";

/**
 * Button classes. A pure function without React: style a link
 * in a server component — `<Link className={buttonVariants({ variant: "outline" })}>`.
 */
export const buttonVariants = cva(
	[
		"group/button inline-flex shrink-0 cursor-pointer select-none items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all outline-none active:not-aria-[haspopup]:translate-y-px",
		"disabled:pointer-events-none disabled:opacity-50 aria-busy:cursor-progress",
		"focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50",
		"aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40",
		"[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"
	],
	{
		variants: {
			variant: {
				default: "bg-primary text-primary-foreground hover:bg-primary/90",
				secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
				outline:
					"border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50",
				ghost: "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
				destructive:
					"bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:bg-destructive/60 dark:focus-visible:ring-destructive/40",
				/** Destructive action that shouldn't shout: "Remove", "Cancel subscription" */
				destructiveOutline:
					"border border-destructive/40 bg-background text-destructive shadow-xs hover:bg-destructive/10 hover:text-destructive focus-visible:ring-destructive/20 dark:bg-input/30 dark:hover:bg-destructive/20",
				/** Selected outline button — an active filter or toggle-like choice */
				outlineActive:
					"border border-primary bg-primary/10 text-primary shadow-xs hover:bg-primary/15",
				/** Translucent surface over images or tinted page backgrounds */
				glass:
					"border border-border/60 bg-card/60 shadow-xs backdrop-blur-md hover:bg-card/80 supports-[backdrop-filter]:bg-card/50",
				/** Selected glass button */
				glassActive:
					"border border-primary/40 bg-primary/10 text-primary shadow-xs backdrop-blur-md hover:bg-primary/15 dark:bg-primary/15",
				link: "text-primary underline-offset-4 hover:underline",
				/** Muted text button for secondary controls (table headers, toolbars) */
				dim: "text-muted-foreground hover:text-foreground data-popup-open:text-foreground"
			},
			// On touch screens (pointer: coarse) the height grows to a finger-friendly size
			size: {
				sm: "h-8 gap-1.5 rounded-md px-3 pointer-coarse:h-10 has-[>svg]:px-2.5",
				default: "h-9 px-4 py-2 pointer-coarse:h-11 has-[>svg]:px-3",
				lg: "h-10 rounded-md px-6 pointer-coarse:h-12 has-[>svg]:px-4",
				/** Main action of a block: "Place order", "Pay" */
				xl: "h-11 rounded-xl px-6 text-base pointer-coarse:h-12 has-[>svg]:px-5",
				icon: "size-9 pointer-coarse:size-11",
				"icon-sm": "size-8 pointer-coarse:size-10"
			},
			/** Applied after size: `pill` overrides the size's radius */
			shape: {
				default: "",
				pill: "rounded-full"
			},
			fullWidth: {
				false: "",
				true: "w-full",
				/** Full width on narrow screens, auto width from `sm` */
				mobile: "w-full sm:w-auto"
			}
		},
		defaultVariants: {
			variant: "default",
			size: "default",
			shape: "default",
			fullWidth: false
		}
	}
);

export type ButtonVariantProps = VariantProps<typeof buttonVariants>;
