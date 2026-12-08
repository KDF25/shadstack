import { defineConfig } from "tsdown";

/**
 * Two builds:
 * - client entries — with a "use client" directive at the top of every file,
 *   so components work in the Next.js App Router without wrappers;
 * - utils, locales — no directive: helpers and locale packs work in server components.
 *
 * Heavy entries (table, charts, editor, …) are separate subpaths with optional peer
 * dependencies: an app installs only the libraries of the entries it imports.
 */
export default defineConfig([
	{
		entry: {
			index: "src/index.ts",
			form: "src/form/index.ts",
			table: "src/table/index.ts",
			charts: "src/charts/index.ts",
			editor: "src/editor/index.ts",
			upload: "src/upload/index.ts",
			date: "src/date/index.ts",
			"date-field": "src/date-field/index.ts",
			phone: "src/phone/index.ts",
			pdf: "src/pdf/index.ts",
			toast: "src/toast/index.ts",
			carousel: "src/carousel/index.ts",
			command: "src/command/index.ts"
		},
		format: "esm",
		platform: "neutral",
		dts: true,
		sourcemap: true,
		clean: true,
		banner: { js: '"use client";' }
	},
	{
		entry: { utils: "src/utils.ts", locales: "src/locales/index.ts" },
		format: "esm",
		platform: "neutral",
		dts: true,
		sourcemap: true,
		clean: false
	}
]);
