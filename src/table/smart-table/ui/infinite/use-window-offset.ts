import { type RefObject, useLayoutEffect, useState } from "react";

/**
 * Element offset from the document top — `scrollMargin` for the window virtualizer.
 * Recomputed when the page height changes (banners above the list, etc.)
 */
export const useWindowOffset = (ref: RefObject<HTMLElement | null>) => {
	const [offset, setOffset] = useState(0);

	useLayoutEffect(() => {
		const update = () => {
			if (!ref.current) return;
			const next = ref.current.getBoundingClientRect().top + window.scrollY;
			setOffset((prev) => (prev === next ? prev : next));
		};

		update();
		const observer = new ResizeObserver(update);
		observer.observe(document.body);
		return () => observer.disconnect();
	}, [ref]);

	return offset;
};
