import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ColumnDef } from "@tanstack/react-table";
import { useMemo, useState } from "react";

import { Badge, Card, CardContent } from "..";
import { DataGridColumnHeader, SmartTable } from ".";

const meta = {
	title: "Table/SmartTable",
	parameters: { layout: "padded" }
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

type Order = {
	id: string;
	customer: string;
	status: "paid" | "pending" | "failed";
	total: number;
	city: string;
};

const STATUSES: Order["status"][] = ["paid", "pending", "failed"];
const CITIES = ["Lisbon", "Porto", "Madrid", "Berlin", "Paris"];
const orders: Order[] = Array.from({ length: 87 }, (_, index) => ({
	id: `ORD-${String(1000 + index)}`,
	customer: ["Anna Silva", "Marco Rossi", "Lena Weber", "Jean Martin", "Sofia Lopez"][
		index % 5
	]!,
	status: STATUSES[index % 3]!,
	total: Math.round(((index * 37) % 900) + 20),
	city: CITIES[index % 5]!
}));

const variantByStatus = {
	paid: "success",
	pending: "warning",
	failed: "destructive"
} as const;

const columns: ColumnDef<Order, unknown>[] = [
	{
		id: "id",
		accessorKey: "id",
		header: ({ column }) => <DataGridColumnHeader column={column} title="Order" />,
		meta: { headerTitle: "Order" }
	},
	{
		id: "customer",
		accessorKey: "customer",
		header: ({ column }) => <DataGridColumnHeader column={column} title="Customer" />,
		meta: { headerTitle: "Customer" }
	},
	{
		id: "status",
		accessorKey: "status",
		header: ({ column }) => <DataGridColumnHeader column={column} title="Status" />,
		cell: ({ row }) => (
			<Badge variant={variantByStatus[row.original.status]}>{row.original.status}</Badge>
		),
		filterFn: (row, id, value: string[]) =>
			!value?.length || value.includes(row.getValue(id)),
		meta: { headerTitle: "Status" }
	},
	{
		id: "city",
		accessorKey: "city",
		header: ({ column }) => <DataGridColumnHeader column={column} title="City" />,
		meta: { headerTitle: "City" }
	},
	{
		id: "total",
		accessorKey: "total",
		header: ({ column }) => <DataGridColumnHeader column={column} title="Total" />,
		cell: ({ row }) => <span className="tabular-nums">${row.original.total}</span>,
		meta: { headerTitle: "Total" }
	}
];

function OrderCard({ data }: { data: Order }) {
	return (
		<Card>
			<CardContent className="flex flex-col gap-1">
				<div className="flex items-center justify-between">
					<span className="font-medium">{data.id}</span>
					<Badge variant={variantByStatus[data.status]}>{data.status}</Badge>
				</div>
				<span className="text-sm text-muted-foreground">
					{data.customer} · {data.city}
				</span>
				<span className="font-semibold tabular-nums">${data.total}</span>
			</CardContent>
		</Card>
	);
}

export const Paginated: Story = {
	render: function Render() {
		const [search, setSearch] = useState("");
		const filtered = useMemo(
			() =>
				orders.filter((order) =>
					order.customer.toLowerCase().includes(search.toLowerCase())
				),
			[search]
		);
		return (
			<SmartTable
				columns={columns}
				data={filtered}
				search={search}
				onSearchChange={setSearch}
				statusKey="status"
				statusOptions={STATUSES.map((value) => ({ value, label: value }))}
				showVisibilityFilter
				useViewMode
				viewModeKey="story-orders"
				card={OrderCard}
			/>
		);
	}
};

export const StatusTabs: Story = {
	render: function Render() {
		const [tab, setTab] = useState("all");
		const data = tab === "all" ? orders : orders.filter((order) => order.status === tab);
		return (
			<SmartTable
				columns={columns}
				data={data}
				showSearchFilter={false}
				showStatusTabsFilter
				statusTabs={[
					{ value: "all", label: "All" },
					...STATUSES.map((value) => ({ value, label: value }))
				]}
				activeStatusTab={tab}
				onStatusTabChange={setTab}
				useViewMode
				defaultViewMode="cards"
				viewModeKey="story-tabs"
				card={OrderCard}
			/>
		);
	}
};

export const Infinite: Story = {
	render: function Render() {
		const [count, setCount] = useState(20);
		const [fetching, setFetching] = useState(false);
		return (
			<SmartTable
				columns={columns}
				data={orders.slice(0, count)}
				showTopFilters={false}
				infinite={{
					hasNextPage: count < orders.length,
					isFetchingNextPage: fetching,
					onLoadMore: () => {
						if (fetching) return;
						setFetching(true);
						setTimeout(() => {
							setCount((value) => value + 20);
							setFetching(false);
						}, 400);
					}
				}}
			/>
		);
	}
};

export const Loading: Story = {
	render: () => (
		<SmartTable
			columns={columns}
			data={[]}
			isLoading
			recordCount={0}
			showTopFilters={false}
		/>
	)
};

export const Empty: Story = {
	render: () => (
		<SmartTable columns={columns} data={[]} recordCount={0} showTopFilters={false} />
	)
};
