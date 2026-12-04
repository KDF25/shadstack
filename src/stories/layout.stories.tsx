import type { Meta, StoryObj } from "@storybook/react-vite";
import { MapPinIcon } from "lucide-react";
import { useState } from "react";

import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
	Breadcrumbs,
	Button,
	Collapsible,
	CollapsibleContent,
	CollapsibleTrigger,
	FilterAccordion,
	type FilterAccordionItem,
	OptionTabs,
	OptionTabsContent,
	OptionTabsList,
	OptionTabsTrigger,
	PageHeader,
	QueryTabs,
	ResponsiveDialog,
	ScrollContainer,
	SelectableCard,
	StatusCounts,
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow
} from "..";

const meta = {
	title: "Layout/Navigation & containers",
	parameters: { layout: "padded" }
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const variants = ["default", "tongue", "outline", "bigOutline"] as const;

export const OptionTabsVariants: Story = {
	render: () => (
		<div className="flex flex-col gap-8">
			{variants.map((variant) => (
				<OptionTabs key={variant} defaultValue="all">
					<p className="mb-2 text-sm text-muted-foreground">{variant}</p>
					<OptionTabsList variant={variant}>
						<OptionTabsTrigger value="all">All</OptionTabsTrigger>
						<OptionTabsTrigger value="active">Active</OptionTabsTrigger>
						<OptionTabsTrigger value="archived">Archived</OptionTabsTrigger>
						<OptionTabsTrigger value="drafts">Drafts</OptionTabsTrigger>
					</OptionTabsList>
					<OptionTabsContent value="all" className="pt-3 text-sm">
						All items
					</OptionTabsContent>
					<OptionTabsContent value="active" className="pt-3 text-sm">
						Active items
					</OptionTabsContent>
				</OptionTabs>
			))}
		</div>
	)
};

export const QueryTabsControlled: Story = {
	render: function Render() {
		const [tab, setTab] = useState("overview");
		return (
			<QueryTabs
				value={tab}
				onValueChange={setTab}
				tabs={[
					{
						value: "overview",
						label: "Overview",
						content: <p className="text-sm">Overview content</p>
					},
					{
						value: "details",
						label: "Details",
						content: () => <p className="text-sm">Rendered only when active</p>
					},
					{
						value: "history",
						label: "History",
						content: <p className="text-sm">History content</p>
					}
				]}
			/>
		);
	}
};

export const Headers: Story = {
	render: () => (
		<div className="flex flex-col gap-6">
			<Breadcrumbs
				items={[
					{ label: "Home", href: "#" },
					{ label: "Catalog", href: "#" },
					{ label: "Shoes", href: "#" },
					{ label: "Running", href: "#" },
					{ label: "Trail runner X" }
				]}
			/>
			<PageHeader
				title="Orders"
				count={128}
				description="Everything placed in the last 30 days."
				actions={<Button>New order</Button>}
			/>
			<StatusCounts
				items={[
					{ value: "new", label: "New", count: 12, variant: "default" },
					{ value: "paid", label: "Paid", count: 1240, variant: "success" },
					{ value: "pending", label: "Pending", count: 7, variant: "warning" },
					{ value: "failed", label: "Failed", count: 2, variant: "destructive" }
				]}
			/>
		</div>
	)
};

export const Cards: Story = {
	render: function Render() {
		const [plan, setPlan] = useState("pro");
		return (
			<div className="grid gap-3 sm:grid-cols-3">
				{["basic", "pro", "team"].map((value) => (
					<SelectableCard
						key={value}
						selected={plan === value}
						onSelect={() => setPlan(value)}
						className="p-4 text-start"
					>
						<p className="font-medium capitalize">{value}</p>
						<p className="text-sm text-muted-foreground">Plan description</p>
					</SelectableCard>
				))}
			</div>
		);
	}
};

export const Disclosure: Story = {
	render: function Render() {
		const [items, setItems] = useState<FilterAccordionItem[]>(
			["Lisbon", "Porto", "Faro", "Braga", "Coimbra", "Évora", "Sintra"].map(
				(label, index) => ({
					id: label,
					label,
					checked: index === 0,
					count: 40 - index * 5
				})
			)
		);
		return (
			<div className="flex max-w-md flex-col gap-6">
				<Accordion defaultValue={["a"]}>
					<AccordionItem value="a">
						<AccordionTrigger>What is included?</AccordionTrigger>
						<AccordionContent>Everything in the box.</AccordionContent>
					</AccordionItem>
					<AccordionItem value="b">
						<AccordionTrigger>Can I return it?</AccordionTrigger>
						<AccordionContent>Within 30 days.</AccordionContent>
					</AccordionItem>
				</Accordion>
				<Collapsible>
					<CollapsibleTrigger render={<Button variant="outline" size="sm" />}>
						Toggle details
					</CollapsibleTrigger>
					<CollapsibleContent className="pt-2 text-sm text-muted-foreground">
						Hidden details
					</CollapsibleContent>
				</Collapsible>
				<FilterAccordion
					id="city"
					title="City"
					icon={MapPinIcon}
					items={items}
					visibleCount={4}
					onChange={(id, checked) =>
						setItems((prev) =>
							prev.map((item) => (item.id === id ? { ...item, checked } : item))
						)
					}
				/>
			</div>
		);
	}
};

export const Containers: Story = {
	render: () => (
		<div className="flex flex-col gap-6">
			<ScrollContainer orientation="horizontal" className="max-w-sm">
				<div className="flex w-max gap-2 pb-2">
					{Array.from({ length: 12 }, (_, index) => (
						<div
							key={index}
							className="flex size-20 items-center justify-center rounded-md bg-muted text-sm"
						>
							{index + 1}
						</div>
					))}
				</div>
			</ScrollContainer>
			<Table>
				<TableHeader>
					<TableRow>
						<TableHead>Invoice</TableHead>
						<TableHead>Status</TableHead>
						<TableHead className="text-end">Amount</TableHead>
					</TableRow>
				</TableHeader>
				<TableBody>
					{["INV-001", "INV-002", "INV-003"].map((id) => (
						<TableRow key={id}>
							<TableCell className="font-medium">{id}</TableCell>
							<TableCell>Paid</TableCell>
							<TableCell className="text-end tabular-nums">$250.00</TableCell>
						</TableRow>
					))}
				</TableBody>
			</Table>
			<ResponsiveDialog
				trigger={<Button variant="outline">Open responsive dialog</Button>}
				title="Edit profile"
				description="Bottom sheet on phones, dialog on desktop."
				footer={<Button>Save</Button>}
			>
				<p className="text-sm">Dialog content</p>
			</ResponsiveDialog>
		</div>
	)
};
