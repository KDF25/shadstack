# Adaptive rules

shadstack components adapt out of the box. Follow the same rules in app code.

## Three tools, three jobs

| Tool                 | Use for                                   | Example                                                   |
| -------------------- | ----------------------------------------- | --------------------------------------------------------- |
| Container queries    | Anything that can live in a narrow column | `@container/card` on the root, `@md/card:flex-row` inside |
| Viewport breakpoints | Things tied to the screen                 | modal → bottom sheet below `sm`, page paddings            |
| `pointer-coarse:`    | Touch target size                         | `h-9 pointer-coarse:h-11`                                 |

Tailwind v4 container sizes: `@sm` 24rem, `@md` 28rem, `@lg` 32rem, `@xl` 36rem, `@2xl` 42rem,
`@3xl` 48rem, `@4xl` 56rem.

## What the kit components do

| Component                   | Narrow                                             | Wide                                     |
| --------------------------- | -------------------------------------------------- | ---------------------------------------- |
| `Dialog`, `ConfirmHost`     | bottom sheet, full-width buttons (viewport `< sm`) | centered window                          |
| `Sheet` (left/right)        | full width                                         | `max-w-sm`                               |
| `Drawer`                    | bottom sheet with swipe-to-dismiss                 | side panel `max-w-sm` (left/right)       |
| `NumberInput`               | − / + buttons grow on touch                        | same                                     |
| `Card`                      | smaller paddings, footer buttons stacked           | row of buttons on the right (`@md/card`) |
| `Field`, `FormField`        | label above                                        | label on the left (`@xl/field`)          |
| `FormActions`               | stacked, primary on top                            | row on the right (`@md/form`)            |
| `PageHeader`                | actions below the title, equal width               | actions on the right (`@2xl`)            |
| `DataTable`                 | list of cards                                      | table (`cardBreakpoint`, default `@2xl`) |
| `Pagination`                | "Page 3 of 20"                                     | page numbers (`@lg`)                     |
| `Tabs`                      | horizontal scroll                                  | inline                                   |
| `AutoGrid`                  | one column                                         | as many `minItemWidth` columns as fit    |
| `Button fullWidth="mobile"` | full width                                         | auto (`sm`)                              |

## Rules for app code

1. Switch layouts with CSS classes. `useMediaQuery` / `useIsMobile` return `false` during SSR and
   hydration — use them only for behavior CSS cannot express.
2. Tailwind class names must be complete literals. Use lookup objects, never template strings.
3. Use `dvh` / `svh` instead of `vh` for full-height mobile layouts; respect
   `env(safe-area-inset-bottom)` for fixed bottom UI.
4. Do not hide essential information in tooltips — touch screens have no hover.
5. Test every screen on 375px, 768px and 1280px.
