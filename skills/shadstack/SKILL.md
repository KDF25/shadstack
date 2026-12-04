---
name: shadstack
description: Build UI with the shadstack React kit (shadcn/ui + Base UI + Tailwind v4) — adaptive components, react-hook-form fields, data tables, dialogs. Use whenever a project depends on "shadstack" and you create or change pages, forms, tables, modals or any UI.
---

# shadstack

The project uses **shadstack** — one npm package with adaptive React components on top of
shadcn/ui, Base UI and Tailwind CSS v4. Build UI from it instead of writing new primitives.

## Before writing UI

1. Look up the component in `references/components.md` (generated from the source: props, defaults,
   import paths). Do not guess props.
2. If the kit has it — use it. Do not create `components/ui/button.tsx`, do not import `@base-ui/react`
   or Radix directly (the ESLint preset `shadstack/eslint` reports it).
3. If the kit lacks it — compose it from kit components inside the app (a wrapper), keep the same
   adaptive rules (`references/responsive.md`).

## Imports

```tsx
import { Button, Card, DataTable, Dialog, requestConfirm } from "shadstack"; // client components
import { Form, FormField, FormSubmit } from "shadstack/form"; // react-hook-form
import { cn, buttonVariants } from "shadstack/utils"; // server-safe helpers
// heavy subpaths (optional peer deps — install the library before importing):
import { SmartTable, DataGridColumnHeader } from "shadstack/table"; // @tanstack/react-table, @dnd-kit/*
import { SeriesChart, KpiCard, ChartCard } from "shadstack/charts"; // recharts
import { RichTextEditor, RichTextPreview } from "shadstack/editor"; // @tiptap/*
import { FileUpload, ImageUpload, SortableImageUpload } from "shadstack/upload"; // @dnd-kit/*
import { DatePicker, DateRangePicker } from "shadstack/date"; // react-day-picker, date-fns
import { DatePickerInput, TimePickerInput } from "shadstack/date-field"; // react-aria-components
import { PhoneInput, CountrySelect } from "shadstack/phone"; // react-phone-number-input
import { PdfViewer } from "shadstack/pdf"; // react-pdf
import { Toaster, toast, useAutosaveToast } from "shadstack/toast"; // sonner
```

Fields from subpaths go into forms through `FormControlField`:
`<FormControlField name="phone" label="Phone" render={({ field }) => <PhoneInput {...field} />} />`.

Components already carry `"use client"`; in Next.js server components import only from `shadstack/utils`.
Components that take **functions as props** (`DataTable` columns, `Pagination.onPageChange`, everything in
`shadstack/form`, `requestConfirm`) must be rendered from a client component (`"use client"` file) —
React cannot pass functions from a server component.

## Setup (once per app)

```css
/* global CSS */
@import "tailwindcss";
@import "shadstack/styles.css";
```

```tsx
// app root
<UIProvider
	locale="en"
	/* BCP 47: Intl formatting */ messages={/* optional: kit strings, partial — see shadstack/locales */}
>
	{children}
	<ConfirmHost />
</UIProvider>
```

## Core patterns

- **Buttons:** `ActionButton` is the default for every action (submit, save, delete, retry, anything async):
  `<ActionButton type="submit" loading={isPending} loadingText="Saving" icon={<SaveIcon />}>Save</ActionButton>`.
  Return a Promise from `onClick` and the loading state is automatic. In forms use `FormSubmit` (an
  `ActionButton` bound to `isSubmitting`). Plain `Button` only as a `render` target, in toolbars of icon
  buttons, or where there is never a busy state.
- **Forms:** `references/forms.md`. One line per field: `<FormField name="email" label="Email" type="email" />`.
  Schemas (zod etc.) and submit logic stay in the app.
- **Lists of records:** `DataTable` with `mobile` roles on columns (`title`, `subtitle`, `field`,
  `actions`, `hidden`) — it turns into cards in narrow containers. Sorting, pagination and fetching
  are controlled from outside via props. Pair with `Pagination`.
- **States:** `LoadingState`, `EmptyState`, `ErrorState onRetry` — same height, no layout jumps.
- **Confirmation:** `if (await requestConfirm({ title, destructive: true })) { … }` — no local state.
- **Modals:** `Dialog` is a bottom sheet on mobile automatically; put buttons in `DialogFooter`.
- **Page structure:** `PageHeader` (title, description, actions) + `AutoGrid` for card grids.
- **Theming:** `references/theming.md` — override CSS variables, never hardcode colors
  (`bg-primary`, `text-muted-foreground`, not `bg-[#123]`).
- **Class merging:** always `cn()` when accepting `className`.
- **Composition:** triggers take a `render` prop, not `asChild`:
  `<DialogTrigger render={<Button variant="outline" />}>Open</DialogTrigger>`.
  Links are styled with `buttonVariants` (`<a className={buttonVariants()}>`), not rendered as buttons.
- **Menus and selects:** `DropdownMenuLabel` / `SelectLabel` must sit inside `DropdownMenuGroup` /
  `SelectGroup`; menu items use `onClick`. Pass `items` to `Select` so `SelectValue` shows labels.
- **Swipe sheets:** `Drawer` (swipe to dismiss) for mobile-first flows; `Dialog` already turns into a
  bottom sheet on narrow screens.

## References

- `references/components.md` — every component with props (generated).
- `references/forms.md` — forms with react-hook-form and zod.
- `references/responsive.md` — adaptive rules and container queries.
- `references/theming.md` — tokens, dark mode, brand themes.
