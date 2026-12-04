import type { Meta, StoryObj } from "@storybook/react-vite";
import { MoreHorizontalIcon } from "lucide-react";
import { useMemo, useState } from "react";

import { Badge } from "./badge";
import { Button } from "./button";
import { type DataTableColumn, DataTable, type DataTableSort } from "./data-table";
import { Pagination } from "./pagination";

type Invoice = {
	id: string;
	customer: string;
	email: string;
	status: "paid" | "pending" | "failed";
	amount: number;
};

const invoices: Invoice[] = [
	{
		id: "INV-001",
		customer: "Acme Inc.",
		email: "billing@acme.test",
		status: "paid",
		amount: 1250
	},
	{
		id: "INV-002",
		customer: "Globex",
		email: "ap@globex.test",
		status: "pending",
		amount: 830
	},
	{
		id: "INV-003",
		customer: "Initech",
		email: "pay@initech.test",
		status: "failed",
		amount: 99
	},
	{
		id: "INV-004",
		customer: "Umbrella",
		email: "fin@umbrella.test",
		status: "paid",
		amount: 4200
	},
	{
		id: "INV-005",
		customer: "Hooli",
		email: "money@hooli.test",
		status: "paid",
		amount: 610
	}
];

const statusVariant = {
	paid: "success",
	pending: "warning",
	failed: "destructive"
} as const;

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

const columns: DataTableColumn<Invoice>[] = [
	{
		id: "customer",
		header: "Customer",
		mobile: "title",
		sortable: true,
		cell: (row) => row.customer
	},
	{
		id: "email",
		header: "Email",
		mobile: "subtitle",
		cell: (row) => <span className="text-muted-foreground">{row.email}</span>
	},
	{
		id: "status",
		header: "Status",
		cell: (row) => (
			<Badge variant={statusVariant[row.status]} className="capitalize">
				{row.status}
			</Badge>
		)
	},
	{
		id: "amount",
		header: "Amount",
		align: "end",
		sortable: true,
		cell: (row) => <span className="tabular-nums">{money.format(row.amount)}</span>
	},
	{
		id: "actions",
		header: <span className="sr-only">Actions</span>,
		mobile: "actions",
		align: "end",
		className: "w-12",
		cell: () => (
			<Button variant="ghost" size="icon-sm" aria-label="Actions">
				<MoreHorizontalIcon />
			</Button>
		)
	}
];

const meta = {
	title: "Data/DataTable",
	component: DataTable,
	args: {
		columns: columns as DataTableColumn<unknown>[],
		data: invoices,
		getRowId: (row) => (row as Invoice).id,
		caption: "Invoices"
	}
} satisfies Meta<typeof DataTable>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Switch the viewport to Mobile: rows turn into cards. */
export const Default: Story = {};

export const SortingAndPagination: Story = {
	render: () => {
		const [sort, setSort] = useState<DataTableSort | null>({
			id: "amount",
			direction: "desc"
		});
		const [page, setPage] = useState(1);
		const sorted = useMemo(() => {
			if (!sort) return invoices;
			const key = sort.id as keyof Invoice;
			return [...invoices].sort((a, b) => {
				const order = a[key] > b[key] ? 1 : a[key] < b[key] ? -1 : 0;
				return sort.direction === "asc" ? order : -order;
			});
		}, [sort]);

		return (
			<div className="flex flex-col gap-4">
				<DataTable
					columns={columns}
					data={sorted}
					getRowId={(row) => row.id}
					sort={sort}
					onSortChange={setSort}
					onRowClick={(row) => console.log("open", row.id)}
				/>
				<Pagination page={page} pageCount={12} onPageChange={setPage} />
			</div>
		);
	}
};

export const Loading: Story = { args: { data: [], loading: true } };

export const Empty: Story = { args: { data: [] } };

export const Error: Story = { args: { error: true, onRetry: () => undefined } };

/** A table in a narrow desktop column becomes cards too — the container width decides. */
export const InNarrowColumn: Story = {
	render: () => (
		<div className="grid gap-4 lg:grid-cols-[22rem_1fr]">
			<DataTable
				columns={columns}
				data={invoices.slice(0, 3)}
				getRowId={(row) => row.id}
			/>
			<DataTable
				columns={columns}
				data={invoices.slice(0, 3)}
				getRowId={(row) => row.id}
			/>
		</div>
	)
};
