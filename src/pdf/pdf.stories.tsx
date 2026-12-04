import type { Meta, StoryObj } from "@storybook/react-vite";

// Vite emits the worker as an asset; apps do the same with their bundler
import workerSrc from "pdfjs-dist/build/pdf.worker.min.mjs?url";

import { PdfViewer, setPdfWorkerSrc } from ".";

void setPdfWorkerSrc(workerSrc);

const meta = { title: "Pdf/PdfViewer", parameters: { layout: "padded" } } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Viewer: Story = {
	render: () => <PdfViewer url="sample.pdf" filename="sample" />
};

export const Broken: Story = {
	render: () => <PdfViewer url="missing.pdf" />
};
