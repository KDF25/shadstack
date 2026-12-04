# Changelog

All notable changes to this project are documented here.
The project follows [Semantic Versioning](https://semver.org): `patch` — fixes, `minor` — new
features without breaking changes, `major` — breaking API changes (with a migration note below).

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
