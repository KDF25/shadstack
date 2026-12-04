# shadstack

**Adaptive, form-ready React UI kit on top of shadcn/ui, Base UI and Tailwind CSS v4.**
One package for every project instead of a diverging copy of `components/ui` in each repo.

- **Adaptive by default** — every component works from 320px phones to wide desktops.
  Layout switches are pure CSS, so there is no hydration mismatch with SSR.
- **Container-aware** — cards, fields, tables, headers and forms react to the width of _their
  container_, not the window. A table in a narrow sidebar becomes a list of cards even on desktop.
- **Touch-friendly** — on touch screens controls grow to ~44px, checkboxes get larger hit areas.
- **Forms first** — `shadstack/form` gives you label, control, hint, error and layout for
  react-hook-form in one line.
- **Data via props** — components never fetch. Sorting, pagination and loading state are yours.
- **Works everywhere** — Next.js App Router (components ship with `"use client"`) and Vite.
  No router or i18n library inside.
- **Agent-ready** — ships an agent skill and a generated component reference in the package;
  Storybook exposes an MCP server.

## Install

```bash
npm i shadstack
# forms (optional)
npm i react-hook-form
```

Requires React 18.3+ and Tailwind CSS v4.

Heavy parts live in separate entry points with **optional peer dependencies** — install only what
you import:

| Entry                  | What                                                                    | Install                                                                                                                 |
| ---------------------- | ----------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `shadstack`            | everything below that needs no extra library                            | —                                                                                                                       |
| `shadstack/form`       | react-hook-form fields, `useAutosave`                                   | `react-hook-form`                                                                                                       |
| `shadstack/table`      | DataGrid primitives, SmartTable (views, filters, infinite, drag & drop) | `@tanstack/react-table@8 @tanstack/react-virtual @dnd-kit/core @dnd-kit/sortable @dnd-kit/modifiers @dnd-kit/utilities` |
| `shadstack/charts`     | chart primitive, KPI cards, series, breakdown, funnel, heatmap, …       | `recharts@2`                                                                                                            |
| `shadstack/editor`     | RichTextEditor, preview, converters                                     | `@tiptap/react @tiptap/core @tiptap/starter-kit @tiptap/extension-text-align @tiptap/html html-react-parser`            |
| `shadstack/upload`     | FileUpload, ImageUpload, SortableImageUpload, ImageGallery              | `@dnd-kit/core @dnd-kit/sortable @dnd-kit/utilities`                                                                    |
| `shadstack/date`       | Calendar, DatePicker, DateRangePicker                                   | `react-day-picker@9 date-fns`                                                                                           |
| `shadstack/date-field` | typed DatePickerInput, TimePickerInput, Aria calendars                  | `react-aria-components @internationalized/date`                                                                         |
| `shadstack/phone`      | PhoneInput, CountrySelect                                               | `react-phone-number-input`                                                                                              |
| `shadstack/pdf`        | PdfViewer (client-only loading)                                         | `react-pdf`                                                                                                             |
| `shadstack/toast`      | Toaster, `toast`, `useAutosaveToast`                                    | `sonner`                                                                                                                |

```css
/* your global CSS */
@import "tailwindcss";
@import "shadstack/styles.css";
```

That's it — `styles.css` already tells Tailwind to scan the kit's components.

```tsx
// app root (layout.tsx / main.tsx)
import { ConfirmHost, UIProvider } from "shadstack";

export function Providers({ children }: { children: React.ReactNode }) {
	return (
		<UIProvider>
			{children}
			<ConfirmHost />
		</UIProvider>
	);
}
```

## Usage

```tsx
import { Button, Card, CardContent, CardHeader, CardTitle, DataTable, PageHeader } from "shadstack";

<PageHeader
  title="Customers"
  description="Everyone who signed up this month."
  actions={<Button>Add customer</Button>}
/>

<DataTable
  columns={[
    { id: "name", header: "Name", mobile: "title", cell: (row) => row.name },
    { id: "email", header: "Email", mobile: "subtitle", cell: (row) => row.email },
    { id: "plan", header: "Plan", cell: (row) => row.plan }
  ]}
  data={customers}
  getRowId={(row) => row.id}
  loading={isLoading}
/>
```

### Forms

```tsx
import { Form, FormActions, FormField, FormSubmit } from "shadstack/form";

<Form form={form} onSubmit={save}>
	<FormField name="email" label="Email" type="email" required />
	<FormField name="role" fieldType="select" label="Role" options={roles} />
	<FormField name="newsletter" fieldType="switch" label="Product updates" />
	<FormActions>
		<FormSubmit>Save</FormSubmit>
	</FormActions>
</Form>;
```

Field types: `text`, `number`, `password`, `textarea`, `select`, `radio`, `checkbox`, `switch`.
Custom controls go through `FormControlField` with the same label/error/layout.
See [skills/shadstack/references/forms.md](skills/shadstack/references/forms.md).

### Buttons

Use `ActionButton` for actions — it does everything `Button` does plus the parts every app re-implements:

```tsx
import { ActionButton } from "shadstack";

// loading from a mutation
<ActionButton type="submit" loading={isPending} loadingText="Saving" icon={<SaveIcon />}>
  Save
</ActionButton>

// async handler — loading state is automatic until the promise settles
<ActionButton variant="destructiveOutline" onClick={() => api.remove(id)}>
  Delete
</ActionButton>
```

Variants: `default`, `secondary`, `outline`, `outlineActive`, `ghost`, `destructive`, `destructiveOutline`,
`glass`, `glassActive`, `link`, `dim`. Sizes: `sm`, `default`, `lg`, `xl`, `icon`, `icon-sm`.
`shape="pill"`, `fullWidth="mobile"`. Plain `Button` stays for `render` composition and icon toolbars.

### Composition

Triggers take a `render` prop (Base UI), not `asChild`:

```tsx
<DialogTrigger render={<Button variant="outline" />}>Edit profile</DialogTrigger>
```

Links keep link semantics — style them with `buttonVariants`:

```tsx
<a href="/docs" className={buttonVariants({ variant: "outline" })}>
	Docs
</a>
```

### Confirmation without state

```tsx
import { requestConfirm } from "shadstack";

if (await requestConfirm({ title: "Delete project?", destructive: true })) {
	await deleteProject(id);
}
```

### Server components

Components are client components. Ones that take functions as props (`DataTable` columns,
`Pagination`, forms) must be rendered from a `"use client"` file — React cannot pass functions from a
server component. Pure helpers are available server-side:

```tsx
import Link from "next/link";
import { buttonVariants, cn } from "shadstack/utils";

<Link href="/pricing" className={cn(buttonVariants({ variant: "outline" }))}>
	Pricing
</Link>;
```

## Components

| Group                    | Components                                                                                                                                                                                                                                                                                      |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Primitives               | **ActionButton** (recommended: animated loading, async `onClick`, icon slot), Button, DotsRing, TextDots, Input, PasswordInput, NumberInput, Textarea, Label, Checkbox, Switch, RadioGroup, Select, Slider, Toggle, ToggleGroup, Badge, Separator, Skeleton, Spinner, Avatar, Alert, CopyButton |
| Selects & combos         | Combobox parts, Autocomplete, SearchSelect, AsyncSelect, LocationSelect, MultiSelect, TagInput, CheckboxGroup, Rating, RangeInput, UnitInput, RangeFilter, SplitSlider                                                                                                                          |
| Containers & navigation  | Card, SelectableCard, Tabs, OptionTabs (default / tongue / outline / bigOutline), QueryTabs + TabSections, Accordion, Collapsible, FilterAccordion, ScrollContainer, Breadcrumb(s), Table, Tooltip, Popover, DropdownMenu                                                                       |
| Overlays                 | Dialog (bottom sheet on mobile), ResponsiveDialog, Drawer (swipe to dismiss), Sheet, `requestConfirm` + ConfirmHost                                                                                                                                                                             |
| Layout & data            | Field, FieldPreview, CopyableValue, PageHeader, StatusCounts, AutoGrid, DataTable, Pagination, CursorPagination, LoadMoreTrigger, DataState, EmptyState, ErrorState, LoadingState, ApiErrorAlert, HtmlPreviewer, ErrorBoundary                                                                  |
| Patterns                 | Chat (layout, list, window, messages, input), notifications (bell, list, item, detail), IndicatorButton                                                                                                                                                                                         |
| Forms (`shadstack/form`) | Form, FormField (17 field types), FormControlField, FormSubmit, FormActions, CollapsibleList, `useAutosave`                                                                                                                                                                                     |
| Subpaths                 | `table`, `charts`, `editor`, `upload`, `date`, `date-field`, `phone`, `pdf`, `toast` — see Install                                                                                                                                                                                              |
| Hooks                    | useMediaQuery, useIsMobile, useCopyToClipboard, useDebounce, useSearchParamState                                                                                                                                                                                                                |

Coming from app-local components? See [MIGRATION.md](MIGRATION.md).

Full props reference: [skills/shadstack/references/components.md](skills/shadstack/references/components.md)
(generated from the source on every build).

## Theming

Override CSS variables after the import:

```css
:root {
	--primary: oklch(0.55 0.2 260);
	--radius: 0.5rem;
}
.dark {
	--primary: oklch(0.7 0.16 260);
}
```

Dark mode: the `dark` class on `<html>` (works with `next-themes`). Several brands:
`[data-theme="brand"] { … }`. Details: [theming.md](skills/shadstack/references/theming.md).

## Internationalization

Two things are configurable, both through `UIProvider`:

- **`locale`** — a BCP 47 tag (`"en"`, `"de"`, `"pt-BR"`, `"ar"`). Everything the kit formats goes
  through `Intl` in this language: numbers, compact chart axes, calendar month and weekday names,
  the first day of the week, typed date segments, country names. No locale data is bundled.
- **`messages`** — the kit's own strings: about two hundred labels such as "Close", "Rows per page",
  "No results", aria-labels and empty states (full list: the `UIMessages` type). English is built
  in; any missing key falls back to English.

```tsx
import { UIProvider } from "shadstack";
import { de } from "./ui-messages/de"; // your file: `const de: Partial<UIMessages> = { … }`

<UIProvider locale="de" messages={de}>
	…
</UIProvider>;
```

Ready-made packs live in `shadstack/locales` (pure data, server-safe):

```tsx
import { en, ru } from "shadstack/locales";

<UIProvider locale={lang} messages={lang === "ru" ? ru : en}>
	…
</UIProvider>;
```

Already using an i18n library? Feed it in — only the keys you pass are replaced:

```tsx
const t = useTranslations("ui"); // next-intl, or useTranslation("ui").t in react-i18next
<UIProvider locale={locale} messages={{ cancel: t("cancel"), confirm: t("confirm") }}>
	…
</UIProvider>;
```

Adding a language to the kit itself is one file in `src/locales/` typed as `UIMessages` —
TypeScript lists every missing key. Contributions welcome.

## AI agents

- **Skill in the package.** `node_modules/shadstack/skills/shadstack/` contains `SKILL.md` and
  references (components, forms, responsive rules, theming). Link it into your agent folders with
  [skills-npm](https://github.com/antfu/skills-npm): `npx skills-npm`.
- **ESLint preset.** Stops people and agents from re-creating primitives next to the kit:

  ```js
  // eslint.config.js
  import shadstack from "shadstack/eslint";
  export default [...shadstack /*, your config */];
  ```

- **Storybook MCP.** `npm run storybook` in this repo serves an MCP endpoint at
  `http://localhost:6006/mcp` with the component manifest.

## Developing the kit

```bash
npm install            # npm 10.x: npm install --legacy-peer-deps (npm 10 crashes on tsdown's optional peers)
npm run storybook      # component showcase + MCP on :6006
npm run typecheck
npm run build          # dist/ + regenerated component reference
```

Work on the kit inside a real app without publishing ([yalc](https://github.com/wclr/yalc)):

```bash
npm i -g yalc
npm run dev:link                 # in shadstack: rebuild + push on every change
yalc add shadstack               # in the app, once
yalc remove shadstack && npm i shadstack@<version> --save-exact   # back to the published version
```

Release: `npm version patch|minor|major && npm publish && git push --follow-tags`.
Contribution rules for humans and agents: [AGENTS.md](AGENTS.md).

## Credits

Built on [shadcn/ui](https://ui.shadcn.com), [Base UI](https://base-ui.com),
[Tailwind CSS](https://tailwindcss.com) and [lucide](https://lucide.dev). MIT licensed.
