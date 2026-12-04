import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";

import { Label } from "..";
import { Calendar, DatePicker, DateRangePicker, type DateRangeValue } from ".";
import { DatePickerInput, TimePickerInput } from "../date-field";

const meta = { title: "Date/Pickers", parameters: { layout: "padded" } } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Pickers: Story = {
	render: function Render() {
		const [date, setDate] = useState<Date | null>(new Date(2026, 11, 4));
		const [range, setRange] = useState<DateRangeValue>({});
		const [staged, setStaged] = useState<DateRangeValue>({});
		return (
			<div className="flex max-w-sm flex-col gap-6">
				<div className="flex flex-col gap-2">
					<Label>DatePicker</Label>
					<DatePicker value={date} onChange={setDate} clearable />
				</div>
				<div className="flex flex-col gap-2">
					<Label>DateRangePicker</Label>
					<DateRangePicker
						value={range}
						onChange={setRange}
						disabledDays={{ before: new Date(2026, 11, 1) }}
					/>
				</div>
				<div className="flex flex-col gap-2">
					<Label>DateRangePicker with Apply / Reset</Label>
					<DateRangePicker value={staged} onChange={setStaged} withActions />
				</div>
				<div className="flex flex-col gap-2">
					<Label>DatePickerInput (typed)</Label>
					<DatePickerInput aria-label="Start date" />
				</div>
				<div className="flex flex-col gap-2">
					<Label>TimePickerInput</Label>
					<TimePickerInput aria-label="Start time" />
				</div>
			</div>
		);
	}
};

export const InlineCalendar: Story = {
	render: () => (
		<Calendar mode="range" numberOfMonths={2} className="rounded-md border p-2" />
	)
};
