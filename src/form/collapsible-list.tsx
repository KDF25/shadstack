import { type ReactNode, useCallback, useState } from "react";
import {
	type Control,
	type FieldPath,
	type FieldValues,
	get,
	useFormState
} from "react-hook-form";

import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger
} from "../components/accordion";
import { Button } from "../components/button";
import { cn } from "../lib/cn";
import { useUIMessages } from "../provider/ui-provider";

/** Open state after removing the item at `removed`: it closes, later items shift up and keep their state. */
export const removeOpenIndex = (open: number[], removed: number): number[] =>
	open
		.filter((index) => index !== removed)
		.map((index) => (index > removed ? index - 1 : index));

/**
 * Open cards of a form list (`useFieldArray`), tracked by index: a form reset regenerates field ids,
 * indexes survive it. Everything starts collapsed; a new `resetKey` (another record) collapses all again.
 */
export function useCollapsibleList(count: number, resetKey?: unknown) {
	const [open, setOpen] = useState<number[]>([]);
	const [syncedKey, setSyncedKey] = useState(resetKey);

	if (syncedKey !== resetKey) {
		setSyncedKey(resetKey);
		setOpen([]);
	} else if (open.some((index) => index >= count)) {
		// The list got shorter: forget indexes it no longer has
		setOpen(open.filter((index) => index < count));
	}

	const onValueChange = useCallback(
		(values: unknown[]) => setOpen(values.map(Number)),
		[]
	);
	const expandAll = useCallback(
		() => setOpen(Array.from({ length: count }, (_, index) => index)),
		[count]
	);
	const collapseAll = useCallback(() => setOpen([]), []);
	const openItem = useCallback(
		(index: number) =>
			setOpen((prev) => (prev.includes(index) ? prev : [...prev, index])),
		[]
	);
	const removeItem = useCallback(
		(index: number) => setOpen((prev) => removeOpenIndex(prev, index)),
		[]
	);
	const reset = useCallback((next: number[] = []) => setOpen(next), []);

	return {
		value: open.map(String),
		onValueChange,
		expandAll,
		collapseAll,
		openItem,
		removeItem,
		reset
	};
}

export type CollapsibleListProps = {
	/** From `useCollapsibleList` */
	value: string[];
	onValueChange: (value: unknown[]) => void;
	className?: string;
	children: ReactNode;
};

/**
 * List of collapsible form cards (`useFieldArray` items): several can be open at once,
 * a card with a validation error inside is highlighted even when collapsed.
 *
 * @example
 * const list = useCollapsibleList(fields.length, recordId);
 * <CollapsibleListToolbar onExpandAll={list.expandAll} onCollapseAll={list.collapseAll} />
 * <CollapsibleList value={list.value} onValueChange={list.onValueChange}>
 *   {fields.map((item, index) => (
 *     <CollapsibleListItem key={item.id} value={String(index)} control={control} name={`items.${index}`} title={…}>…</CollapsibleListItem>
 *   ))}
 * </CollapsibleList>
 */
export function CollapsibleList({
	value,
	onValueChange,
	className,
	children
}: CollapsibleListProps) {
	return (
		<Accordion
			multiple
			value={value}
			onValueChange={onValueChange}
			className={cn("flex flex-col gap-3", className)}
		>
			{children}
		</Accordion>
	);
}

export type CollapsibleListItemProps<T extends FieldValues> = {
	/** Item index as a string */
	value: string;
	control: Control<T>;
	/** Path of the item: any error under it highlights the card */
	name: FieldPath<T>;
	title: ReactNode;
	/** Summary next to the title, visible while collapsed */
	description?: ReactNode;
	/** Header actions (item menu), outside the trigger */
	actions?: ReactNode;
	children: ReactNode;
};

export function CollapsibleListItem<T extends FieldValues>({
	value,
	control,
	name,
	title,
	description,
	actions,
	children
}: CollapsibleListItemProps<T>) {
	const { errors } = useFormState({ control, name });
	const invalid = Boolean(get(errors, name));

	return (
		<AccordionItem
			value={value}
			data-invalid={invalid || undefined}
			className="rounded-xl border bg-card px-4 shadow-sm transition-[box-shadow,border-color] last:border-b data-[invalid]:border-destructive/50 data-[invalid]:ring-2 data-[invalid]:ring-destructive/30 sm:px-6"
		>
			<div className="flex items-center gap-1">
				<AccordionTrigger className="text-base">
					<span className="flex min-w-0 flex-wrap items-baseline gap-x-2">
						<span>{title}</span>
						{description ? (
							<span className="text-sm font-normal text-muted-foreground">
								{description}
							</span>
						) : null}
					</span>
				</AccordionTrigger>
				{actions}
			</div>
			<AccordionContent className="pb-6">{children}</AccordionContent>
		</AccordionItem>
	);
}

export function CollapsibleListToolbar({
	onExpandAll,
	onCollapseAll,
	className
}: {
	onExpandAll: () => void;
	onCollapseAll: () => void;
	className?: string;
}) {
	const messages = useUIMessages();
	return (
		<div className={cn("flex flex-wrap gap-2", className)}>
			<Button type="button" variant="outline" size="sm" onClick={onExpandAll}>
				{messages.expandAll}
			</Button>
			<Button type="button" variant="outline" size="sm" onClick={onCollapseAll}>
				{messages.collapseAll}
			</Button>
		</div>
	);
}
