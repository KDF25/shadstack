import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";

import { RichTextEditor, RichTextExcerpt, RichTextPreview, tiptapToHtml } from ".";

const meta = {
	title: "Editor/RichTextEditor",
	parameters: { layout: "padded" }
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Editor: Story = {
	render: function Render() {
		const [value, setValue] = useState(
			"<h2>Welcome</h2><p>Type <strong>rich</strong> text here.</p><ul><li>Lists</li><li>Alignment</li></ul>"
		);
		return (
			<div className="grid gap-6 lg:grid-cols-2">
				<RichTextEditor value={value} onChange={setValue} />
				<div className="flex flex-col gap-3">
					<p className="text-sm font-medium">Preview</p>
					<RichTextPreview value={value} className="rounded-md border p-3" />
					<p className="text-sm font-medium">Excerpt (2 lines)</p>
					<RichTextExcerpt
						value={value}
						lines={2}
						className="text-sm text-muted-foreground"
					/>
					<p className="text-sm font-medium">HTML</p>
					<pre className="overflow-auto rounded-md bg-muted p-2 text-xs">
						{tiptapToHtml(value)}
					</pre>
				</div>
			</div>
		);
	}
};

export const Invalid: Story = {
	render: () => (
		<RichTextEditor
			aria-invalid
			defaultValue="Highlighted as invalid"
			toolbar={{ align: false }}
		/>
	)
};

export const Disabled: Story = {
	render: () => <RichTextEditor disabled value="<p>Read only</p>" />
};
