import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";

import { Label } from "..";
import { CountrySelect, PhoneInput } from ".";

const meta = {
	title: "Inputs/Phone & country",
	parameters: { layout: "padded" }
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Phone: Story = {
	render: function Render() {
		const [phone, setPhone] = useState("+351912345678");
		const [country, setCountry] = useState<string | null>("PT");
		return (
			<div className="flex max-w-sm flex-col gap-6">
				<div className="flex flex-col gap-2">
					<Label>PhoneInput</Label>
					<PhoneInput value={phone} onChange={setPhone} defaultCountry="PT" />
					<span className="text-xs text-muted-foreground">Value: {phone || "—"}</span>
				</div>
				<div className="flex flex-col gap-2">
					<Label>CountrySelect</Label>
					<CountrySelect value={country} onChange={setCountry} />
				</div>
				<div className="flex flex-col gap-2">
					<Label>
						CountrySelect with calling codes (names follow the toolbar locale)
					</Label>
					<CountrySelect showCallingCode />
				</div>
			</div>
		);
	}
};
