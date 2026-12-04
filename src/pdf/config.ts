/** Page width cap: never wider than this, otherwise fits the container */
export const PDF_MAX_PAGE_WIDTH = 800;
export const PDF_ZOOM = { MIN: 0.5, MAX: 1.5, STEP: 0.25, DEFAULT: 1 } as const;
/** A4 ratio — skeleton height before the PDF loads */
export const PDF_PAGE_RATIO = 297 / 210;
export const PDF_SKELETON_PAGES = 2;
