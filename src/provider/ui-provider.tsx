import { createContext, type ReactNode, useContext, useMemo } from "react";

import { enMessages, type UIMessages } from "./messages";

/** Brand visuals of data states, set once for the whole app */
export type UISlots = {
	/** Replaces the spinner and text of `LoadingState` (and `DataState` in `block` mode) */
	loader?: ReactNode;
	/** Icon of `EmptyState` when none is passed; rendered as is, without the round badge */
	emptyIcon?: ReactNode;
	/** Icon of `ErrorState` when none is passed; rendered as is, without the round badge */
	errorIcon?: ReactNode;
};

type UIContextValue = { locale: string; messages: UIMessages; slots: UISlots };

const UIContext = createContext<UIContextValue>({
	locale: "en",
	messages: enMessages,
	slots: {}
});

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
	/** Brand loader and state icons — see `UISlots` */
	slots?: UISlots;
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
const NO_SLOTS: UISlots = {};

export function UIProvider({
	locale = "en",
	messages,
	slots = NO_SLOTS,
	children
}: UIProviderProps) {
	const value = useMemo(
		() => ({ locale, messages: { ...enMessages, ...messages }, slots }),
		[locale, messages, slots]
	);

	return <UIContext.Provider value={value}>{children}</UIContext.Provider>;
}

/** Kit strings from the nearest `UIProvider` (or the English defaults). */
export function useUIMessages(): UIMessages {
	return useContext(UIContext).messages;
}

/** Brand loader and state icons from the nearest `UIProvider`. */
export function useUISlots(): UISlots {
	return useContext(UIContext).slots;
}

/** UI language (BCP 47) from the nearest `UIProvider`; "en" without one. */
export function useUILocale(): string {
	return useContext(UIContext).locale;
}
