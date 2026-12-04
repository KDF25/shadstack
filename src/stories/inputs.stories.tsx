import type { Meta, StoryObj } from "@storybook/react-vite";
import { BoldIcon, ItalicIcon, UnderlineIcon } from "lucide-react";
import { useState } from "react";

import {
	AsyncSelect,
	Autocomplete,
	CheckboxGroup,
	Label,
	LocationSelect,
	type LocationValue,
	MultiSelect,
	type MultiSelectOption,
	RangeFilter,
	RangeInput,
	type RangeValue,
	Rating,
	Slider,
	SplitSlider,
	TagInput,
	Toggle,
	ToggleGroup,
	ToggleGroupItem,
	UnitInput,
	type UnitValue
} from "..";

const meta = {
	title: "Inputs/Advanced",
	parameters: { layout: "padded" }
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const fruits = [
	"Apple",
	"Banana",
	"Cherry",
	"Grape",
	"Kiwi",
	"Lemon",
	"Mango",
	"Orange",
	"Peach",
	"Pear"
].map((label) => ({
	value: label.toLowerCase(),
	label
}));

function Row({ label, children }: { label: string; children: React.ReactNode }) {
	return (
		<div className="flex max-w-md flex-col gap-2">
			<Label>{label}</Label>
			{children}
		</div>
	);
}

export const Sliders: Story = {
	render: function Render() {
		const [range, setRange] = useState({ from: 200, to: 1800 });
		const [split, setSplit] = useState(60);
		return (
			<div className="flex flex-col gap-8">
				<Row label="Slider">
					<Slider defaultValue={40} />
				</Row>
				<Row label="Range slider">
					<Slider defaultValue={[20, 80]} />
				</Row>
				<Row label={`RangeFilter: ${range.from} – ${range.to}`}>
					<RangeFilter
						min={0}
						max={3000}
						step={50}
						from={range.from}
						to={range.to}
						onChange={setRange}
						format={(value) => `$${value}`}
					/>
				</Row>
				<Row label="SplitSlider">
					<SplitSlider
						value={split}
						onChange={setSplit}
						startLabel="Work"
						endLabel="Rest"
						unit="%"
					/>
				</Row>
			</div>
		);
	}
};

export const NumberCombos: Story = {
	render: function Render() {
		const [range, setRange] = useState<RangeValue>({ from: 10 });
		const [unit, setUnit] = useState<UnitValue>({ value: 30, unit: "min" });
		return (
			<div className="flex flex-col gap-6">
				<Row label="RangeInput">
					<RangeInput value={range} onChange={setRange} />
				</Row>
				<Row label="UnitInput">
					<UnitInput
						value={unit}
						onChange={setUnit}
						units={[
							{ value: "min", label: "minutes" },
							{ value: "h", label: "hours" },
							{ value: "d", label: "days" }
						]}
					/>
				</Row>
			</div>
		);
	}
};

export const ChoiceGroups: Story = {
	render: function Render() {
		const [pills, setPills] = useState<string[]>(["wifi"]);
		const [cards, setCards] = useState<string[]>(["basic"]);
		const [rating, setRating] = useState(3);
		return (
			<div className="flex flex-col gap-6">
				<Row label="CheckboxGroup — pill">
					<CheckboxGroup
						value={pills}
						onChange={setPills}
						options={[
							{ value: "wifi", label: "Wi-Fi" },
							{ value: "parking", label: "Parking" },
							{ value: "pool", label: "Pool" },
							{ value: "pets", label: "Pets allowed" }
						]}
					/>
				</Row>
				<Row label="CheckboxGroup — card">
					<CheckboxGroup
						appearance="card"
						value={cards}
						onChange={setCards}
						options={[
							{ value: "basic", label: "Basic", description: "Core features" },
							{ value: "pro", label: "Pro", description: "Advanced analytics" },
							{ value: "team", label: "Team", description: "Seats and roles" }
						]}
					/>
				</Row>
				<Row label={`Rating: ${rating}`}>
					<Rating value={rating} onValueChange={setRating} />
				</Row>
				<Row label="Toggle / ToggleGroup">
					<div className="flex flex-wrap items-center gap-3">
						<Toggle aria-label="Bold">
							<BoldIcon />
						</Toggle>
						<ToggleGroup multiple variant="outline" defaultValue={["italic"]}>
							<ToggleGroupItem value="bold" aria-label="Bold">
								<BoldIcon />
							</ToggleGroupItem>
							<ToggleGroupItem value="italic" aria-label="Italic">
								<ItalicIcon />
							</ToggleGroupItem>
							<ToggleGroupItem value="underline" aria-label="Underline">
								<UnderlineIcon />
							</ToggleGroupItem>
						</ToggleGroup>
					</div>
				</Row>
			</div>
		);
	}
};

export const Tags: Story = {
	render: function Render() {
		const [tags, setTags] = useState(["react", "tailwind"]);
		const [emails, setEmails] = useState(["team@example.com", "not-an-email"]);
		return (
			<div className="flex flex-col gap-6">
				<Row label="TagInput (stacked)">
					<TagInput value={tags} onChange={setTags} />
				</Row>
				<Row label="TagInput (inline, validated)">
					<TagInput
						layout="inline"
						value={emails}
						onChange={setEmails}
						normalize={(list) => list.map((item) => item.toLowerCase())}
						getTagVariant={(tag) =>
							/^\S+@\S+\.\S+$/.test(tag) ? "secondary" : "destructive"
						}
					/>
				</Row>
			</div>
		);
	}
};

const cities: { label: string; location: LocationValue }[] = [
	{ label: "Lisbon, Portugal", location: { lat: 38.72, long: -9.14, city: "Lisbon" } },
	{ label: "Porto, Portugal", location: { lat: 41.15, long: -8.61, city: "Porto" } },
	{ label: "Madrid, Spain", location: { lat: 40.42, long: -3.7, city: "Madrid" } }
];

export const Selects: Story = {
	render: function Render() {
		const [fruit, setFruit] = useState("banana");
		const [asyncValue, setAsyncValue] = useState("");
		const [query, setQuery] = useState("");
		const [multi, setMulti] = useState<MultiSelectOption[]>([fruits[0]!]);
		const [location, setLocation] = useState<LocationValue | null>(null);
		const asyncOptions = fruits.filter((item) =>
			item.label.toLowerCase().includes(query.toLowerCase())
		);
		return (
			<div className="flex flex-col gap-6">
				<Row label="Autocomplete">
					<Autocomplete options={fruits} value={fruit} onChange={setFruit} />
				</Row>
				<Row label="AsyncSelect (server search)">
					<AsyncSelect
						options={asyncOptions}
						value={asyncValue}
						onChange={setAsyncValue}
						onQueryChange={setQuery}
					/>
				</Row>
				<Row label="MultiSelect">
					<MultiSelect options={fruits} value={multi} onChange={setMulti} creatable />
				</Row>
				<Row label="MultiSelect — counter">
					<MultiSelect
						options={fruits}
						value={multi}
						onChange={setMulti}
						displayMode="counter"
					/>
				</Row>
				<Row label="LocationSelect">
					<LocationSelect
						options={cities.filter((city) =>
							city.label.toLowerCase().includes(query.toLowerCase())
						)}
						value={location}
						onChange={setLocation}
						onQueryChange={setQuery}
						minQueryLength={0}
					/>
				</Row>
			</div>
		);
	}
};
