import { type FC, useRef } from "react";

import {
	OptionTabs,
	OptionTabsList,
	OptionTabsTrigger
} from "../../../../components/option-tabs";
import { cn } from "../../../../lib/cn";
import type { IStatusTabs } from "../../model";

interface IStatusTabsFilterProps {
	statusTabs: IStatusTabs[];
	activeStatusTab?: string;
	onStatusTabChange?: (value: string) => void;
	className?: string;
}

/**
 * Status tabs above the table. When they don't fit, the strip scrolls horizontally (swipe on touch);
 * the chosen tab scrolls into view.
 */
export const StatusTabsFilter: FC<IStatusTabsFilterProps> = ({
	statusTabs,
	activeStatusTab,
	onStatusTabChange,
	className
}) => {
	const listRef = useRef<HTMLDivElement>(null);

	const handleChange = (value: unknown) => {
		const next = String(value);
		if (next === activeStatusTab) return;
		onStatusTabChange?.(next);
		const index = statusTabs.findIndex((tab) => tab.value === next);
		listRef.current
			?.querySelectorAll<HTMLElement>('[role="tab"]')
			[index]?.scrollIntoView({
				behavior: "smooth",
				block: "nearest",
				inline: "nearest"
			});
	};

	return (
		<OptionTabs
			value={activeStatusTab}
			onValueChange={handleChange}
			className={cn("min-w-0 flex-[0_1_auto]", className)}
		>
			<OptionTabsList ref={listRef} className="flex gap-2">
				{statusTabs.map((tab) => (
					<OptionTabsTrigger key={tab.value} value={tab.value}>
						{tab.label}
					</OptionTabsTrigger>
				))}
			</OptionTabsList>
		</OptionTabs>
	);
};
