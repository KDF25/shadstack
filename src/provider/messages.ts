/**
 * Every string the kit renders by itself (labels, empty states, aria-labels).
 * Templates use `{param}` placeholders, filled by `formatMessage`.
 * English is the default; locale packs live in `shadstack/locales`, and any key can be
 * overridden through `<UIProvider messages={…}>`.
 */
export type UIMessages = {
	close: string;
	cancel: string;
	confirm: string;
	loading: string;
	retry: string;
	copy: string;
	copied: string;
	showPassword: string;
	hidePassword: string;
	selectPlaceholder: string;
	emptyTitle: string;
	emptyDescription: string;
	/** Empty table — usually because of filters */
	tableEmptyTitle: string;
	tableEmptyDescription: string;
	errorTitle: string;
	errorDescription: string;
	noData: string;
	sortAscending: string;
	sortDescending: string;
	paginationLabel: string;
	previousPage: string;
	nextPage: string;
	/** Params: `{page}`, `{pageCount}` */
	pageOf: string;
	firstPage: string;
	loadMore: string;
	emptyValue: string;
	nothingToPreview: string;
	preview: string;
	noResults: string;
	search: string;
	clear: string;
	remove: string;
	/** Parameters: `{count}`, `{total}` */
	selectedOf: string;
	/** Parameter: `{count}` */
	typeAtLeast: string;
	from: string;
	to: string;
	expandAll: string;
	collapseAll: string;
	showMore: string;
	rating: string;
	rowsPerPage: string;
	lastPage: string;
	status: string;
	columns: string;
	toggleColumns: string;
	/** Parameters: `{from}`, `{to}`, `{total}` */
	rangeOf: string;
	/** Parameter: `{count}` */
	selectedCount: string;
	clearFilters: string;
	viewTable: string;
	viewCards: string;
	viewList: string;
	loadMoreError: string;
	sortAsc: string;
	sortDesc: string;
	pinLeft: string;
	pinRight: string;
	unpin: string;
	moveLeft: string;
	moveRight: string;
	hideColumn: string;
	dragToReorder: string;
	expandRow: string;
	selectAll: string;
	selectRow: string;
	chartOther: string;
	funnelFromFirst: string;
	funnelFromPrevious: string;
	mean: string;
	chartValue: string;
	chartNormBand: string;
	chartUnfinished: string;
	lorenzEntities: string;
	distributionLadder: string;
	distributionPercentiles: string;
	distributionConcentration: string;
	distributionPopulation: string;
	distributionZeroCount: string;
	distributionNegativeCount: string;
	distributionNegativeNote: string;
	distributionStep: string;
	distributionCount: string;
	distributionShareOfPopulation: string;
	distributionShareOfNonzero: string;
	distributionAtOrAbove: string;
	distributionAmount: string;
	distributionBelow: string;
	distributionZero: string;
	distributionGini: string;
	distributionTop1: string;
	distributionTop5: string;
	distributionTop10: string;
	distributionFor50: string;
	distributionFor80: string;
	distributionTotal: string;
	editorBold: string;
	editorItalic: string;
	editorStrike: string;
	editorHeading: string;
	editorBulletList: string;
	editorOrderedList: string;
	editorAlignLeft: string;
	editorAlignCenter: string;
	editorAlignRight: string;
	editorUndo: string;
	editorRedo: string;
	editorToolbar: string;
	uploadFilesTitle: string;
	uploadFilesEmpty: string;
	uploadFilesHint: string;
	uploadedCount: string;
	addFiles: string;
	selectFiles: string;
	removeAll: string;
	download: string;
	removeFile: string;
	uploadImageTitle: string;
	uploadImageHint: string;
	removeImage: string;
	uploadImagesTitle: string;
	uploadImagesHint: string;
	coverImage: string;
	newImage: string;
	zoomImage: string;
	errorFileTooLarge: string;
	errorFilesTooLarge: string;
	errorFileType: string;
	errorTooManyFiles: string;
	pickDate: string;
	pickDateRange: string;
	apply: string;
	reset: string;
	openCalendar: string;
	time: string;
	date: string;
	previousMonth: string;
	nextMonth: string;
	selectCountry: string;
	searchCountry: string;
	noCountryFound: string;
	phoneCountry: string;
	addTag: string;
	removeTag: string;
	pdfPrevPage: string;
	pdfNextPage: string;
	pdfPageOf: string;
	zoomIn: string;
	zoomOut: string;
	pdfLoadError: string;
	pdfLoadErrorDescription: string;
	downloadError: string;
	autosaveSaving: string;
	autosaveSaved: string;
	autosaveInvalid: string;
	autosaveError: string;
	chatSend: string;
	chatSending: string;
	chatAttach: string;
	chatPlaceholder: string;
	chatEmpty: string;
	chatOpen: string;
	notifications: string;
	back: string;
	breadcrumb: string;
	more: string;
	renderError: string;
	renderErrorDescription: string;
	tryAgain: string;
	toggleSidebar: string;
	sidebar: string;
	previousSlide: string;
	nextSlide: string;
};

/** English strings — the default and the fallback for missing keys. */
export const enMessages: UIMessages = {
	close: "Close",
	cancel: "Cancel",
	confirm: "Confirm",
	loading: "Loading",
	retry: "Try again",
	copy: "Copy",
	copied: "Copied",
	showPassword: "Show password",
	hidePassword: "Hide password",
	selectPlaceholder: "Select…",
	emptyTitle: "Nothing here yet",
	emptyDescription: "When there is data, it will show up here.",
	tableEmptyTitle: "No results found",
	tableEmptyDescription:
		"Try adjusting your filters or search to find what you're looking for.",
	errorTitle: "Something went wrong",
	errorDescription: "We couldn't load this content.",
	noData: "No data",
	sortAscending: "Sort ascending",
	sortDescending: "Sort descending",
	paginationLabel: "Pagination",
	previousPage: "Go to previous page",
	nextPage: "Go to next page",
	pageOf: "Page {page} of {pageCount}",
	firstPage: "Go to first page",
	loadMore: "Load more",
	emptyValue: "—",
	nothingToPreview: "Nothing to preview",
	preview: "Preview",
	noResults: "No results found",
	search: "Search…",
	clear: "Clear",
	remove: "Remove",
	selectedOf: "{count} of {total} selected",
	typeAtLeast: "Type at least {count} characters",
	from: "From",
	to: "To",
	expandAll: "Expand all",
	collapseAll: "Collapse all",
	showMore: "Show more",
	rating: "Rating",
	rowsPerPage: "Rows per page",
	lastPage: "Go to last page",
	status: "Status",
	columns: "Columns",
	toggleColumns: "Toggle columns",
	rangeOf: "{from}–{to} of {total}",
	selectedCount: "{count} selected",
	clearFilters: "Clear filters",
	viewTable: "Table",
	viewCards: "Cards",
	viewList: "List",
	loadMoreError: "Couldn't load more",
	sortAsc: "Asc",
	sortDesc: "Desc",
	pinLeft: "Pin to left",
	pinRight: "Pin to right",
	unpin: "Unpin",
	moveLeft: "Move to left",
	moveRight: "Move to right",
	hideColumn: "Hide column",
	dragToReorder: "Drag to reorder",
	expandRow: "Expand row",
	selectAll: "Select all",
	selectRow: "Select row",
	chartOther: "Other",
	funnelFromFirst: "of first step",
	funnelFromPrevious: "of previous step",
	mean: "Mean",
	chartValue: "Value",
	chartNormBand: "Normal range (p10–p90)",
	chartUnfinished: "Unfinished period",
	lorenzEntities: "Share of entities",
	distributionLadder: "Ladder",
	distributionPercentiles: "Percentiles",
	distributionConcentration: "Concentration",
	distributionPopulation: "Population",
	distributionZeroCount: "Zero values",
	distributionNegativeCount: "Negative values",
	distributionNegativeNote: "Negative values are excluded from the concentration.",
	distributionStep: "Range",
	distributionCount: "Count",
	distributionShareOfPopulation: "Share of all",
	distributionShareOfNonzero: "Share of non-zero",
	distributionAtOrAbove: "At or above",
	distributionAmount: "Amount",
	distributionBelow: "Below zero",
	distributionZero: "Zero",
	distributionGini: "Gini index",
	distributionTop1: "Top 1%",
	distributionTop5: "Top 5%",
	distributionTop10: "Top 10%",
	distributionFor50: "Entities for 50%",
	distributionFor80: "Entities for 80%",
	distributionTotal: "Total",
	editorBold: "Bold",
	editorItalic: "Italic",
	editorStrike: "Strikethrough",
	editorHeading: "Heading {level}",
	editorBulletList: "Bullet list",
	editorOrderedList: "Numbered list",
	editorAlignLeft: "Align left",
	editorAlignCenter: "Align center",
	editorAlignRight: "Align right",
	editorUndo: "Undo",
	editorRedo: "Redo",
	editorToolbar: "Formatting",
	uploadFilesTitle: "Drop files here or browse",
	uploadFilesEmpty: "No files",
	uploadFilesHint: "Up to {maxFiles} files, {maxSize} each",
	uploadedCount: "Uploaded ({count})",
	addFiles: "Add files",
	selectFiles: "Select files",
	removeAll: "Remove all",
	download: "Download",
	removeFile: "Remove file",
	uploadImageTitle: "Drop an image or click to browse",
	uploadImageHint: "Images up to {maxSize}",
	removeImage: "Remove image",
	uploadImagesTitle: "Add photos",
	uploadImagesHint: "Drag to reorder — the first photo is the cover",
	coverImage: "Cover",
	newImage: "New",
	zoomImage: "Zoom",
	errorFileTooLarge: '"{name}" exceeds the maximum size of {maxSize}',
	errorFilesTooLarge: "Some files exceed the maximum size of {maxSize}",
	errorFileType: '"{name}" is not an accepted file type',
	errorTooManyFiles: "You can upload up to {count} files",
	pickDate: "Pick a date",
	pickDateRange: "Pick dates",
	apply: "Apply",
	reset: "Reset",
	openCalendar: "Open calendar",
	time: "Time",
	date: "Date",
	previousMonth: "Previous month",
	nextMonth: "Next month",
	selectCountry: "Select country",
	searchCountry: "Search country…",
	noCountryFound: "No country found",
	phoneCountry: "Country code",
	addTag: "Add…",
	removeTag: "Remove {tag}",
	pdfPrevPage: "Previous page",
	pdfNextPage: "Next page",
	pdfPageOf: "Page {current} of {total}",
	zoomIn: "Zoom in",
	zoomOut: "Zoom out",
	pdfLoadError: "Couldn't open the document",
	pdfLoadErrorDescription: "Check the link or try again later.",
	downloadError: "Download failed",
	autosaveSaving: "Saving…",
	autosaveSaved: "Saved",
	autosaveInvalid: "Fix the highlighted fields to save",
	autosaveError: "Not saved",
	chatSend: "Send",
	chatSending: "Sending…",
	chatAttach: "Attach files",
	chatPlaceholder: "Write a message…",
	chatEmpty: "Select a chat to start messaging",
	chatOpen: "Messages",
	notifications: "Notifications",
	back: "Back",
	breadcrumb: "Breadcrumb",
	more: "More",
	renderError: "Something went wrong",
	renderErrorDescription: "This part of the page failed to render.",
	tryAgain: "Try again",
	toggleSidebar: "Toggle sidebar",
	sidebar: "Navigation",
	previousSlide: "Previous slide",
	nextSlide: "Next slide"
};
