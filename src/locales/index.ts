/**
 * Locale packs for `<UIProvider locale="…" messages={pack}>`. Pure data, server-safe.
 *
 * A pack is a full `UIMessages` object. To add a language, create one object with the same keys
 * (TypeScript lists the missing ones) — or pass a partial object: missing keys fall back to English.
 */
export type { UIMessages, UIMessages as LocalePack } from "../provider/messages";
export { en } from "./en";
export { ru } from "./ru";
