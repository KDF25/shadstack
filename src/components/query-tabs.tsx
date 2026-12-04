import { type ReactNode, useEffect, useRef } from "react";

import { useSearchParamState } from "../hooks/use-search-param-state";
import { cn } from "../lib/cn";
import {
	OptionTabs,
	OptionTabsContent,
	OptionTabsList,
	OptionTabsTrigger,
	type OptionTabVariant
} from "./option-tabs";
import { Separator } from "./separator";

export type QueryTab<T extends string = string> = {
	value: T;
	label: ReactNode;
	/** Tab content. A function is called only for the active tab */
	content: ReactNode | (() => ReactNode);
	disabled?: boolean;
};

export type QueryTabsProps<T extends string = string> = {
	tabs: QueryTab<T>[];
	/** Controlled value. Without it the active tab lives in the URL (`?tab=`) */
	value?: T;
	onValueChange?: (value: T) => void;
	/** URL search param for the uncontrolled mode. Default `tab` */
	paramKey?: string;
	variant?: OptionTabVariant;
	className?: string;
};

const renderContent = (content: QueryTab["content"]) =>
	typeof content === "function" ? content() : content;

/**
 * Config-driven tabs for edit pages and dashboards. Without `value` the active tab is kept
 * in the URL, so reload and sharing keep it. "Tongue" look by default; scrolls horizontally on mobile.
 */
export function QueryTabs<T extends string = string>({
	tabs,
	value,
	onValueChange,
	paramKey = "tab",
	variant = "tongue",
	className
}: QueryTabsProps<T>) {
	const allowed = tabs.map((tab) => tab.value);
	const first = allowed[0] as T;
	const [urlValue, setUrlValue] = useSearchParamState<T>(paramKey, first, allowed);
	const active = value ?? urlValue;

	return (
		<OptionTabs
			value={active}
			onValueChange={(next) => {
				const nextValue = next as T;
				if (value === undefined) setUrlValue(nextValue);
				onValueChange?.(nextValue);
			}}
			className={className}
		>
			<OptionTabsList variant={variant} stretch={variant === "tongue" ? true : undefined}>
				{tabs.map((tab) => (
					<OptionTabsTrigger key={tab.value} value={tab.value} disabled={tab.disabled}>
						{tab.label}
					</OptionTabsTrigger>
				))}
			</OptionTabsList>
			{tabs.map((tab) => (
				<OptionTabsContent key={tab.value} value={tab.value} className="pt-3">
					{active === tab.value ? renderContent(tab.content) : null}
				</OptionTabsContent>
			))}
		</OptionTabs>
	);
}

export type TabSectionsProps<T extends string = string> = {
	/** Same config as `QueryTabs` */
	tabs: QueryTab<T>[];
	/** Scroll smoothly to this section (e.g. from a link) once it is set; `isLoading` delays it */
	scrollTo?: T | null;
	isLoading?: boolean;
	/** Offset for sticky headers, as a Tailwind `scroll-mt-*` class. Default `scroll-mt-24` */
	scrollMarginClassName?: string;
	className?: string;
};

/** The same config as `QueryTabs`, rendered as stacked sections with `id={value}` — a long-form alternative. */
export function TabSections<T extends string = string>({
	tabs,
	scrollTo,
	isLoading,
	scrollMarginClassName = "scroll-mt-24",
	className
}: TabSectionsProps<T>) {
	const scrolled = useRef<string | null>(null);

	useEffect(() => {
		if (isLoading || !scrollTo || scrolled.current === scrollTo) return;
		scrolled.current = scrollTo;
		document
			.getElementById(scrollTo)
			?.scrollIntoView({ behavior: "smooth", block: "start" });
	}, [scrollTo, isLoading]);

	return (
		<div className={cn("flex flex-col gap-10", className)}>
			{tabs.map((tab, index) => (
				<section key={tab.value} id={tab.value} className={scrollMarginClassName}>
					{index > 0 ? <Separator className="mb-10" /> : null}
					<h2 className="mb-6 text-lg font-semibold">{tab.label}</h2>
					{renderContent(tab.content)}
				</section>
			))}
		</div>
	);
}
