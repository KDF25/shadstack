import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";

import {
	FileUpload,
	type FileMetadata,
	ImageGallery,
	ImageUpload,
	SortableImageUpload,
	type UploadImageItem
} from ".";

const meta = {
	title: "Upload/Files & images",
	parameters: { layout: "padded" }
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const photo = (seed: number) =>
	`data:image/svg+xml;utf8,${encodeURIComponent(
		`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect width="100%" height="100%" fill="hsl(${seed * 47} 60% 60%)"/><text x="50%" y="50%" font-size="96" text-anchor="middle" dominant-baseline="middle" fill="white" font-family="sans-serif">${seed}</text></svg>`
	)}`;

export const Files: Story = {
	render: function Render() {
		const [files, setFiles] = useState<FileMetadata[]>([
			{ id: "1", name: "contract.pdf", size: 240_000, type: "application/pdf", url: "#" }
		]);
		return (
			<div className="flex max-w-xl flex-col gap-6">
				<FileUpload value={files} onChange={setFiles} maxFiles={5} />
				<FileUpload />
			</div>
		);
	}
};

export const SingleImage: Story = {
	render: () => (
		<div className="grid max-w-3xl gap-6 sm:grid-cols-2">
			<ImageUpload />
			<ImageUpload value={photo(3)} fit="cover" />
		</div>
	)
};

export const SortableSet: Story = {
	render: function Render() {
		const [items, setItems] = useState<UploadImageItem[]>(
			Array.from({ length: 6 }, (_, index) => ({
				kind: "uploaded",
				id: String(index + 1),
				src: photo(index + 1)
			}))
		);
		return (
			<SortableImageUpload
				items={items}
				onReorder={setItems}
				onRemove={(id) =>
					setItems((prev) =>
						prev.filter(
							(item) => (item.kind === "uploaded" ? item.id : item.tempId) !== id
						)
					)
				}
				onAdd={(files) =>
					setItems((prev) => [
						...prev,
						...files.map((file) => ({
							kind: "pending" as const,
							tempId: crypto.randomUUID(),
							file,
							preview: URL.createObjectURL(file)
						}))
					])
				}
			/>
		);
	}
};

export const Gallery: Story = {
	render: () => (
		<div className="flex flex-col gap-8">
			{[1, 3, 5, 7].map((count) => (
				<ImageGallery
					key={count}
					images={Array.from({ length: count }, (_, index) => photo(index + 1))}
					height={320}
				/>
			))}
		</div>
	)
};
