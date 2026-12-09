# Changelog

All notable changes to this project are documented here.
The project follows [Semantic Versioning](https://semver.org): `patch` — fixes, `minor` — new
features without breaking changes, `major` — breaking API changes (with a migration note below).

## 0.8.0

- `Field` / `FormField` / `FormControlField`: `labelHidden` keeps the label for screen readers only —
  filters and toolbars without a visible label still name their control.
- Text fields, select and combobox triggers, date and phone fields, the editor and outline toggles use the
  card color instead of a transparent background, so they stay solid on a page background.
- `CheckboxGroup` appearances `inline` and `list`: plain checkboxes with labels in a row or one under
  another.

## 0.7.0

- **Breaking:** `OptionTabsList` has no `scrollable`. Tabs never squeeze below their labels in any variant:
  when they don't fit, the list scrolls horizontally and brings a hidden active tab into view.
- `OptionTabsList equalWidth`: tabs of equal width (the widest label); on by default only for `default`.
  `stretch` now means full width for every variant.
- `outline` / `destructiveOutline` buttons and `outline` / `bigOutline` tabs use the card color, so they
  stay solid on a page background that differs from the card.
- `Card` keeps the same padding on phones (`py-6`, `px-6`, `gap-6`).
- `SelectTrigger` text is `text-sm` on every screen (a button does not trigger iOS zoom).

## 0.6.1

- `Field` has no `w-full`: in a flex row a field sizes to its control, as a plain block it still fills the
  width. The responsive layout with a label keeps the full width it needs for its container.
- `SelectContent`: at most 24rem high with a thin scrollbar.

## 0.6.0

- Form fields: `messageLayout="none"` — no hint/error line and no space for it (filters, toolbars).
- `Field` without a label sizes to its control: `@container` is set only for the responsive layout with
  a label, so `className="w-auto"` in a flex row no longer collapses the field.
- `MultiSelect` / `ComboboxChip`: selected values are badges (`badgeVariant`, new `badgeSize`), the cross
  on the right edge; a click on a badge removes it.
- Pointer cursor on `SelectTrigger`, select / combobox / menu items, `Checkbox`, `RadioGroupItem`.
- `SelectItem`: the check mark moved to the left.
- `DatePickerInput`: the calendar opens aligned to the right edge of the field.

## 0.5.0

- `Sidebar` (`SidebarProvider`, `SidebarInset`, menu, submenu, rail, trigger, `useSidebar`): collapses to
  icons or off canvas, a sheet below `md`, Ctrl/⌘+B, state in the `sidebar_state` cookie. Theme tokens
  `--sidebar-*` added to `styles.css`.
- `ScrollArea`: overlay scrollbar that takes no layout space; height limit via `viewportClassName`.
- `AlertDialog`: modal without a close button that a backdrop click does not close; `AlertDialogClose`
  is styled as a button (`variant`, `size`).
- `shadstack/carousel`: `Carousel` on Embla (optional peer `embla-carousel-react` ^8),
  `CarouselContent viewportClassName`, `useCarousel`.
- `shadstack/command`: `Command`, `CommandDialog` (palette in a modal) and parts on cmdk (optional peer
  `cmdk` ^1).
- Messages: `toggleSidebar`, `sidebar`, `previousSlide`, `nextSlide`.
- The component reference in `skills/` is complete again when built on Windows.

## 0.4.0

- **Breaking:** `ActionButton` keeps no state: loading comes only from `loading` (an async `onClick` no longer
  turns it on).
- **Breaking:** `DataState` defaults to `variant="inline"` (small loader inside a card). Pass
  `variant="block"` for a full-area loading state.

## 0.3.0

- **Breaking:** `Alert` API: `variant` (`secondary`, `primary`, `destructive`, `success`, `info`, `mono`,
  `warning`), `appearance` (`solid`, `outline`, `light`, `stroke`), `size`, `icon`, `close` / `onClose`;
  parts `AlertIcon`, `AlertContent`, `AlertToolbar`.
- **Breaking:** `DataState` in `inline` mode shows `DotsRing` (as `ActionButton`) instead of the spinner.
- Pagination labels: "Go to next page" / "Go to previous page" / "Go to first page" / "Go to last page".
- Form fields: `messageLayout` (`inline` | `reserved` — a fixed line for the hint/error, no layout
  shift), external `error`, `formatError` (e.g. translate validation keys), `defaultValue`.
- `UIProvider slots`: brand `loader`, `emptyIcon`, `errorIcon` for the data states.
- `Badge`: soft palette (`red` … `violet`), `solid`, `info`, sizes `sm` / `md` / `lg`.
- `SmartTable`: controlled `sorting` / `onSortingChange` (server sorting), `getRowId`; empty table texts
  `tableEmptyTitle` / `tableEmptyDescription`.
- `OptionTabsList scrollable`, `TooltipProvider`, `TagInput tagSize`, `FieldPreview` label with a colon
  in the stacked layout.

## 0.2.1

- Fix: 0.2.0 was published without `dist`. The build now runs on `prepack` (both `npm pack` and `npm publish`).

## 0.2.0

- **Breaking:** `ruMessages` moved out of the main entry: `import { ru } from "shadstack/locales"`.
  The `weekdaysShort` message is gone (weekday names come from Intl).
- `UIProvider` takes `locale` (BCP 47): numbers, chart axes, calendars, typed dates and country names
  are formatted with Intl in that language. New hook `useUILocale()`.
- `ActionButton` — the recommended button for actions: animated loading (DotsRing + TextDots), async
  `onClick` with automatic loading state, `icon` slot. `FormSubmit` is built on it. New `DotsRing`, `TextDots`.
- Button variants `destructiveOutline`, `outlineActive`, `glass`, `glassActive`; size `xl`; `shape="pill"`.

- New main-entry components: Slider, Toggle, ToggleGroup, Accordion, Collapsible, Combobox parts, Autocomplete,
  SearchSelect, AsyncSelect, LocationSelect, MultiSelect, TagInput (no dependencies), CheckboxGroup, Rating,
  RangeInput, UnitInput, RangeFilter, SplitSlider, FilterAccordion, OptionTabs (4 variants), QueryTabs +
  TabSections, SelectableCard, ScrollContainer, ResponsiveDialog, StatusCounts, FieldPreview, CopyableValue,
  CursorPagination, LoadMoreTrigger, DataState, ApiErrorAlert, HtmlPreviewer, Table, Breadcrumb / Breadcrumbs,
  ErrorBoundary, chat and notification building blocks; Button `loading` / `loadingText`; PageHeader `count`.
- `shadstack/form`: field types autocomplete, asyncSelect, multiselect, location, checkboxGroup, rating, slider,
  range, unit, tags; CollapsibleList; `useAutosave` (debounced per-part autosave).
- New subpaths with optional peer dependencies: `table` (DataGrid + SmartTable), `charts`, `editor`, `upload`,
  `date`, `date-field`, `phone`, `pdf`, `toast`.
- Tokens: `--chart-1..5`, `--series-1..8`; utilities `scrollbar-thin`, `scrollbar-none`.
- Utils: `formatBytes`, `downloadBlob`, `getInitials`, HTML helpers.

## 0.1.0

First release.

- Built on Base UI (`@base-ui/react`); composition via the `render` prop.
- Primitives: Button, Input, PasswordInput, NumberInput, Textarea, Label, Checkbox, Switch, RadioGroup, Select,
  Badge, Separator, Skeleton, Spinner, Avatar, Alert, CopyButton.
- Containers and navigation: Card, Tabs, Tooltip, Popover, DropdownMenu.
- Overlays: Dialog (bottom sheet on mobile), Drawer (swipe to dismiss), Sheet, `requestConfirm` + ConfirmHost.
- Layout and data: Field, PageHeader, AutoGrid, DataTable (cards on narrow containers), Pagination,
  EmptyState / ErrorState / LoadingState.
- `shadstack/form`: Form, FormField (8 field types), FormControlField, FormSubmit, FormActions.
- `shadstack/utils`: server-safe `cn`, `buttonVariants`, `badgeVariants`, `formatMessage`.
- UIProvider with built-in English strings and a Russian pack.
- Storybook with autodocs and MCP; agent skill and generated component reference in the package;
  ESLint preset.
