import { createContext, type ReactNode, useContext, useMemo } from "react";

import { enMessages, type UIMessages } from "./messages";

type UIContextValue = { locale: string; messages: UIMessages };

const UIContext = createContext<UIContextValue>({ locale: "en", messages: enMessages });

export type UIProviderProps = {
	/**
	 * BCP 47 language tag of the UI ("en", "de", "pt-BR"). Drives every `Intl` formatting in the kit:
	 * numbers, compact axis labels, weekday and country names. Default "en".
	 */
	locale?: string;
	/**
	 * The kit's own strings — button labels, empty states, aria-labels. Pass a pack from
	 * `shadstack/locales`, your own object, or values from your i18n library
	 * (`{ cancel: t("cancel") }`). Partial: missing keys fall back to English.
	 */
	messages?: Partial<UIMessages>;
	children: ReactNode;
};

/**
 * Root provider of the kit: language for `Intl` formatting and translated kit strings.
 * Optional — without it everything is English. Mount once in the app root.
 *
 * @example
 * ```tsx
 * import { de } from "./ui-messages-de"; // or a pack from "shadstack/locales"
 * <UIProvider locale="de" messages={de}>{children}</UIProvider>
 * ```
 */
export function UIProvider({ locale = "en", messages, children }: UIProviderProps) {
	const value = useMemo(
		() => ({ locale, messages: { ...enMessages, ...messages } }),
		[locale, messages]
	);

	return <UIContext.Provider value={value}>{children}</UIContext.Provider>;
}

/** Kit strings from the nearest `UIProvider` (or the English defaults). */
export function useUIMessages(): UIMessages {
	return useContext(UIContext).messages;
}

/** UI language (BCP 47) from the nearest `UIProvider`; "en" without one. */
export function useUILocale(): string {
	return useContext(UIContext).locale;
}
