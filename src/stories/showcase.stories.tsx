import type { Meta, StoryObj } from "@storybook/react-vite";
import { MenuIcon, PlusIcon } from "lucide-react";
import { useState } from "react";

import { Badge } from "../components/badge";
import { Button } from "../components/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle
} from "../components/card";
import { AutoGrid } from "../components/auto-grid";
import { type DataTableColumn, DataTable } from "../components/data-table";
import { PageHeader } from "../components/page-header";
import { Pagination } from "../components/pagination";
import {
	Sheet,
	SheetBody,
	SheetContent,
	SheetHeader,
	SheetTitle,
	SheetTrigger
} from "../components/sheet";
import { Tabs, TabsList, TabsTrigger } from "../components/tabs";

type Project = {
	id: number;
	name: string;
	owner: string;
	status: "active" | "paused";
	tasks: number;
};

const projects: Project[] = Array.from({ length: 6 }, (_, index) => ({
	id: index + 1,
	name:
		["Website", "Mobile app", "Analytics", "Billing", "Onboarding", "Search"][index] ??
		"",
	owner: ["Alex", "Sam", "Kim", "Lee", "Max", "Ava"][index] ?? "",
	status: index % 3 === 2 ? "paused" : "active",
	tasks: (index + 2) * 7
}));

const columns: DataTableColumn<Project>[] = [
	{ id: "name", header: "Project", mobile: "title", cell: (row) => row.name },
	{ id: "owner", header: "Owner", cell: (row) => row.owner },
	{
		id: "status",
		header: "Status",
		cell: (row) => (
			<Badge
				variant={row.status === "active" ? "success" : "secondary"}
				className="capitalize"
			>
				{row.status}
			</Badge>
		)
	},
	{ id: "tasks", header: "Open tasks", align: "end", cell: (row) => row.tasks }
];

const nav = ["Overview", "Projects", "Team", "Settings"];

function DashboardPage() {
	const [page, setPage] = useState(1);

	return (
		<div className="min-h-svh bg-muted/30">
			<header className="sticky top-0 z-10 flex h-14 items-center justify-between gap-2 border-b bg-background px-4">
				<div className="flex items-center gap-2">
					<Sheet>
						<SheetTrigger
							render={
								<Button
									variant="ghost"
									size="icon"
									aria-label="Menu"
									className="md:hidden"
								/>
							}
						>
							<MenuIcon />
						</SheetTrigger>
						<SheetContent side="left">
							<SheetHeader>
								<SheetTitle>Workspace</SheetTitle>
							</SheetHeader>
							<SheetBody className="flex flex-col gap-1">
								{nav.map((item) => (
									<Button key={item} variant="ghost" className="justify-start">
										{item}
									</Button>
								))}
							</SheetBody>
						</SheetContent>
					</Sheet>
					<span className="font-semibold">Workspace</span>
				</div>
				<nav className="hidden gap-1 md:flex">
					{nav.map((item) => (
						<Button key={item} variant="ghost" size="sm">
							{item}
						</Button>
					))}
				</nav>
			</header>

			<main className="mx-auto flex max-w-6xl flex-col gap-6 p-4 md:p-8">
				<PageHeader
					title="Projects"
					description="Track what your team is working on."
					actions={
						<>
							<Button variant="outline">Import</Button>
							<Button>
								<PlusIcon /> New project
							</Button>
						</>
					}
				/>

				<AutoGrid minItemWidth="12rem" stretch>
					{[
						["Active projects", "4"],
						["Open tasks", "189"],
						["Completed this week", "37"],
						["Team members", "12"]
					].map(([label, value]) => (
						<Card key={label}>
							<CardHeader>
								<CardDescription>{label}</CardDescription>
								<CardTitle className="text-2xl tabular-nums">{value}</CardTitle>
							</CardHeader>
						</Card>
					))}
				</AutoGrid>

				<Card>
					<CardHeader>
						<CardTitle>All projects</CardTitle>
					</CardHeader>
					<CardContent className="flex flex-col gap-4">
						<Tabs defaultValue="all">
							<TabsList>
								<TabsTrigger value="all">All</TabsTrigger>
								<TabsTrigger value="active">Active</TabsTrigger>
								<TabsTrigger value="paused">Paused</TabsTrigger>
								<TabsTrigger value="archived">Archived</TabsTrigger>
							</TabsList>
						</Tabs>
						<DataTable columns={columns} data={projects} getRowId={(row) => row.id} />
						<Pagination page={page} pageCount={8} onPageChange={setPage} />
					</CardContent>
				</Card>
			</main>
		</div>
	);
}

const meta = {
	title: "Showcase/Dashboard",
	component: DashboardPage,
	parameters: { layout: "fullscreen" },
	tags: ["!autodocs"]
} satisfies Meta<typeof DashboardPage>;

export default meta;

/** A whole page built from kit components. Switch between Mobile / Tablet / Desktop viewports. */
export const Dashboard: StoryObj<typeof meta> = {};
