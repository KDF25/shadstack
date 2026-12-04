# AGENTS.md — working on shadstack

shadstack is an adaptive, form-ready React UI kit on top of shadcn/ui, Base UI and Tailwind CSS v4,
published as one npm package. This file is for agents **developing the kit**. Agents **using** the
kit in an app read `skills/shadstack/SKILL.md` instead.

## Commands

| Command                   | What it does                                                                 |
| ------------------------- | ---------------------------------------------------------------------------- |
| `npm run storybook`       | Storybook on :6006, MCP server on :6006/mcp                                  |
| `npm run typecheck`       | TypeScript, no emit                                                          |
| `npm run build`           | `dist/` via tsdown + regenerates `skills/shadstack/references/components.md` |
| `npm run dev`             | tsdown in watch mode                                                         |
| `npm run dev:link`        | watch + `yalc push` into apps that ran `yalc add shadstack`                  |
| `npm run build-storybook` | static Storybook in `storybook-static/`                                      |

Run `npm run typecheck && npm run build` before finishing any change.

Install with npm 11, or with `npm install --legacy-peer-deps` on npm 10.x (it crashes on tsdown's optional peer dependencies).

## Layout

```
src/
  components/   one file per component (+ <name>.stories.tsx next to it)
  form/         react-hook-form bindings + useAutosave → entry "shadstack/form"
  table/ charts/ editor/ upload/ date/ date-field/ phone/ pdf/ toast/
                heavy entries "shadstack/<name>"; their libraries are optional peer deps
  hooks/        useMediaQuery, useIsMobile, useCopyToClipboard
  lib/          cn, formatMessage, shared modal classes
  provider/     UIProvider (locale + strings), English defaults
  locales/      locale packs → entry "shadstack/locales" (server-safe data)
  variants/     cva class functions — pure, no React, re-exported from "shadstack/utils"
  stories/      introduction.mdx, showcase page
  index.ts      public API of "shadstack"
  utils.ts      public API of "shadstack/utils" (server-safe, no "use client")
styles/shadstack.css   tokens, dark theme, @theme mapping, base layer
skills/shadstack/      agent skill shipped in the npm package
eslint/index.js        preset for consuming apps
scripts/docs-index.mjs generator of the component reference
```

## Rules

1. **Adaptive is the baseline.** Every component must work from 320px to wide desktop.
   - Prefer **container queries** (`@container/<name>` on the root, `@md/<name>:` inside) for
     components that live in columns: cards, fields, tables, headers.
   - Use **viewport breakpoints** (`sm:`) only for things tied to the screen: modals, sheets.
   - Use **`pointer-coarse:`** for touch sizing (≥ 40–44px targets), not breakpoints.
   - Switch layouts **in CSS**, not with `useMediaQuery` — no hydration mismatch in SSR.
   - Check the story on the Mobile, Tablet and Desktop viewports.
2. **Tailwind classes must be literal strings.** Never build class names dynamically
   (`` `@${bp}:hidden` ``); use a lookup object with full class names (see `data-table.tsx`).
3. **Data via props.** No fetching, no router, no i18n library inside the kit.
   User-visible strings go through `useUIMessages()`; add new keys to `UIMessages`, `enMessages`
   and every pack in `src/locales/` (TypeScript fails until all are complete). Formatting of
   numbers, dates and names uses `Intl` with `useUILocale()` — never a hardcoded locale.
   Everything in the repo (code, comments, docs) is in English; translations live only in `src/locales/`.
4. **Public API = `src/index.ts`, `src/form/index.ts`, `src/utils.ts` and `src/<subpath>/index.ts`.**
   Anything not exported there is internal and can change freely. A component that needs a heavy
   library goes to a subpath: add the library to `peerDependencies` + `peerDependenciesMeta`
   (optional) and `devDependencies`, the entry to `tsdown.config.ts`, `package.json#exports` and
   `scripts/docs-index.mjs`. The main entry must never import a subpath or its libraries.
5. **Every new component needs:** JSDoc on the component and on each own prop, a story file with
   `title: "<Group>/<Name>"`, an export in the entry file, a line in `CHANGELOG.md`.
   JSDoc and code comments are in English.
6. **Imports inside `src` are relative.** Primitives come from Base UI subpath imports
   (`import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"`), icons from `lucide-react`.
   Composition uses Base UI's `render` prop (no `asChild`). State attributes are Base UI's:
   `data-open` / `data-closed`, `data-checked`, `data-active`, `data-highlighted`, `data-side`;
   popup sizing uses `--available-height`, `--anchor-width`, `--transform-origin`.
   Base UI ships its docs in `node_modules/@base-ui/react/docs/` — read them before using a primitive.
7. **Server safety.** All component entries are built with a `"use client"` banner (do not put the
   directive in source files — the bundler drops it).
   Pure helpers that must work in React Server Components go to `variants/` or `lib/` and are
   re-exported from `src/utils.ts`.
8. **Only add to the kit what at least two apps need.** App-specific UI stays in the app as a
   wrapper around shadstack components.
9. **Deprecate before removing.** Mark with `/** @deprecated use X */`, keep it for at least one
   minor release, remove in the next major and describe the migration in `CHANGELOG.md`.

## Release

Publishing is automated: a pushed `v*` tag runs `.github/workflows/release.yml`, which builds and
publishes to npm via trusted publishing (OIDC, no token) and creates a GitHub Release.

```bash
# 1. add the changes to CHANGELOG.md under a new version heading
npm version patch|minor|major   # bumps package.json, commits, creates tag vX.Y.Z
git push --follow-tags          # CI publishes
```

Never run `npm publish` locally — the workflow checks that the tag matches `package.json`.
