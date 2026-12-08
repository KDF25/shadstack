import { useUIMessages } from "../../../provider/ui-provider";

import { PackageOpenIcon } from "lucide-react";

export function EmptyState() {
	const messages = useUIMessages();

	return (
		<div className="flex flex-col items-center justify-center h-[260px] text-center p-8">
			<div className="flex items-center justify-center w-12 h-12 rounded-full mb-4">
				<PackageOpenIcon className="w-10 h-10 text-muted-foreground" />
			</div>
			<h3 className="text-lg font-semibold text-foreground mb-1">
				{messages.tableEmptyTitle}
			</h3>
			<p className="text-sm text-muted-foreground max-w-[300px]">
				{messages.tableEmptyDescription}
			</p>
		</div>
	);
}
