import type { Decorator, Preview } from "@storybook/react-vite";
import { useEffect } from "react";

import { ConfirmHost } from "../src/components/confirm";
import * as locales from "../src/locales";
import { UIProvider } from "../src/provider/ui-provider";
import "./preview.css";

const packs: Record<string, Partial<locales.UIMessages> | undefined> = {
	en: locales.en,
	ru: locales.ru
};

/** Language name in its own language, e.g. "Deutsch" */
const nativeName = (code: string) =>
	new Intl.DisplayNames([code], { type: "language" }).of(code) ?? code;

/** Packs from src/locales + Intl-only locales (strings fall back to English) */
const LOCALES = ["en", "ru", "de", "ja", "ar"];

const withProviders: Decorator = (Story, context) => {
	const dark = context.globals.theme === "dark";

	useEffect(() => {
		document.documentElement.classList.toggle("dark", dark);
	}, [dark]);

	return (
		<UIProvider locale={context.globals.locale} messages={packs[context.globals.locale]}>
			<Story />
			<ConfirmHost />
		</UIProvider>
	);
};

const preview: Preview = {
	decorators: [withProviders],
	tags: ["autodocs"],
	globalTypes: {
		theme: {
			description: "Color theme",
			toolbar: {
				title: "Theme",
				icon: "mirror",
				items: [
					{ value: "light", title: "Light" },
					{ value: "dark", title: "Dark" }
				],
				dynamicTitle: true
			}
		},
		locale: {
			description: "UIProvider locale (Intl formatting) and messages pack",
			toolbar: {
				title: "Locale",
				icon: "globe",
				items: LOCALES.map((code) => ({
					value: code,
					title: packs[code] ? nativeName(code) : `${nativeName(code)} (Intl only)`
				})),
				dynamicTitle: true
			}
		}
	},
	initialGlobals: { theme: "light", locale: "en" },
	parameters: {
		layout: "padded",
		controls: { expanded: true },
		viewport: {
			options: {
				mobile: {
					name: "Mobile 375",
					styles: { width: "375px", height: "812px" },
					type: "mobile"
				},
				tablet: {
					name: "Tablet 768",
					styles: { width: "768px", height: "1024px" },
					type: "tablet"
				},
				desktop: {
					name: "Desktop 1280",
					styles: { width: "1280px", height: "800px" },
					type: "desktop"
				}
			}
		},
		options: {
			storySort: {
				order: [
					"Introduction",
					"Showcase",
					"Primitives",
					"Forms",
					"Overlays",
					"Layout",
					"Data"
				]
			}
		}
	}
};

export default preview;
