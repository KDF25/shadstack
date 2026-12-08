// Provider: UI language + kit strings (locale packs: "shadstack/locales")
export {
	UIProvider,
	useUILocale,
	useUIMessages,
	useUISlots,
	type UIProviderProps,
	type UISlots
} from "./provider/ui-provider";
export { enMessages, type UIMessages } from "./provider/messages";

// Utilities (also available from "shadstack/utils" for server components)
export { cn } from "./lib/cn";
export { formatMessage } from "./lib/format-message";
export { buttonVariants, type ButtonVariantProps } from "./variants/button";
export {
	badgeVariants,
	type BadgeSize,
	type BadgeVariant,
	type BadgeVariantProps
} from "./variants/badge";

// Hooks
export { useIsMobile, useMediaQuery } from "./hooks/use-media-query";
export { useCopyToClipboard } from "./hooks/use-copy-to-clipboard";

// Primitives
export { Button, type ButtonProps } from "./components/button";
export { Spinner } from "./components/spinner";
export { Input } from "./components/input";
export { PasswordInput } from "./components/password-input";
export { Textarea } from "./components/textarea";
export { NumberInput, type NumberInputProps } from "./components/number-input";
export { Label } from "./components/label";
export { Checkbox } from "./components/checkbox";
export { Switch } from "./components/switch";
export { RadioGroup, RadioGroupItem } from "./components/radio-group";
export {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectLabel,
	SelectSeparator,
	SelectTrigger,
	SelectValue,
	type SelectContentProps
} from "./components/select";
export { Badge, type BadgeProps } from "./components/badge";
export { Separator } from "./components/separator";
export { Skeleton } from "./components/skeleton";
export { Avatar, AvatarFallback, AvatarImage } from "./components/avatar";
export {
	Alert,
	AlertContent,
	AlertDescription,
	AlertIcon,
	AlertTitle,
	AlertToolbar,
	alertVariants,
	type AlertProps
} from "./components/alert";

// Containers and navigation
export {
	Card,
	CardAction,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle
} from "./components/card";
export { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/tabs";
export {
	Tooltip,
	TooltipContent,
	TooltipProvider,
	TooltipTrigger,
	type TooltipContentProps
} from "./components/tooltip";
export {
	Popover,
	PopoverClose,
	PopoverContent,
	PopoverDescription,
	PopoverTitle,
	PopoverTrigger,
	type PopoverContentProps
} from "./components/popover";
export {
	DropdownMenu,
	DropdownMenuCheckboxItem,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuShortcut,
	DropdownMenuTrigger,
	type DropdownMenuContentProps
} from "./components/dropdown-menu";

// Overlays
export {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
	type DialogContentProps
} from "./components/dialog";
export {
	Sheet,
	SheetBody,
	SheetClose,
	SheetContent,
	SheetDescription,
	SheetFooter,
	SheetHeader,
	SheetTitle,
	SheetTrigger,
	type SheetContentProps
} from "./components/sheet";
export {
	Drawer,
	DrawerClose,
	DrawerContent,
	DrawerDescription,
	DrawerFooter,
	DrawerHeader,
	DrawerTitle,
	DrawerTrigger,
	type DrawerProps
} from "./components/drawer";
export { ConfirmHost, requestConfirm, type ConfirmOptions } from "./components/confirm";
export {
	AlertDialog,
	AlertDialogClose,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogTitle,
	AlertDialogTrigger,
	type AlertDialogCloseProps,
	type AlertDialogContentProps
} from "./components/alert-dialog";

// Layout and data
export {
	Field,
	type FieldMessageLayout,
	type FieldOrientation,
	type FieldProps
} from "./components/field";
export { PageHeader, type PageHeaderProps } from "./components/page-header";
export { AutoGrid, type AutoGridProps } from "./components/auto-grid";
export {
	DataTable,
	type DataTableBreakpoint,
	type DataTableColumn,
	type DataTableMobileRole,
	type DataTableProps,
	type DataTableSort
} from "./components/data-table";
export { Pagination, getPageItems, type PaginationProps } from "./components/pagination";
export {
	EmptyState,
	ErrorState,
	LoadingState,
	type ErrorStateProps
} from "./components/states";
export { CopyButton, type CopyButtonProps } from "./components/copy-button";

// Custom components
export { ApiErrorAlert, type ApiErrorAlertProps } from "./components/api-error-alert";
export {
	CopyableValue,
	type CopyableKind,
	type CopyableValueProps
} from "./components/copyable-value";
export {
	ScrollContainer,
	type ScrollContainerProps
} from "./components/scroll-container";
export { ScrollArea, ScrollBar, type ScrollAreaProps } from "./components/scroll-area";
export {
	Sidebar,
	SidebarContent,
	SidebarFooter,
	SidebarGroup,
	SidebarGroupAction,
	SidebarGroupContent,
	SidebarGroupLabel,
	SidebarHeader,
	SidebarInput,
	SidebarInset,
	SidebarMenu,
	SidebarMenuAction,
	SidebarMenuBadge,
	SidebarMenuButton,
	SidebarMenuItem,
	SidebarMenuSkeleton,
	SidebarMenuSub,
	SidebarMenuSubButton,
	SidebarMenuSubItem,
	SidebarProvider,
	SidebarRail,
	SidebarSeparator,
	SidebarTrigger,
	sidebarMenuButtonVariants,
	useSidebar,
	type SidebarMenuActionProps,
	type SidebarMenuButtonProps,
	type SidebarMenuSkeletonProps,
	type SidebarMenuSubButtonProps,
	type SidebarProps,
	type SidebarProviderProps,
	type SidebarTriggerProps
} from "./components/sidebar";
export { SelectableCard, type SelectableCardProps } from "./components/selectable-card";
export {
	FieldPreview,
	FieldPreviewSkeleton,
	type FieldPreviewProps
} from "./components/field-preview";
export { DataState, type DataStateProps } from "./components/data-state";
export {
	StatusCounts,
	type StatusCountItem,
	type StatusCountsProps
} from "./components/status-counts";
export {
	CursorPagination,
	type CursorPaginationProps
} from "./components/cursor-pagination";
export {
	LoadMoreTrigger,
	type LoadMoreTriggerProps
} from "./components/load-more-trigger";
export {
	HtmlPreviewer,
	buildHtmlDocument,
	type HtmlPreviewerProps
} from "./components/html-previewer";
export {
	ResponsiveDialog,
	type ResponsiveDialogProps
} from "./components/responsive-dialog";
export { escapeHtml, getHtmlText, isHtmlContent, isHtmlEmpty } from "./lib/html-content";
export { Slider } from "./components/slider";
export {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger
} from "./components/accordion";
export {
	Collapsible,
	CollapsibleContent,
	CollapsibleTrigger
} from "./components/collapsible";
export {
	CheckboxGroup,
	type CheckboxGroupOption,
	type CheckboxGroupProps
} from "./components/checkbox-group";
export {
	RangeInput,
	type RangeInputProps,
	type RangeValue
} from "./components/range-input";
export { UnitInput, type UnitInputProps, type UnitValue } from "./components/unit-input";
export {
	RangeFilter,
	type NumberRange,
	type RangeFilterProps
} from "./components/range-filter";
export { SplitSlider, type SplitSliderProps } from "./components/split-slider";
export {
	FilterAccordion,
	type FilterAccordionItem,
	type FilterAccordionProps
} from "./components/filter-accordion";
export { Rating, type RatingProps } from "./components/rating";
export {
	Combobox,
	ComboboxChip,
	ComboboxChips,
	ComboboxChipsInput,
	ComboboxCollection,
	ComboboxContent,
	ComboboxEmpty,
	ComboboxGroup,
	ComboboxGroupLabel,
	ComboboxInput,
	ComboboxInputGroup,
	ComboboxItem,
	ComboboxList,
	ComboboxStatus,
	ComboboxValue,
	useComboboxFilter,
	type ComboboxContentProps,
	type ComboboxInputProps
} from "./components/combobox";
export {
	Autocomplete,
	type AutocompleteProps,
	type SelectOption
} from "./components/autocomplete";
export { SearchSelect, type SearchSelectProps } from "./components/search-select";
export { AsyncSelect, type AsyncSelectProps } from "./components/async-select";
export {
	LocationSelect,
	decodeLocationKey,
	encodeLocationKey,
	type LocationOption,
	type LocationSelectProps,
	type LocationValue
} from "./components/location-select";
export {
	MultiSelect,
	type MultiSelectDisplayMode,
	type MultiSelectOption,
	type MultiSelectProps
} from "./components/multi-select";
export {
	OptionTabs,
	OptionTabsContent,
	OptionTabsList,
	OptionTabsTrigger,
	optionTabVariants,
	type OptionTabVariant,
	type OptionTabsListProps,
	type OptionTabsTriggerProps
} from "./components/option-tabs";
export {
	QueryTabs,
	TabSections,
	type QueryTab,
	type QueryTabsProps,
	type TabSectionsProps
} from "./components/query-tabs";
export { useSearchParamState } from "./hooks/use-search-param-state";

export {
	Toggle,
	ToggleGroup,
	ToggleGroupItem,
	toggleVariants,
	type ToggleProps,
	type ToggleGroupProps,
	type ToggleVariantProps
} from "./components/toggle";
export type { TAutosaveStatus } from "./lib/autosave-status";
export { formatBytes, downloadBlob } from "./lib/format-bytes";
export { ActionButton, type ActionButtonProps } from "./components/action-button";
export {
	DotsRing,
	TextDots,
	type DotsRingProps,
	type TextDotsProps
} from "./components/loaders";
export { TagInput, type TagInputProps } from "./components/tag-input";
export * from "./components/chat";
export * from "./components/notification";
export { getInitials } from "./lib/initials";
export * from "./components/table";
export * from "./components/breadcrumb";
export * from "./components/error-boundary";
