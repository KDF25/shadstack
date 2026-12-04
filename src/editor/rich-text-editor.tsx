import { EditorContent, type Editor, useEditor, useEditorState } from "@tiptap/react";
import {
	AlignCenter,
	AlignLeft,
	AlignRight,
	Bold,
	Heading1,
	Heading2,
	Heading3,
	Italic,
	List,
	ListOrdered,
	type LucideIcon,
	Redo,
	Strikethrough,
	Undo
} from "lucide-react";
import { type ComponentProps, type FocusEventHandler, useEffect, useRef } from "react";

import { Toggle } from "../components/toggle";
import { Tooltip, TooltipContent, TooltipTrigger } from "../components/tooltip";
import { cn } from "../lib/cn";
import { formatMessage } from "../lib/format-message";
import { useUIMessages } from "../provider/ui-provider";
import { editorExtensions, resolveTipTapDoc, tiptapToHtml } from "./content";

/** Rich text typography for editor content and the preview */
export const richTextClassName =
	"[&_h1]:text-3xl [&_h1]:font-bold [&_h2]:text-2xl [&_h2]:font-semibold [&_h3]:text-xl [&_h3]:font-semibold [&_h4]:text-lg [&_h4]:font-semibold [&_ul]:my-2 [&_ul]:ms-4 [&_ul]:list-disc [&_ol]:my-2 [&_ol]:ms-4 [&_ol]:list-decimal [&_li]:my-0.5 [&_a]:text-primary [&_a]:underline";

export type RichTextFormat = "json" | "html";

export type RichTextEditorProps = Omit<
	ComponentProps<"div">,
	"onChange" | "onBlur" | "defaultValue"
> & {
	/** Stored value: a TipTap JSON string (`format="json"`), HTML, or plain text */
	value?: string;
	/** Initial text when `value` is empty */
	defaultValue?: string;
	onChange?: (value: string) => void;
	onBlur?: FocusEventHandler<HTMLDivElement>;
	/** What `onChange` emits. Default "json" */
	format?: RichTextFormat;
	disabled?: boolean;
	/** Text area classes: height, paddings */
	contentClassName?: string;
	/** Hide toolbar groups */
	toolbar?: { headings?: boolean; align?: boolean; history?: boolean };
};

const serialize = (editor: Editor, format: RichTextFormat) =>
	format === "html" ? editor.getHTML() : JSON.stringify(editor.getJSON());

type ToolbarItem = {
	key: string;
	label: string;
	icon: LucideIcon;
	pressed: boolean;
	run: () => void;
};

/**
 * Rich text editor (TipTap): headings, bold/italic/strike, lists, alignment, undo/redo.
 * Works as a controlled input and spreads straight from react-hook-form's `field`:
 * `<FormControlField render={({ field }) => <RichTextEditor {...field} />} />`.
 * The toolbar wraps on narrow screens; buttons grow to touch size on coarse pointers.
 */
export function RichTextEditor({
	value,
	defaultValue,
	onChange,
	onBlur,
	format = "json",
	disabled = false,
	className,
	contentClassName,
	toolbar,
	...props
}: RichTextEditorProps) {
	const messages = useUIMessages();
	const formatRef = useRef(format);
	formatRef.current = format;
	const onChangeRef = useRef(onChange);
	onChangeRef.current = onChange;

	const editor = useEditor({
		extensions: editorExtensions,
		editable: !disabled,
		immediatelyRender: false,
		content: value ? resolveContent(value) : defaultValue ? `<p>${defaultValue}</p>` : "",
		editorProps: {
			attributes: {
				class: cn(
					"min-h-60 w-full flex-1 px-3 py-2 text-base outline-none md:text-sm",
					richTextClassName,
					contentClassName
				),
				...(props["aria-invalid"]
					? { "aria-invalid": String(props["aria-invalid"]) }
					: {})
			}
		},
		onUpdate: ({ editor: current }) =>
			onChangeRef.current?.(serialize(current, formatRef.current))
	});

	// Sync external value changes (e.g. form.reset)
	useEffect(() => {
		if (!editor || value === undefined) return;
		if (value !== serialize(editor, format) && tiptapToHtml(value) !== editor.getHTML()) {
			editor.commands.setContent(resolveContent(value), { emitUpdate: false });
		}
	}, [value, editor, format]);

	useEffect(() => {
		editor?.setEditable(!disabled);
	}, [editor, disabled]);

	const state = useEditorState({
		editor,
		selector: ({ editor: current }) =>
			current
				? {
						bold: current.isActive("bold"),
						italic: current.isActive("italic"),
						strike: current.isActive("strike"),
						h1: current.isActive("heading", { level: 1 }),
						h2: current.isActive("heading", { level: 2 }),
						h3: current.isActive("heading", { level: 3 }),
						bulletList: current.isActive("bulletList"),
						orderedList: current.isActive("orderedList"),
						left: current.isActive({ textAlign: "left" }),
						center: current.isActive({ textAlign: "center" }),
						right: current.isActive({ textAlign: "right" }),
						canUndo: current.can().undo(),
						canRedo: current.can().redo()
					}
				: null
	});

	const chain = () => editor!.chain().focus();
	const marks: ToolbarItem[] = state
		? [
				{
					key: "bold",
					label: messages.editorBold,
					icon: Bold,
					pressed: state.bold,
					run: () => chain().toggleBold().run()
				},
				{
					key: "italic",
					label: messages.editorItalic,
					icon: Italic,
					pressed: state.italic,
					run: () => chain().toggleItalic().run()
				},
				{
					key: "strike",
					label: messages.editorStrike,
					icon: Strikethrough,
					pressed: state.strike,
					run: () => chain().toggleStrike().run()
				},
				...(toolbar?.headings === false
					? []
					: ([1, 2, 3] as const).map((level) => ({
							key: `h${level}`,
							label: formatMessage(messages.editorHeading, { level }),
							icon: [Heading1, Heading2, Heading3][level - 1]!,
							pressed: state[`h${level}`],
							run: () => chain().toggleHeading({ level }).run()
						}))),
				{
					key: "bulletList",
					label: messages.editorBulletList,
					icon: List,
					pressed: state.bulletList,
					run: () => chain().toggleBulletList().run()
				},
				{
					key: "orderedList",
					label: messages.editorOrderedList,
					icon: ListOrdered,
					pressed: state.orderedList,
					run: () => chain().toggleOrderedList().run()
				}
			]
		: [];
	const align: ToolbarItem[] =
		state && toolbar?.align !== false
			? [
					{
						key: "left",
						label: messages.editorAlignLeft,
						icon: AlignLeft,
						pressed: state.left,
						run: () => chain().setTextAlign("left").run()
					},
					{
						key: "center",
						label: messages.editorAlignCenter,
						icon: AlignCenter,
						pressed: state.center,
						run: () => chain().setTextAlign("center").run()
					},
					{
						key: "right",
						label: messages.editorAlignRight,
						icon: AlignRight,
						pressed: state.right,
						run: () => chain().setTextAlign("right").run()
					}
				]
			: [];

	const renderToggle = (item: ToolbarItem) => (
		<Tooltip key={item.key}>
			<TooltipTrigger
				render={
					<Toggle
						size="sm"
						aria-label={item.label}
						pressed={item.pressed}
						onPressedChange={item.run}
						disabled={disabled}
					/>
				}
			>
				<item.icon />
			</TooltipTrigger>
			<TooltipContent>{item.label}</TooltipContent>
		</Tooltip>
	);
	const separator = (
		<span aria-hidden className="mx-1 hidden h-6 w-px bg-border sm:block" />
	);

	return (
		<div
			data-slot="rich-text-editor"
			data-disabled={disabled || undefined}
			className={cn(
				"flex min-h-72 w-full flex-col overflow-hidden rounded-md border border-input bg-transparent shadow-xs transition-[color,box-shadow] dark:bg-input/30",
				"focus-within:border-ring focus-within:ring-[3px] focus-within:ring-ring/50",
				"has-aria-invalid:border-destructive has-aria-invalid:ring-destructive/20 dark:has-aria-invalid:ring-destructive/40",
				"data-disabled:cursor-not-allowed data-disabled:opacity-50",
				className
			)}
			onBlur={onBlur}
			{...props}
		>
			<div className="scrollbar-thin flex flex-1 flex-col overflow-auto">
				<EditorContent
					editor={editor}
					className="flex flex-1 flex-col [&>.tiptap]:flex-1"
				/>
			</div>
			{state ? (
				// Groups are display: contents — buttons wrap as one flow
				<div
					role="toolbar"
					aria-label={messages.editorToolbar}
					className="flex shrink-0 flex-wrap items-center gap-1 border-t border-input bg-card p-1.5"
				>
					{marks.map(renderToggle)}
					{align.length ? separator : null}
					{align.map(renderToggle)}
					{toolbar?.history === false ? null : (
						<>
							{separator}
							{[
								{
									key: "undo",
									label: messages.editorUndo,
									icon: Undo,
									enabled: state.canUndo,
									run: () => chain().undo().run()
								},
								{
									key: "redo",
									label: messages.editorRedo,
									icon: Redo,
									enabled: state.canRedo,
									run: () => chain().redo().run()
								}
							].map((item) => (
								<Tooltip key={item.key}>
									<TooltipTrigger
										render={
											<Toggle
												size="sm"
												aria-label={item.label}
												pressed={false}
												onPressedChange={item.run}
												disabled={disabled || !item.enabled}
											/>
										}
									>
										<item.icon />
									</TooltipTrigger>
									<TooltipContent>{item.label}</TooltipContent>
								</Tooltip>
							))}
						</>
					)}
				</div>
			) : null}
		</div>
	);
}

/** JSON doc string → object; HTML/plain text passes through */
function resolveContent(value: string) {
	const trimmed = value.trim();
	if (trimmed.startsWith("{")) return resolveTipTapDoc(trimmed);
	return trimmed.startsWith("<") ? trimmed : resolveTipTapDoc(trimmed);
}
