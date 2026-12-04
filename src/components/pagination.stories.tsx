import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";

import { Pagination } from "./pagination";

const meta = {
	title: "Data/Pagination",
	component: Pagination,
	args: { page: 5, pageCount: 20, onPageChange: () => undefined }
} satisfies Meta<typeof Pagination>;

export default meta;

/** Page numbers in a wide container, "Page 5 of 20" in a narrow one. */
export const Default: StoryObj<typeof meta> = {
	render: (args) => {
		const [page, setPage] = useState(args.page);
		return <Pagination {...args} page={page} onPageChange={setPage} />;
	}
};
