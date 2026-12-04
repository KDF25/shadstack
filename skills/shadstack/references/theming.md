# Theming

All colors are CSS variables defined in `shadstack/styles.css` and mapped to Tailwind via
`@theme inline`. Use semantic classes (`bg-primary`, `text-muted-foreground`, `border-border`),
never raw colors.

## Tokens

`background`, `foreground`, `card`, `popover`, `primary`, `secondary`, `muted`, `accent`,
`destructive`, `success`, `warning` (each with `-foreground`), `border`, `input`, `ring`,
`overlay`, and `--radius` (radii `sm`…`2xl` derive from it).

## Override

Put overrides **after** the import:

```css
@import "tailwindcss";
@import "shadstack/styles.css";

:root {
	--primary: oklch(0.55 0.2 260);
	--primary-foreground: oklch(0.98 0 0);
	--radius: 0.5rem;
}

.dark {
	--primary: oklch(0.7 0.16 260);
}
```

## Dark mode

Toggled by the `dark` class on any ancestor (usually `<html>`). Works with `next-themes`
(`attribute="class"`) or your own toggle.

## Several brands in one app

```css
[data-theme="ocean"] {
	--primary: oklch(0.6 0.13 220);
}
```

```tsx
<div data-theme="ocean">…</div>
```

## New tokens

Add a variable in `:root` and `.dark`, then map it:

```css
:root {
	--info: oklch(0.62 0.14 240);
}
@theme inline {
	--color-info: var(--info);
}
```
