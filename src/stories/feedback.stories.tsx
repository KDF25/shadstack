import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";

import {
	ApiErrorAlert,
	Button,
	CopyableValue,
	CursorPagination,
	DataState,
	ErrorBoundary,
	FieldPreview,
	HtmlPreviewer,
	LoadMoreTrigger
} from "..";

const meta = {
	title: "Feedback/Data & states",
	parameters: { layout: "padded" }
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const States: Story = {
	render: function Render() {
		const [state, setState] = useState<"loading" | "error" | "empty" | "data">("loading");
		const data =
			state === "data" ? ["First", "Second"] : state === "empty" ? [] : undefined;
		return (
			<div className="flex flex-col gap-4">
				<div className="flex flex-wrap gap-2">
					{(["loading", "error", "empty", "data"] as const).map((value) => (
						<Button
							key={value}
							size="sm"
							variant={state === value ? "default" : "outline"}
							onClick={() => setState(value)}
						>
							{value}
						</Button>
					))}
				</div>
				<DataState
					data={data}
					isLoading={state === "loading"}
					isError={state === "error"}
				>
					{(items) => (
						<ul className="list-disc ps-5 text-sm">
							{items.map((item) => (
								<li key={item}>{item}</li>
							))}
						</ul>
					)}
				</DataState>
				<ApiErrorAlert message="Couldn't save: the server is unavailable." />
			</div>
		);
	}
};

export const Values: Story = {
	render: () => (
		<div className="grid max-w-xl gap-4 sm:grid-cols-2">
			<FieldPreview label="Order ID" value="ord_8f2k1x" copy="id" />
			<FieldPreview label="Email" value="team@example.com" copy="email" />
			<FieldPreview label="Phone" value="+351 912 345 678" copy="phone" />
			<FieldPreview label="Empty" value={null} />
			<CopyableValue value={1234567} kind="number" />
		</div>
	)
};

export const Paging: Story = {
	render: function Render() {
		const [page, setPage] = useState(0);
		const [items, setItems] = useState(10);
		return (
			<div className="flex flex-col gap-6">
				<CursorPagination
					isFirst={page === 0}
					nextCursor={page < 3 ? `c${page + 1}` : null}
					onFirst={() => setPage(0)}
					onNext={() => setPage((value) => value + 1)}
				/>
				<div className="h-48 overflow-auto rounded-md border p-2 text-sm">
					{Array.from({ length: items }, (_, index) => (
						<p key={index}>Row {index + 1}</p>
					))}
					<LoadMoreTrigger
						hasMore={items < 40}
						isLoading={false}
						onLoadMore={() => setTimeout(() => setItems((value) => value + 10), 300)}
					/>
				</div>
			</div>
		);
	}
};

export const Html: Story = {
	render: () => (
		<HtmlPreviewer html="<h2>Newsletter</h2><p>Rendered in a <b>sandboxed</b> iframe — scripts never run.</p><ul><li>One</li><li>Two</li></ul>" />
	)
};

function Broken(): never {
	throw new Error("Render failed in a demo component");
}

export const Boundary: Story = {
	render: () => (
		<ErrorBoundary showDetails>
			<Broken />
		</ErrorBoundary>
	)
};
